import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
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
  topic: {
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
  subLessons: [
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
    }
  ],
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.1-T",
      title:
        "Topic: review of number systems N, Z, Q, R, C and the motivation for extending number sy...",
      order: 65,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000641",
        "00000007-0000-4000-8000-000000000642",
        "00000007-0000-4000-8000-000000000643",
        "00000007-0000-4000-8000-000000000644",
        "00000007-0000-4000-8000-000000000645"
      ],
      lessonMarkdown:
        "What this means:\nThe number systems grow when old systems cannot solve natural equations. The nesting is\n\n$$\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}.$$\n\nComplex numbers extend real numbers so equations such as $x^2+1=0$ have solutions. In this chapter, the extension is not optional background: it lets algebra, geometry, trigonometry, and polynomials use one consistent number system.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000066",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.1-D",
      title: "Definitions: nested number systems",
      order: 66,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000651",
        "00000007-0000-4000-8000-000000000652",
        "00000007-0000-4000-8000-000000000653",
        "00000007-0000-4000-8000-000000000654",
        "00000007-0000-4000-8000-000000000655"
      ],
      lessonMarkdown:
        "What this means:\nA number system is useful when it is closed under the operations being used. Real numbers are not closed under solving every polynomial equation, because $x^2=-1$ has no real solution. Complex numbers repair this by introducing $i$ with\n\n$$i^2=-1.$$\n\nEvery real number is also complex, since $a=a+0i$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000067",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.2-T",
      title: "Topic: imaginary unit and standard complex form",
      order: 67,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000661",
        "00000007-0000-4000-8000-000000000662",
        "00000007-0000-4000-8000-000000000663",
        "00000007-0000-4000-8000-000000000664",
        "00000007-0000-4000-8000-000000000665"
      ],
      lessonMarkdown:
        "What this means:\nForget the word 'imaginary' — there is nothing fake about these numbers.\n\nA complex number is just a 2D coordinate on a radar screen.\n\nThe real part is your horizontal axis — straightforward forward progress.\n\nThe imaginary unit $i$ is not a math error; it is a strict 90-degree rotational command.\n\n$$z=a+bi,\\qquad i^2=-1.$$\n\nMultiplying by $i$ rotates a coordinate a perfect quarter-turn around the screen.\n\nIn a Maple-style terminal, the imaginary unit is a capital `I` — never lowercase `i` — and you read parts with `Re(z)` and `Im(z)`.\n\nEngineers use exactly this idea to describe AC circuits, with one part for resistance and one for the phase.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000068",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.2-D",
      title: "Definitions: i with i^2 = -1",
      order: 68,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000671",
        "00000007-0000-4000-8000-000000000672",
        "00000007-0000-4000-8000-000000000673",
        "00000007-0000-4000-8000-000000000674",
        "00000007-0000-4000-8000-000000000675"
      ],
      lessonMarkdown:
        "What this means:\nThe imaginary unit is defined by $i^2=-1$. Powers of $i$ repeat every four powers:\n\n$$i^0=1,\\quad i^1=i,\\quad i^2=-1,\\quad i^3=-i,\\quad i^4=1.$$\n\nThis cycle is the quickest way to simplify powers of $i$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000069",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.2-C",
      title: "Worked examples: identify real and imaginary parts",
      order: 69,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000681",
        "00000007-0000-4000-8000-000000000682",
        "00000007-0000-4000-8000-000000000683",
        "00000007-0000-4000-8000-000000000684",
        "00000007-0000-4000-8000-000000000685"
      ],
      lessonMarkdown:
        "What this means:\nIntroductory complex-number computations ask you to identify real and imaginary parts, rewrite powers of $i$, and express answers in $a+bi$ form. Always finish with real part first and imaginary coefficient second.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000070",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.3-T",
      title: "Topic: rules of arithmetic for complex numbers",
      order: 70,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000691",
        "00000007-0000-4000-8000-000000000692",
        "00000007-0000-4000-8000-000000000693",
        "00000007-0000-4000-8000-000000000694",
        "00000007-0000-4000-8000-000000000695"
      ],
      lessonMarkdown:
        "What this means:\nAdd and subtract complex numbers by combining real parts and imaginary parts. Multiply by expanding and using $i^2=-1$:\n\n$$(a+bi)(c+di)=(ac-bd)+(ad+bc)i.$$\n\nDivision is handled by multiplying top and bottom by the conjugate of the denominator.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.3-H",
      title:
        "Theorem/proposition family: [X] addition and multiplication laws for complex numbers",
      order: 71,
      contentType: "theorem",
      interactivityCandidate: "match",
      priority: 3,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000701",
        "00000007-0000-4000-8000-000000000702"
      ],
      lessonMarkdown:
        "What this means:\nComplex addition and multiplication follow the familiar field laws: commutativity, associativity, distributivity, additive inverses, and multiplicative inverses for non-zero numbers. These laws justify ordinary algebraic manipulation, provided $i^2=-1$ is used whenever powers of $i$ appear.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.3-C",
      title: "Worked examples: simplify complex arithmetic",
      order: 72,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000711",
        "00000007-0000-4000-8000-000000000712",
        "00000007-0000-4000-8000-000000000713",
        "00000007-0000-4000-8000-000000000714",
        "00000007-0000-4000-8000-000000000715"
      ],
      lessonMarkdown:
        "What this means:\nTo divide by a complex number, multiply by the conjugate of the denominator:\n\n$$\\frac{1}{a+bi}=\\frac{a-bi}{a^2+b^2}.$$\n\nThis makes the denominator real because $(a+bi)(a-bi)=a^2+b^2$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.4-D",
      title: "Definitions: real parts, imaginary parts and complex conjugates",
      order: 73,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000721",
        "00000007-0000-4000-8000-000000000722",
        "00000007-0000-4000-8000-000000000723",
        "00000007-0000-4000-8000-000000000724",
        "00000007-0000-4000-8000-000000000725"
      ],
      lessonMarkdown:
        "What this means:\nA complex number is a 2D coordinate, and its conjugate is a physical mirror reflection.\n\nThe conjugate flips your vertical altitude upside down across the horizontal ground line.\n\nYour forward progress — the real part — stays exactly the same.\n\n$$\\overline{a+bi}=a-bi.$$\n\nA number multiplied by its own conjugate always lands on a real, non-negative value, since $z\\overline{z}=|z|^2$.\n\nIn a Maple-style terminal, reflect a number with `conjugate(z)`, and split it with `Re(z)` and `Im(z)`.\n\nEngineers rely on this mirror trick whenever they need to undo a phase shift in an AC circuit.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.4-H",
      title:
        "Theorem/proposition family: equality of complex numbers by equality of real and imaginary parts",
      order: 74,
      contentType: "theorem",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000731",
        "00000007-0000-4000-8000-000000000732",
        "00000007-0000-4000-8000-000000000733",
        "00000007-0000-4000-8000-000000000734",
        "00000007-0000-4000-8000-000000000735"
      ],
      lessonMarkdown:
        "What this means:\nTwo complex numbers are equal exactly when their real parts and imaginary parts match:\n\n$$a+bi=c+di\\iff a=c\\text{ and }b=d.$$\n\nThis turns complex equations into simultaneous real equations.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.4-C",
      title: "Worked examples: manipulate conjugates",
      order: 75,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000741",
        "00000007-0000-4000-8000-000000000742",
        "00000007-0000-4000-8000-000000000743",
        "00000007-0000-4000-8000-000000000744",
        "00000007-0000-4000-8000-000000000745"
      ],
      lessonMarkdown:
        "What this means:\nConjugate examples often use the identities\n\n$$\\overline{z+w}=\\overline{z}+\\overline{w},\\quad \\overline{zw}=\\overline{z}\\,\\overline{w},\\quad z\\overline{z}=|z|^2.$$\n\nThese identities simplify division, real-imaginary equations, and polynomial root arguments.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000076",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.5-T",
      title: "Topic: the Argand diagram and complex numbers as plane points/vectors",
      order: 76,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000751",
        "00000007-0000-4000-8000-000000000752",
        "00000007-0000-4000-8000-000000000753",
        "00000007-0000-4000-8000-000000000754",
        "00000007-0000-4000-8000-000000000755"
      ],
      lessonMarkdown:
        "What this means:\nThe Argand diagram is the radar screen itself.\n\nEvery complex number $z=a+bi$ is just the point $(a,b)$ on that screen.\n\nThe horizontal axis tracks the real part; the vertical axis tracks the imaginary part.\n\n$$z=a+bi\\ \\leftrightarrow\\ (a,b).$$\n\nOnce a number is a point, complex arithmetic becomes physical movement — translation, reflection, scaling, and rotation.\n\nIn a Maple-style terminal, build the point with a capital `I`, as in `3 + 4*I`, and read its axes with `Re(z)` and `Im(z)`.\n\nIt is the same plane engineers use to plot AC signals.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000077",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.5-D",
      title: "Definitions: Argand diagram",
      order: 77,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000761",
        "00000007-0000-4000-8000-000000000762",
        "00000007-0000-4000-8000-000000000763",
        "00000007-0000-4000-8000-000000000764",
        "00000007-0000-4000-8000-000000000765"
      ],
      lessonMarkdown:
        "What this means:\nThe real axis consists of complex numbers with imaginary part 0. The imaginary axis consists of complex numbers with real part 0. On the Argand diagram, conjugation reflects a point across the real axis.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000078",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.5-C",
      title:
        "Worked examples: plot complex numbers and geometric operations in the complex plane",
      order: 78,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000771",
        "00000007-0000-4000-8000-000000000772",
        "00000007-0000-4000-8000-000000000773",
        "00000007-0000-4000-8000-000000000774",
        "00000007-0000-4000-8000-000000000775"
      ],
      lessonMarkdown:
        "What this means:\nOn the Argand diagram, addition acts like vector addition of points from the origin. If $z=a+bi$ and $w=c+di$, then\n\n$$z+w=(a+c)+(b+d)i.$$\n\nConjugation is reflection in the real axis, and multiplication by $i$ rotates by $90^\\circ$ anticlockwise.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000079",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.6-D",
      title: "Definitions: modulus |z|",
      order: 79,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000781",
        "00000007-0000-4000-8000-000000000782",
        "00000007-0000-4000-8000-000000000783",
        "00000007-0000-4000-8000-000000000784",
        "00000007-0000-4000-8000-000000000785"
      ],
      lessonMarkdown:
        "What this means:\nRectangular form tells you to walk 3 blocks east and 4 blocks north — a city-grid instruction.\n\nPolar form drops you into a laser turret instead.\n\nThe argument is exactly what angle to aim; the modulus is exactly how far to fire.\n\n$$z=r(\\cos\\theta+i\\sin\\theta),\\qquad r=|z|.$$\n\nThe modulus $r$ is the distance to the target, and $\\theta$ is the rotation off the positive real axis.\n\nIn a Maple-style terminal, measure the length with `abs(z)`, read the angle with `argument(z)`, and write exact angles using `Pi`.\n\nIt is the natural form for anything that rotates or repeats, like a turning arm or a wave.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000080",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.6-C",
      title: "Worked examples: convert Cartesian to polar form",
      order: 80,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000791",
        "00000007-0000-4000-8000-000000000792",
        "00000007-0000-4000-8000-000000000793",
        "00000007-0000-4000-8000-000000000794",
        "00000007-0000-4000-8000-000000000795"
      ],
      lessonMarkdown:
        "What this means:\nPolar conversion requires both a length and a quadrant. The equation $\\tan\\theta=\\frac{b}{a}$ gives a reference angle, but the signs of $a$ and $b$ determine the correct quadrant.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.7-H",
      title: "Theorem/formula family: properties and applications of polar form",
      order: 81,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000801",
        "00000007-0000-4000-8000-000000000802",
        "00000007-0000-4000-8000-000000000803",
        "00000007-0000-4000-8000-000000000804",
        "00000007-0000-4000-8000-000000000805"
      ],
      lessonMarkdown:
        "What this means:\nIn the laser turret, multiplication becomes beautifully simple.\n\nTo multiply two complex numbers, you add their aim angles and multiply their fire distances.\n\nDe Moivre's theorem is just that rule applied over and over to a power:\n\n$$\\left(r(\\cos\\theta+i\\sin\\theta)\\right)^n=r^n(\\cos n\\theta+i\\sin n\\theta).$$\n\nFor an $n$th root, run it backwards — take the $n$th root of the modulus and divide every available argument by $n$.\n\nIn a Maple-style terminal, lean on `abs(z)`, `argument(z)`, and exact `Pi` angles so the rotations stay precise.\n\nEngineers raise and rotate phasors exactly this way when stacking signal phase shifts.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.7-C",
      title: "Worked examples: multiply/divide polar complex numbers",
      order: 82,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000811",
        "00000007-0000-4000-8000-000000000812",
        "00000007-0000-4000-8000-000000000813",
        "00000007-0000-4000-8000-000000000814",
        "00000007-0000-4000-8000-000000000815"
      ],
      lessonMarkdown:
        "What this means:\nThe $n$th roots of $r(\\cos\\theta+i\\sin\\theta)$ are\n\n$$z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right),\\quad k=0,\\ldots,n-1.$$\n\nThis formula gives roots equally spaced around a circle.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.8-A",
      title:
        "Application: derive and use trigonometric identities from complex exponentials/polar form",
      order: 83,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000821",
        "00000007-0000-4000-8000-000000000822",
        "00000007-0000-4000-8000-000000000823"
      ],
      lessonMarkdown:
        "What this means:\nComplex polar form and Euler notation connect algebra to trigonometry:\n\n$$e^{i\\theta}=\\cos\\theta+i\\sin\\theta.$$\n\nExpanding powers such as $(\\cos\\theta+i\\sin\\theta)^n$ and comparing real and imaginary parts produces multiple-angle identities.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.8-C",
      title: "Worked examples: express powers of sine/cosine",
      order: 84,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000831",
        "00000007-0000-4000-8000-000000000832",
        "00000007-0000-4000-8000-000000000833",
        "00000007-0000-4000-8000-000000000834",
        "00000007-0000-4000-8000-000000000835"
      ],
      lessonMarkdown:
        "What this means:\nTrigonometric applications usually ask you to expand a complex power and compare real or imaginary parts. The real part gives cosine identities; the imaginary part gives sine identities.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.9-A",
      title: "Application: complex loci as circles, lines, rays, sectors, and regions",
      order: 85,
      contentType: "application",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000841",
        "00000007-0000-4000-8000-000000000842",
        "00000007-0000-4000-8000-000000000843",
        "00000007-0000-4000-8000-000000000844",
        "00000007-0000-4000-8000-000000000845"
      ],
      lessonMarkdown:
        "What this means:\nComplex loci translate algebraic conditions into regions on the Argand diagram. The condition\n\n$$|z-a|=r$$\n\nis the circle with centre $a$ and radius $r$. Argument conditions describe rays or sectors, and multiplication by a complex number scales and rotates.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000086",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.9-C",
      title: "Worked examples: sketch sets defined by modulus/argument inequalities",
      order: 86,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000851",
        "00000007-0000-4000-8000-000000000852",
        "00000007-0000-4000-8000-000000000853",
        "00000007-0000-4000-8000-000000000854",
        "00000007-0000-4000-8000-000000000855"
      ],
      lessonMarkdown:
        "What this means:\nA condition on $\\arg(z-a)$ describes the direction of the ray from the point $a$ to $z$. Inequalities in modulus describe inside or outside circles; inequalities in argument describe sectors. Multiplication by $re^{i\\theta}$ scales by $r$ and rotates by $\\theta$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000087",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.10-T",
      title:
        "Topic: roots, factors, polynomial division/factorisation, and real-coefficient constraints",
      order: 87,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000861",
        "00000007-0000-4000-8000-000000000862",
        "00000007-0000-4000-8000-000000000863",
        "00000007-0000-4000-8000-000000000864",
        "00000007-0000-4000-8000-000000000865"
      ],
      lessonMarkdown:
        "What this means:\nSolving $z^n=1$ is not just an algebra problem.\n\nIt is dividing a full 360-degree mechanical rotation into exactly $n$ symmetrical anchor points.\n\nThe roots of unity space themselves into a perfectly even polygon around the unit circle.\n\n$$z^n=1\\ \\Rightarrow\\ z=\\exp\\!\\left(\\frac{2\\pi i k}{n}\\right),\\quad k=0,1,\\ldots,n-1.$$\n\nThat even spacing is also what keeps a spinning wheel balanced.\n\nIn a Maple-style terminal, evaluate complex exponentials as `exp(I*theta)` and crack high-degree polynomials with `solve()`.\n\nThis even-spacing maths is the heart of the Fast Fourier Transform, which splits a messy audio signal into clean, evenly spaced frequencies.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000088",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.10-T",
      title: "Subtopic: roots and factors of polynomials",
      order: 88,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000871",
        "00000007-0000-4000-8000-000000000872",
        "00000007-0000-4000-8000-000000000873",
        "00000007-0000-4000-8000-000000000874",
        "00000007-0000-4000-8000-000000000875"
      ],
      lessonMarkdown:
        "What this means:\nWhen $\\alpha$ is a root, polynomial division gives $p(z)=(z-\\alpha)q(z)$. This reduces factorisation one root at a time. The remainder theorem says the remainder on division by $z-\\alpha$ is $p(\\alpha)$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000089",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.10-T",
      title: "Subtopic: factorisation of polynomials with real coefficients",
      order: 89,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000881",
        "00000007-0000-4000-8000-000000000882",
        "00000007-0000-4000-8000-000000000883"
      ],
      lessonMarkdown:
        "What this means:\nFor polynomials with real coefficients, non-real roots occur in conjugate pairs:\n\n$$p(a+bi)=0\\Rightarrow p(a-bi)=0.$$\n\nThis is why real polynomials factor over $\\mathbb{R}$ into real linear factors and irreducible real quadratic factors.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000090",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.10-H",
      title: "Theorem/proposition family: remainder theorem",
      order: 90,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000891",
        "00000007-0000-4000-8000-000000000892",
        "00000007-0000-4000-8000-000000000893",
        "00000007-0000-4000-8000-000000000894",
        "00000007-0000-4000-8000-000000000895"
      ],
      lessonMarkdown:
        "What this means:\nThe chapter's polynomial results include the remainder theorem, factor theorem, fundamental theorem of algebra, complex factorisation, conjugate-root theorem, and real factorisation into linear and quadratic factors. Over $\\mathbb{C}$,\n\n$$p(z)=a\\prod_{k=1}^n(z-\\alpha_k)$$\n\nwhen roots are counted with multiplicity.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.10-C",
      title: "Worked examples: factor complex polynomials",
      order: 91,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000901",
        "00000007-0000-4000-8000-000000000902",
        "00000007-0000-4000-8000-000000000903",
        "00000007-0000-4000-8000-000000000904",
        "00000007-0000-4000-8000-000000000905"
      ],
      lessonMarkdown:
        "What this means:\nFor a real polynomial with non-real root $\\alpha$, the conjugate root $\\overline{\\alpha}$ gives the real quadratic factor\n\n$$z^2-2\\operatorname{Re}(\\alpha)z+|\\alpha|^2.$$\n\nThis is a fast way to build real factors from complex roots.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.11-P",
      title: "Proof topic: appendix note on proof by induction",
      order: 92,
      contentType: "proof",
      interactivityCandidate: "step-fill",
      priority: 3,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000911",
        "00000007-0000-4000-8000-000000000912"
      ],
      lessonMarkdown:
        "What this means:\nMathematical induction is a structural chain reaction.\n\nFirst you prove the absolute bottom step can hold your weight — the base case.\n\nThen you prove the engineering logic: if any given step is stable, the step immediately above it is structurally guaranteed to hold.\n\n$$P(1)\\ \\text{and}\\ \\bigl(P(k)\\Rightarrow P(k+1)\\bigr).$$\n\nLock both rules and the entire infinite staircase is certified for use.\n\nIn a Maple-style terminal, expand the inductive step cleanly with `expand(...)` and nest every parenthesis precisely.\n\nThis is the same logic engineers use to verify recursive algorithms and to certify repeating loops on an automated assembly line.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.11-C",
      title: "Worked examples: prove formulae by induction",
      order: 93,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 3,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000921",
        "00000007-0000-4000-8000-000000000922"
      ],
      lessonMarkdown:
        "What this means:\nInduction examples reward a clear structure more than a clever shortcut. Write the statement $P(n)$, verify the base case, assume $P(k)$, and transform the $k+1$ case until the induction hypothesis can be inserted.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.12-H",
      title:
        "Theorem: appendix binomial theorem for non-negative integer powers, including coefficient ...",
      order: 94,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 3,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000931",
        "00000007-0000-4000-8000-000000000932"
      ],
      lessonMarkdown:
        "What this means:\nThe binomial theorem is the certified blueprint for expanding any power of a sum.\n\nIt is proved by exactly the staircase logic of induction — base case, then each step guaranteeing the next.\n\n$$(a+b)^n=\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r.$$\n\nIn complex work it lets you raise $(a+bi)$ to a power, then read off the real and imaginary parts separately.\n\nEvery coefficient is just one entry read straight off Pascal's triangle.\n\nIn a Maple-style terminal, expand a complex power cleanly with `expand(...)`, keeping each bracket precisely nested.\n\nEngineers reach for this controlled expansion when verifying recursive formulas and structural loop counts.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.12-C",
      title: "Worked examples: expand binomials",
      order: 95,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 3,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000941",
        "00000007-0000-4000-8000-000000000942"
      ],
      lessonMarkdown:
        "What this means:\nBinomial examples ask for expansions, coefficients, or complex-number simplifications. The coefficient of $a^{n-r}b^r$ in $(a+b)^n$ is $\\binom{n}{r}$. Keep track of powers of $i$ after expanding.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000096",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.13-A",
      title:
        "Application: Maple syntax for complex arithmetic, polar form, roots, and plotting",
      order: 96,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000951",
        "00000007-0000-4000-8000-000000000952",
        "00000007-0000-4000-8000-000000000953"
      ],
      lessonMarkdown:
        "What this means:\nThe execution terminal does not understand context.\n\nYou must explicitly command it to separate the real resistance from the imaginary phase shift.\n\nThe imaginary unit is always a capital `I` — a lowercase `i` is just an undefined variable to the engine.\n\n$$\\texttt{Re(z)},\\quad \\texttt{Im(z)},\\quad \\texttt{abs(z)},\\quad \\texttt{argument(z)}.$$\n\nFormat polar rotation angles with `Pi` so a precise quarter-turn never collapses into a rounding error.\n\nSet up the complex form by hand first, then let the terminal verify the arithmetic.\n\nThis is the discipline that lets engineers script reliable phase and impedance calculations.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000097",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A3.P-Q",
      title:
        "Practice categories: arithmetic, conjugates, Argand diagrams, polar form, powers/roots, trig identitie...",
      order: 97,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000961",
        "00000007-0000-4000-8000-000000000962",
        "00000007-0000-4000-8000-000000000963"
      ],
      lessonMarkdown:
        "What this means:\nReal complex-number engineering never tests one idea in isolation.\n\nChapter 3 practice is a capstone synthesis space.\n\nStandard-form arithmetic, conjugate reflections, polar rotations, roots of unity, and induction proofs all collide here.\n\nPick the form for the job — standard form for arithmetic and conjugates, polar form for powers and roots, the Argand plane for geometry, and factor form for polynomials.\n\n$$z=a+bi\\ \\longleftrightarrow\\ z=r(\\cos\\theta+i\\sin\\theta).$$\n\nKeep terminal entries exact — capital `I`, `Re(z)`, `Im(z)`, `abs(z)`, `argument(z)`, and `Pi` for angles.\n\nThis is how an engineer runs a full phase-tracking analysis of a system before signing it off.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      inventoryCode: "A3.1-T",
      kind: "definition",
      title: "A3.1 Number Systems and Why Complex Numbers Are Needed",
      bodyMarkdown:
        "What this means:\nThe number systems grow when old systems cannot solve natural equations. The nesting is\n\n$$\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}.$$\n\nComplex numbers extend real numbers so equations such as $x^2+1=0$ have solutions. In this chapter, the extension is not optional background: it lets algebra, geometry, trigonometry, and polynomials use one consistent number system.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of number systems as boxes that fit inside bigger boxes. Counting numbers ($\\mathbb{N}$) sit inside the whole numbers with negatives ($\\mathbb{Z}$), which sit inside fractions ($\\mathbb{Q}$), inside all decimals on the line ($\\mathbb{R}$), inside the complex numbers ($\\mathbb{C}$): $$\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}.$$ Each bigger box is invented because the smaller one can't solve some equation, like how $x^2+1=0$ has no real answer but does in $\\mathbb{C}$.\n\nWhy this matters:\nIt shows why we need complex numbers and gives one consistent number system so every later topic in the chapter has solutions to work with.",
      bodyLatex:
        "\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-number-systems",
      questionIds: [
        "00000007-0000-4000-8000-000000000641",
        "00000007-0000-4000-8000-000000000642",
        "00000007-0000-4000-8000-000000000643",
        "00000007-0000-4000-8000-000000000644",
        "00000007-0000-4000-8000-000000000645"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000066",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      inventoryCode: "A3.1-D",
      kind: "definition",
      title: "A3.1 Nested Number Systems and Closure",
      bodyMarkdown:
        "What this means:\nA number system is useful when it is closed under the operations being used. Real numbers are not closed under solving every polynomial equation, because $x^2=-1$ has no real solution. Complex numbers repair this by introducing $i$ with\n\n$$i^2=-1.$$\n\nEvery real number is also complex, since $a=a+0i$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of number systems as boxes that fit inside bigger boxes. Counting numbers ($\\mathbb{N}$) sit inside the whole numbers with negatives ($\\mathbb{Z}$), which sit inside fractions ($\\mathbb{Q}$), inside all decimals on the line ($\\mathbb{R}$), inside the complex numbers ($\\mathbb{C}$): $$\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}.$$ Each bigger box is invented because the smaller one can't solve some equation, like how $x^2+1=0$ has no real answer but does in $\\mathbb{C}$.\n\nWhy this matters:\nIt shows why we need complex numbers and gives one consistent number system so every later topic in the chapter has solutions to work with.",
      bodyLatex: "i^2=-1",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-number-systems",
      questionIds: [
        "00000007-0000-4000-8000-000000000651",
        "00000007-0000-4000-8000-000000000652",
        "00000007-0000-4000-8000-000000000653",
        "00000007-0000-4000-8000-000000000654",
        "00000007-0000-4000-8000-000000000655"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000067",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      inventoryCode: "A3.2-T",
      kind: "definition",
      title: "A3.2 The Imaginary Unit and Standard Form",
      bodyMarkdown:
        "What this means:\nForget the word 'imaginary' — there is nothing fake about these numbers.\n\nA complex number is just a 2D coordinate on a radar screen.\n\nThe real part is your horizontal axis — straightforward forward progress.\n\nThe imaginary unit $i$ is not a math error; it is a strict 90-degree rotational command.\n\n$$z=a+bi,\\qquad i^2=-1.$$\n\nMultiplying by $i$ rotates a coordinate a perfect quarter-turn around the screen.\n\nIn a Maple-style terminal, the imaginary unit is a capital `I` — never lowercase `i` — and you read parts with `Re(z)` and `Im(z)`.\n\nEngineers use exactly this idea to describe AC circuits, with one part for resistance and one for the phase.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of a radar screen. A complex number is just a point on it, written $z = a + bi$: the real part $a$ is how far you go right, and $b$ tells you how far up. The letter $i$ is not a mistake or something fake; it is the special quarter-turn unit defined by $i^2 = -1$. So multiplying by $i$ spins a point a clean 90 degrees around the screen.\n\nWhy this matters:\nThis gives equations like $x^2 + 1 = 0$ real answers and is exactly how engineers describe AC circuits, with one part for resistance and one for phase.",
      bodyLatex: "z=a+bi",
      visualDirective:
        "Drag the complex coordinate node around the radar grid, then multiply by i and watch the whole vector snap a clean 90 degrees counter-clockwise.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-intro",
      questionIds: [
        "00000007-0000-4000-8000-000000000661",
        "00000007-0000-4000-8000-000000000662",
        "00000007-0000-4000-8000-000000000663",
        "00000007-0000-4000-8000-000000000664",
        "00000007-0000-4000-8000-000000000665"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000068",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000068",
      inventoryCode: "A3.2-D",
      kind: "definition",
      title: "A3.2 Definitions of $i$ and $a+bi$",
      bodyMarkdown:
        "What this means:\nThe imaginary unit is defined by $i^2=-1$. Powers of $i$ repeat every four powers:\n\n$$i^0=1,\\quad i^1=i,\\quad i^2=-1,\\quad i^3=-i,\\quad i^4=1.$$\n\nThis cycle is the quickest way to simplify powers of $i$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of a radar screen. A complex number is just a point on it, written $z = a + bi$: the real part $a$ is how far you go right, and $b$ tells you how far up. The letter $i$ is not a mistake or something fake; it is the special quarter-turn unit defined by $i^2 = -1$. So multiplying by $i$ spins a point a clean 90 degrees around the screen.\n\nWhy this matters:\nThis gives equations like $x^2 + 1 = 0$ real answers and is exactly how engineers describe AC circuits, with one part for resistance and one for phase.",
      bodyLatex: "i^2=-1",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-intro",
      questionIds: [
        "00000007-0000-4000-8000-000000000671",
        "00000007-0000-4000-8000-000000000672",
        "00000007-0000-4000-8000-000000000673",
        "00000007-0000-4000-8000-000000000674",
        "00000007-0000-4000-8000-000000000675"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000069",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000069",
      inventoryCode: "A3.2-C",
      kind: "computation",
      title: "A3.2 Standard Form Computations",
      bodyMarkdown:
        "What this means:\nIntroductory complex-number computations ask you to identify real and imaginary parts, rewrite powers of $i$, and express answers in $a+bi$ form. Always finish with real part first and imaginary coefficient second.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of a radar screen. A complex number is just a point on it, written $z = a + bi$: the real part $a$ is how far you go right, and $b$ tells you how far up. The letter $i$ is not a mistake or something fake; it is the special quarter-turn unit defined by $i^2 = -1$. So multiplying by $i$ spins a point a clean 90 degrees around the screen.\n\nWhy this matters:\nThis gives equations like $x^2 + 1 = 0$ real answers and is exactly how engineers describe AC circuits, with one part for resistance and one for phase.",
      bodyLatex: "i^4=1",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-intro",
      questionIds: [
        "00000007-0000-4000-8000-000000000681",
        "00000007-0000-4000-8000-000000000682",
        "00000007-0000-4000-8000-000000000683",
        "00000007-0000-4000-8000-000000000684",
        "00000007-0000-4000-8000-000000000685"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000070",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000070",
      inventoryCode: "A3.3-T",
      kind: "definition",
      title: "A3.3 Complex Arithmetic Rules",
      bodyMarkdown:
        "What this means:\nAdd and subtract complex numbers by combining real parts and imaginary parts. Multiply by expanding and using $i^2=-1$:\n\n$$(a+bi)(c+di)=(ac-bd)+(ad+bc)i.$$\n\nDivision is handled by multiplying top and bottom by the conjugate of the denominator.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nTreat $a + bi$ like the pair (dollars, cents): you only ever combine like with like. To add or subtract, add the real parts together and the imaginary parts together. To multiply, expand the brackets like normal and then swap any $i^2$ for $-1$: $$(a+bi)(c+di) = (ac-bd) + (ad+bc)i.$$ For example $(1+2i)(3+4i) = -5 + 10i$.\n\nWhy this matters:\nThese four rules let you do all complex algebra; dividing is just multiplying top and bottom by the conjugate to clear $i$ from the bottom.",
      bodyLatex: "(a+bi)(c+di)=(ac-bd)+(ad+bc)i",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-arithmetic",
      questionIds: [
        "00000007-0000-4000-8000-000000000691",
        "00000007-0000-4000-8000-000000000692",
        "00000007-0000-4000-8000-000000000693",
        "00000007-0000-4000-8000-000000000694",
        "00000007-0000-4000-8000-000000000695"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000071",
      inventoryCode: "A3.3-H",
      kind: "theorem",
      title: "A3.3 Arithmetic Laws for Complex Numbers",
      bodyMarkdown:
        "What this means:\nComplex addition and multiplication follow the familiar field laws: commutativity, associativity, distributivity, additive inverses, and multiplicative inverses for non-zero numbers. These laws justify ordinary algebraic manipulation, provided $i^2=-1$ is used whenever powers of $i$ appear.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nTreat $a + bi$ like the pair (dollars, cents): you only ever combine like with like. To add or subtract, add the real parts together and the imaginary parts together. To multiply, expand the brackets like normal and then swap any $i^2$ for $-1$: $$(a+bi)(c+di) = (ac-bd) + (ad+bc)i.$$ For example $(1+2i)(3+4i) = -5 + 10i$.\n\nWhy this matters:\nThese four rules let you do all complex algebra; dividing is just multiplying top and bottom by the conjugate to clear $i$ from the bottom.",
      bodyLatex: "z+w=w+z",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-arithmetic",
      questionIds: [
        "00000007-0000-4000-8000-000000000701",
        "00000007-0000-4000-8000-000000000702"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000072",
      inventoryCode: "A3.3-C",
      kind: "computation",
      title: "A3.3 Arithmetic and Division Examples",
      bodyMarkdown:
        "What this means:\nTo divide by a complex number, multiply by the conjugate of the denominator:\n\n$$\\frac{1}{a+bi}=\\frac{a-bi}{a^2+b^2}.$$\n\nThis makes the denominator real because $(a+bi)(a-bi)=a^2+b^2$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nTreat $a + bi$ like the pair (dollars, cents): you only ever combine like with like. To add or subtract, add the real parts together and the imaginary parts together. To multiply, expand the brackets like normal and then swap any $i^2$ for $-1$: $$(a+bi)(c+di) = (ac-bd) + (ad+bc)i.$$ For example $(1+2i)(3+4i) = -5 + 10i$.\n\nWhy this matters:\nThese four rules let you do all complex algebra; dividing is just multiplying top and bottom by the conjugate to clear $i$ from the bottom.",
      bodyLatex: "\\frac{1}{a+bi}=\\frac{a-bi}{a^2+b^2}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-arithmetic",
      questionIds: [
        "00000007-0000-4000-8000-000000000711",
        "00000007-0000-4000-8000-000000000712",
        "00000007-0000-4000-8000-000000000713",
        "00000007-0000-4000-8000-000000000714",
        "00000007-0000-4000-8000-000000000715"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      inventoryCode: "A3.4-D",
      kind: "definition",
      title: "A3.4 Real Part, Imaginary Part, and Conjugate",
      bodyMarkdown:
        "What this means:\nA complex number is a 2D coordinate, and its conjugate is a physical mirror reflection.\n\nThe conjugate flips your vertical altitude upside down across the horizontal ground line.\n\nYour forward progress — the real part — stays exactly the same.\n\n$$\\overline{a+bi}=a-bi.$$\n\nA number multiplied by its own conjugate always lands on a real, non-negative value, since $z\\overline{z}=|z|^2$.\n\nIn a Maple-style terminal, reflect a number with `conjugate(z)`, and split it with `Re(z)` and `Im(z)`.\n\nEngineers rely on this mirror trick whenever they need to undo a phase shift in an AC circuit.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture the number as a point above (or below) a flat floor line. The conjugate is its mirror image flipped across that floor: the sideways part stays, the up-down part flips sign, so $\\overline{a+bi} = a - bi$. The neat payoff: multiply a number by its own conjugate and the $i$ vanishes, always leaving a plain non-negative real number, since $z\\overline{z} = |z|^2$ (e.g. $z=3+4i$ gives $25$).\n\nWhy this matters:\nThat trick is the key to dividing complex numbers cleanly, because the conjugate turns any denominator into a simple real number.",
      bodyLatex: "\\overline{a+bi}=a-bi",
      visualDirective:
        "Drag the complex coordinate node around the radar grid. Watch the shadow conjugate node perfectly mirror your movements across the horizontal real axis, tracking your exact inverse phase.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-conjugate",
      questionIds: [
        "00000007-0000-4000-8000-000000000721",
        "00000007-0000-4000-8000-000000000722",
        "00000007-0000-4000-8000-000000000723",
        "00000007-0000-4000-8000-000000000724",
        "00000007-0000-4000-8000-000000000725"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000074",
      inventoryCode: "A3.4-H",
      kind: "theorem",
      title: "A3.4 Equality by Real and Imaginary Parts",
      bodyMarkdown:
        "What this means:\nTwo complex numbers are equal exactly when their real parts and imaginary parts match:\n\n$$a+bi=c+di\\iff a=c\\text{ and }b=d.$$\n\nThis turns complex equations into simultaneous real equations.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture the number as a point above (or below) a flat floor line. The conjugate is its mirror image flipped across that floor: the sideways part stays, the up-down part flips sign, so $\\overline{a+bi} = a - bi$. The neat payoff: multiply a number by its own conjugate and the $i$ vanishes, always leaving a plain non-negative real number, since $z\\overline{z} = |z|^2$ (e.g. $z=3+4i$ gives $25$).\n\nWhy this matters:\nThat trick is the key to dividing complex numbers cleanly, because the conjugate turns any denominator into a simple real number.",
      bodyLatex: "a+bi=c+di\\iff a=c\\text{ and }b=d",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-conjugate",
      questionIds: [
        "00000007-0000-4000-8000-000000000731",
        "00000007-0000-4000-8000-000000000732",
        "00000007-0000-4000-8000-000000000733",
        "00000007-0000-4000-8000-000000000734",
        "00000007-0000-4000-8000-000000000735"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      inventoryCode: "A3.4-C",
      kind: "computation",
      title: "A3.4 Conjugate Manipulation Examples",
      bodyMarkdown:
        "What this means:\nConjugate examples often use the identities\n\n$$\\overline{z+w}=\\overline{z}+\\overline{w},\\quad \\overline{zw}=\\overline{z}\\,\\overline{w},\\quad z\\overline{z}=|z|^2.$$\n\nThese identities simplify division, real-imaginary equations, and polynomial root arguments.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture the number as a point above (or below) a flat floor line. The conjugate is its mirror image flipped across that floor: the sideways part stays, the up-down part flips sign, so $\\overline{a+bi} = a - bi$. The neat payoff: multiply a number by its own conjugate and the $i$ vanishes, always leaving a plain non-negative real number, since $z\\overline{z} = |z|^2$ (e.g. $z=3+4i$ gives $25$).\n\nWhy this matters:\nThat trick is the key to dividing complex numbers cleanly, because the conjugate turns any denominator into a simple real number.",
      bodyLatex: "\\overline{zw}=\\overline{z}\\,\\overline{w}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-conjugate",
      questionIds: [
        "00000007-0000-4000-8000-000000000741",
        "00000007-0000-4000-8000-000000000742",
        "00000007-0000-4000-8000-000000000743",
        "00000007-0000-4000-8000-000000000744",
        "00000007-0000-4000-8000-000000000745"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000076",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      inventoryCode: "A3.5-T",
      kind: "definition",
      title: "A3.5 Argand Diagram",
      bodyMarkdown:
        "What this means:\nThe Argand diagram is the radar screen itself.\n\nEvery complex number $z=a+bi$ is just the point $(a,b)$ on that screen.\n\nThe horizontal axis tracks the real part; the vertical axis tracks the imaginary part.\n\n$$z=a+bi\\ \\leftrightarrow\\ (a,b).$$\n\nOnce a number is a point, complex arithmetic becomes physical movement — translation, reflection, scaling, and rotation.\n\nIn a Maple-style terminal, build the point with a capital `I`, as in `3 + 4*I`, and read its axes with `Re(z)` and `Im(z)`.\n\nIt is the same plane engineers use to plot AC signals.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThe Argand diagram is the actual map for complex numbers. Each number $z = a + bi$ becomes the dot at coordinates $(a, b)$: the across-axis shows the real part, the up-axis shows the imaginary part. $$z = a + bi \\;\\leftrightarrow\\; (a, b).$$ Once every number is a dot, arithmetic turns into pictures you can see: shifting, flipping, stretching, and spinning.\n\nWhy this matters:\nSeeing numbers as points means you can solve geometry questions by drawing, and it sets up polar form, where angle and distance take over.",
      bodyLatex: "z=a+bi\\leftrightarrow(a,b)",
      visualDirective:
        "Drag the complex coordinate node around the radar grid and watch its real and imaginary axis read-outs update live as the point moves between the four quadrants.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-argand",
      questionIds: [
        "00000007-0000-4000-8000-000000000751",
        "00000007-0000-4000-8000-000000000752",
        "00000007-0000-4000-8000-000000000753",
        "00000007-0000-4000-8000-000000000754",
        "00000007-0000-4000-8000-000000000755"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000077",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      inventoryCode: "A3.5-D",
      kind: "definition",
      title: "A3.5 Real and Imaginary Axes",
      bodyMarkdown:
        "What this means:\nThe real axis consists of complex numbers with imaginary part 0. The imaginary axis consists of complex numbers with real part 0. On the Argand diagram, conjugation reflects a point across the real axis.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThe Argand diagram is the actual map for complex numbers. Each number $z = a + bi$ becomes the dot at coordinates $(a, b)$: the across-axis shows the real part, the up-axis shows the imaginary part. $$z = a + bi \\;\\leftrightarrow\\; (a, b).$$ Once every number is a dot, arithmetic turns into pictures you can see: shifting, flipping, stretching, and spinning.\n\nWhy this matters:\nSeeing numbers as points means you can solve geometry questions by drawing, and it sets up polar form, where angle and distance take over.",
      bodyLatex: "\\operatorname{Im}(z)=0",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-argand",
      questionIds: [
        "00000007-0000-4000-8000-000000000761",
        "00000007-0000-4000-8000-000000000762",
        "00000007-0000-4000-8000-000000000763",
        "00000007-0000-4000-8000-000000000764",
        "00000007-0000-4000-8000-000000000765"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000078",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      inventoryCode: "A3.5-C",
      kind: "computation",
      title: "A3.5 Argand Diagram Computations",
      bodyMarkdown:
        "What this means:\nOn the Argand diagram, addition acts like vector addition of points from the origin. If $z=a+bi$ and $w=c+di$, then\n\n$$z+w=(a+c)+(b+d)i.$$\n\nConjugation is reflection in the real axis, and multiplication by $i$ rotates by $90^\\circ$ anticlockwise.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThe Argand diagram is the actual map for complex numbers. Each number $z = a + bi$ becomes the dot at coordinates $(a, b)$: the across-axis shows the real part, the up-axis shows the imaginary part. $$z = a + bi \\;\\leftrightarrow\\; (a, b).$$ Once every number is a dot, arithmetic turns into pictures you can see: shifting, flipping, stretching, and spinning.\n\nWhy this matters:\nSeeing numbers as points means you can solve geometry questions by drawing, and it sets up polar form, where angle and distance take over.",
      bodyLatex: "z+w\\leftrightarrow(a+c,b+d)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-argand",
      questionIds: [
        "00000007-0000-4000-8000-000000000771",
        "00000007-0000-4000-8000-000000000772",
        "00000007-0000-4000-8000-000000000773",
        "00000007-0000-4000-8000-000000000774",
        "00000007-0000-4000-8000-000000000775"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000079",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      inventoryCode: "A3.6-D",
      kind: "definition",
      title: "A3.6 Modulus, Argument, and Polar Form",
      bodyMarkdown:
        "What this means:\nRectangular form tells you to walk 3 blocks east and 4 blocks north — a city-grid instruction.\n\nPolar form drops you into a laser turret instead.\n\nThe argument is exactly what angle to aim; the modulus is exactly how far to fire.\n\n$$z=r(\\cos\\theta+i\\sin\\theta),\\qquad r=|z|.$$\n\nThe modulus $r$ is the distance to the target, and $\\theta$ is the rotation off the positive real axis.\n\nIn a Maple-style terminal, measure the length with `abs(z)`, read the angle with `argument(z)`, and write exact angles using `Pi`.\n\nIt is the natural form for anything that rotates or repeats, like a turning arm or a wave.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nInstead of saying go 3 right and 4 up, give a distance and a direction, like aiming a spotlight. The modulus $r = |z|$ is how far the point sits from the centre, and the argument $\\theta$ is the angle turned from the rightward (positive real) direction. $$z = r(\\cos\\theta + i\\sin\\theta).$$ For $z = 3 + 4i$ the distance is $r = 5$.\n\nWhy this matters:\nDistance-and-angle form makes multiplying, powering, and rooting complex numbers far easier, and it is the natural language for rotations and wave phase.",
      bodyLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
      visualDirective:
        "Toggle the console from Grid Mode to Turret Mode. Spin the argument wheel to aim the trajectory, and slide the modulus throttle to stretch the vector to its exact coordinate lock.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-polar",
      questionIds: [
        "00000007-0000-4000-8000-000000000781",
        "00000007-0000-4000-8000-000000000782",
        "00000007-0000-4000-8000-000000000783",
        "00000007-0000-4000-8000-000000000784",
        "00000007-0000-4000-8000-000000000785"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000080",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      inventoryCode: "A3.6-C",
      kind: "computation",
      title: "A3.6 Polar Conversion Examples",
      bodyMarkdown:
        "What this means:\nPolar conversion requires both a length and a quadrant. The equation $\\tan\\theta=\\frac{b}{a}$ gives a reference angle, but the signs of $a$ and $b$ determine the correct quadrant.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nInstead of saying go 3 right and 4 up, give a distance and a direction, like aiming a spotlight. The modulus $r = |z|$ is how far the point sits from the centre, and the argument $\\theta$ is the angle turned from the rightward (positive real) direction. $$z = r(\\cos\\theta + i\\sin\\theta).$$ For $z = 3 + 4i$ the distance is $r = 5$.\n\nWhy this matters:\nDistance-and-angle form makes multiplying, powering, and rooting complex numbers far easier, and it is the natural language for rotations and wave phase.",
      bodyLatex: "\\tan\\theta=\\frac{b}{a}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-polar",
      questionIds: [
        "00000007-0000-4000-8000-000000000791",
        "00000007-0000-4000-8000-000000000792",
        "00000007-0000-4000-8000-000000000793",
        "00000007-0000-4000-8000-000000000794",
        "00000007-0000-4000-8000-000000000795"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      inventoryCode: "A3.7-H",
      kind: "theorem",
      title: "A3.7 Polar Arithmetic, De Moivre, and Roots",
      bodyMarkdown:
        "What this means:\nIn the laser turret, multiplication becomes beautifully simple.\n\nTo multiply two complex numbers, you add their aim angles and multiply their fire distances.\n\nDe Moivre's theorem is just that rule applied over and over to a power:\n\n$$\\left(r(\\cos\\theta+i\\sin\\theta)\\right)^n=r^n(\\cos n\\theta+i\\sin n\\theta).$$\n\nFor an $n$th root, run it backwards — take the $n$th root of the modulus and divide every available argument by $n$.\n\nIn a Maple-style terminal, lean on `abs(z)`, `argument(z)`, and exact `Pi` angles so the rotations stay precise.\n\nEngineers raise and rotate phasors exactly this way when stacking signal phase shifts.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nIn angle-and-distance form, multiplying is delightfully simple: add the two angles and multiply the two distances. Repeat that for a power and you get De Moivre's rule: $$\\big(r(\\cos\\theta + i\\sin\\theta)\\big)^n = r^n(\\cos n\\theta + i\\sin n\\theta).$$ For example $(1+i)^2$: distance $\\sqrt2$ becomes $2$ and angle $45^\\circ$ becomes $90^\\circ$, giving $2i$. For an $n$th root, run it backwards: take the $n$th root of the distance and divide the angle by $n$.\n\nWhy this matters:\nThis turns brutal powers and roots into quick angle arithmetic, and it is how engineers stack signal phase shifts when combining waves.",
      bodyLatex:
        "\\left(r(\\cos\\theta+i\\sin\\theta)\\right)^n=r^n(\\cos n\\theta+i\\sin n\\theta)",
      visualDirective:
        "Spin the argument wheel and watch the modulus throttle: raising the vector to a power multiplies the fire distance and stacks the rotation angle every single step.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-powers",
      questionIds: [
        "00000007-0000-4000-8000-000000000801",
        "00000007-0000-4000-8000-000000000802",
        "00000007-0000-4000-8000-000000000803",
        "00000007-0000-4000-8000-000000000804",
        "00000007-0000-4000-8000-000000000805"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000082",
      inventoryCode: "A3.7-C",
      kind: "computation",
      title: "A3.7 Powers and Roots Examples",
      bodyMarkdown:
        "What this means:\nThe $n$th roots of $r(\\cos\\theta+i\\sin\\theta)$ are\n\n$$z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right),\\quad k=0,\\ldots,n-1.$$\n\nThis formula gives roots equally spaced around a circle.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nIn angle-and-distance form, multiplying is delightfully simple: add the two angles and multiply the two distances. Repeat that for a power and you get De Moivre's rule: $$\\big(r(\\cos\\theta + i\\sin\\theta)\\big)^n = r^n(\\cos n\\theta + i\\sin n\\theta).$$ For example $(1+i)^2$: distance $\\sqrt2$ becomes $2$ and angle $45^\\circ$ becomes $90^\\circ$, giving $2i$. For an $n$th root, run it backwards: take the $n$th root of the distance and divide the angle by $n$.\n\nWhy this matters:\nThis turns brutal powers and roots into quick angle arithmetic, and it is how engineers stack signal phase shifts when combining waves.",
      bodyLatex:
        "z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-powers",
      questionIds: [
        "00000007-0000-4000-8000-000000000811",
        "00000007-0000-4000-8000-000000000812",
        "00000007-0000-4000-8000-000000000813",
        "00000007-0000-4000-8000-000000000814",
        "00000007-0000-4000-8000-000000000815"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000083",
      inventoryCode: "A3.8-A",
      kind: "application",
      title: "A3.8 Trigonometric Identities from Complex Numbers",
      bodyMarkdown:
        "What this means:\nComplex polar form and Euler notation connect algebra to trigonometry:\n\n$$e^{i\\theta}=\\cos\\theta+i\\sin\\theta.$$\n\nExpanding powers such as $(\\cos\\theta+i\\sin\\theta)^n$ and comparing real and imaginary parts produces multiple-angle identities.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nEuler's formula is a neat shortcut: a point at angle $\\theta$ on the unit circle is just $$e^{i\\theta} = \\cos\\theta + i\\sin\\theta.$$ Because raising this to a power only multiplies the angle, you can square $(\\cos\\theta + i\\sin\\theta)$, then match up the real and imaginary parts on both sides. Squaring, for instance, hands you $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta$ and $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$ for free.\n\nWhy this matters:\nIt is a machine for generating double- and multiple-angle trig identities without memorising them, all from one clean rotation.",
      bodyLatex: "e^{i\\theta}=\\cos\\theta+i\\sin\\theta",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-trig",
      questionIds: [
        "00000007-0000-4000-8000-000000000821",
        "00000007-0000-4000-8000-000000000822",
        "00000007-0000-4000-8000-000000000823"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000084",
      inventoryCode: "A3.8-C",
      kind: "computation",
      title: "A3.8 Trigonometric Computation Examples",
      bodyMarkdown:
        "What this means:\nTrigonometric applications usually ask you to expand a complex power and compare real or imaginary parts. The real part gives cosine identities; the imaginary part gives sine identities.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nEuler's formula is a neat shortcut: a point at angle $\\theta$ on the unit circle is just $$e^{i\\theta} = \\cos\\theta + i\\sin\\theta.$$ Because raising this to a power only multiplies the angle, you can square $(\\cos\\theta + i\\sin\\theta)$, then match up the real and imaginary parts on both sides. Squaring, for instance, hands you $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta$ and $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$ for free.\n\nWhy this matters:\nIt is a machine for generating double- and multiple-angle trig identities without memorising them, all from one clean rotation.",
      bodyLatex: "\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-trig",
      questionIds: [
        "00000007-0000-4000-8000-000000000831",
        "00000007-0000-4000-8000-000000000832",
        "00000007-0000-4000-8000-000000000833",
        "00000007-0000-4000-8000-000000000834",
        "00000007-0000-4000-8000-000000000835"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000085",
      inventoryCode: "A3.9-A",
      kind: "application",
      title: "A3.9 Complex Loci and Geometric Operations",
      bodyMarkdown:
        "What this means:\nComplex loci translate algebraic conditions into regions on the Argand diagram. The condition\n\n$$|z-a|=r$$\n\nis the circle with centre $a$ and radius $r$. Argument conditions describe rays or sectors, and multiplication by a complex number scales and rotates.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nHere the radar map flips around: instead of plotting one number, you describe a whole shape by a rule. The rule $$|z - a| = r$$ says stay exactly distance $r$ from the fixed point $a$, which traces a circle of radius $r$ centred at $a$. Fixing the angle instead gives a straight ray fanning out from a point.\n\nWhy this matters:\nThis lets you turn algebra statements into circles, rays, and regions you can draw, and shows that multiplying by a complex number just scales and rotates a whole picture.",
      bodyLatex: "|z-a|=r",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000841",
        "00000007-0000-4000-8000-000000000842",
        "00000007-0000-4000-8000-000000000843",
        "00000007-0000-4000-8000-000000000844",
        "00000007-0000-4000-8000-000000000845"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000086",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000086",
      inventoryCode: "A3.9-C",
      kind: "computation",
      title: "A3.9 Loci and Rotation Examples",
      bodyMarkdown:
        "What this means:\nA condition on $\\arg(z-a)$ describes the direction of the ray from the point $a$ to $z$. Inequalities in modulus describe inside or outside circles; inequalities in argument describe sectors. Multiplication by $re^{i\\theta}$ scales by $r$ and rotates by $\\theta$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nHere the radar map flips around: instead of plotting one number, you describe a whole shape by a rule. The rule $$|z - a| = r$$ says stay exactly distance $r$ from the fixed point $a$, which traces a circle of radius $r$ centred at $a$. Fixing the angle instead gives a straight ray fanning out from a point.\n\nWhy this matters:\nThis lets you turn algebra statements into circles, rays, and regions you can draw, and shows that multiplying by a complex number just scales and rotates a whole picture.",
      bodyLatex: "\\arg(z-a)=\\theta",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000851",
        "00000007-0000-4000-8000-000000000852",
        "00000007-0000-4000-8000-000000000853",
        "00000007-0000-4000-8000-000000000854",
        "00000007-0000-4000-8000-000000000855"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000087",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000087",
      inventoryCode: "A3.10-T",
      kind: "definition",
      title: "A3.10 Complex Polynomial Roots and Factors",
      bodyMarkdown:
        "What this means:\nSolving $z^n=1$ is not just an algebra problem.\n\nIt is dividing a full 360-degree mechanical rotation into exactly $n$ symmetrical anchor points.\n\nThe roots of unity space themselves into a perfectly even polygon around the unit circle.\n\n$$z^n=1\\ \\Rightarrow\\ z=\\exp\\!\\left(\\frac{2\\pi i k}{n}\\right),\\quad k=0,1,\\ldots,n-1.$$\n\nThat even spacing is also what keeps a spinning wheel balanced.\n\nIn a Maple-style terminal, evaluate complex exponentials as `exp(I*theta)` and crack high-degree polynomials with `solve()`.\n\nThis even-spacing maths is the heart of the Fast Fourier Transform, which splits a messy audio signal into clean, evenly spaced frequencies.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine pinning evenly spaced seats around a circular table so it stays balanced when it spins. Solving $z^n=1$ does exactly that: the answers (the 'roots of unity') sit at $n$ equally spaced points around the unit circle. For example $z^3=1$ gives three points at $0^\\circ$, $120^\\circ$, and $240^\\circ$. More generally, a number $\\alpha$ is a root of a polynomial exactly when $(z-\\alpha)$ divides it cleanly.\n\nWhy this matters:\nIt turns hard equations into a tidy pattern of evenly placed points, which is what keeps spinning machinery balanced and powers fast signal-processing tools like the FFT.",
      bodyLatex: "p(\\alpha)=0\\iff (z-\\alpha)\\text{ is a factor of }p(z)",
      visualDirective:
        "Increase the polynomial degree slider on the control deck. Watch the root nodes automatically spawn and slide along the unit circle, spacing themselves perfectly evenly to maintain absolute mechanical balance.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-roots",
      questionIds: [
        "00000007-0000-4000-8000-000000000861",
        "00000007-0000-4000-8000-000000000862",
        "00000007-0000-4000-8000-000000000863",
        "00000007-0000-4000-8000-000000000864",
        "00000007-0000-4000-8000-000000000865"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000088",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      inventoryCode: "A3.10-T",
      kind: "definition",
      title: "A3.10 Roots and Factors",
      bodyMarkdown:
        "What this means:\nWhen $\\alpha$ is a root, polynomial division gives $p(z)=(z-\\alpha)q(z)$. This reduces factorisation one root at a time. The remainder theorem says the remainder on division by $z-\\alpha$ is $p(\\alpha)$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine pinning evenly spaced seats around a circular table so it stays balanced when it spins. Solving $z^n=1$ does exactly that: the answers (the 'roots of unity') sit at $n$ equally spaced points around the unit circle. For example $z^3=1$ gives three points at $0^\\circ$, $120^\\circ$, and $240^\\circ$. More generally, a number $\\alpha$ is a root of a polynomial exactly when $(z-\\alpha)$ divides it cleanly.\n\nWhy this matters:\nIt turns hard equations into a tidy pattern of evenly placed points, which is what keeps spinning machinery balanced and powers fast signal-processing tools like the FFT.",
      bodyLatex: "p(z)=(z-\\alpha)q(z)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-roots",
      questionIds: [
        "00000007-0000-4000-8000-000000000871",
        "00000007-0000-4000-8000-000000000872",
        "00000007-0000-4000-8000-000000000873",
        "00000007-0000-4000-8000-000000000874",
        "00000007-0000-4000-8000-000000000875"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000089",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000089",
      inventoryCode: "A3.10-T",
      kind: "theorem",
      title: "A3.10 Real-Coefficient Factorisation",
      bodyMarkdown:
        "What this means:\nFor polynomials with real coefficients, non-real roots occur in conjugate pairs:\n\n$$p(a+bi)=0\\Rightarrow p(a-bi)=0.$$\n\nThis is why real polynomials factor over $\\mathbb{R}$ into real linear factors and irreducible real quadratic factors.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine pinning evenly spaced seats around a circular table so it stays balanced when it spins. Solving $z^n=1$ does exactly that: the answers (the 'roots of unity') sit at $n$ equally spaced points around the unit circle. For example $z^3=1$ gives three points at $0^\\circ$, $120^\\circ$, and $240^\\circ$. More generally, a number $\\alpha$ is a root of a polynomial exactly when $(z-\\alpha)$ divides it cleanly.\n\nWhy this matters:\nIt turns hard equations into a tidy pattern of evenly placed points, which is what keeps spinning machinery balanced and powers fast signal-processing tools like the FFT.",
      bodyLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-roots",
      questionIds: [
        "00000007-0000-4000-8000-000000000881",
        "00000007-0000-4000-8000-000000000882",
        "00000007-0000-4000-8000-000000000883"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000090",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      inventoryCode: "A3.10-H",
      kind: "theorem",
      title: "A3.10 Polynomial Theorem Family",
      bodyMarkdown:
        "What this means:\nThe chapter's polynomial results include the remainder theorem, factor theorem, fundamental theorem of algebra, complex factorisation, conjugate-root theorem, and real factorisation into linear and quadratic factors. Over $\\mathbb{C}$,\n\n$$p(z)=a\\prod_{k=1}^n(z-\\alpha_k)$$\n\nwhen roots are counted with multiplicity.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine pinning evenly spaced seats around a circular table so it stays balanced when it spins. Solving $z^n=1$ does exactly that: the answers (the 'roots of unity') sit at $n$ equally spaced points around the unit circle. For example $z^3=1$ gives three points at $0^\\circ$, $120^\\circ$, and $240^\\circ$. More generally, a number $\\alpha$ is a root of a polynomial exactly when $(z-\\alpha)$ divides it cleanly.\n\nWhy this matters:\nIt turns hard equations into a tidy pattern of evenly placed points, which is what keeps spinning machinery balanced and powers fast signal-processing tools like the FFT.",
      bodyLatex: "p(z)=a\\prod_{k=1}^n(z-\\alpha_k)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-roots",
      questionIds: [
        "00000007-0000-4000-8000-000000000891",
        "00000007-0000-4000-8000-000000000892",
        "00000007-0000-4000-8000-000000000893",
        "00000007-0000-4000-8000-000000000894",
        "00000007-0000-4000-8000-000000000895"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      inventoryCode: "A3.10-C",
      kind: "computation",
      title: "A3.10 Polynomial Computation Examples",
      bodyMarkdown:
        "What this means:\nFor a real polynomial with non-real root $\\alpha$, the conjugate root $\\overline{\\alpha}$ gives the real quadratic factor\n\n$$z^2-2\\operatorname{Re}(\\alpha)z+|\\alpha|^2.$$\n\nThis is a fast way to build real factors from complex roots.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine pinning evenly spaced seats around a circular table so it stays balanced when it spins. Solving $z^n=1$ does exactly that: the answers (the 'roots of unity') sit at $n$ equally spaced points around the unit circle. For example $z^3=1$ gives three points at $0^\\circ$, $120^\\circ$, and $240^\\circ$. More generally, a number $\\alpha$ is a root of a polynomial exactly when $(z-\\alpha)$ divides it cleanly.\n\nWhy this matters:\nIt turns hard equations into a tidy pattern of evenly placed points, which is what keeps spinning machinery balanced and powers fast signal-processing tools like the FFT.",
      bodyLatex: "z^2-2\\operatorname{Re}(\\alpha)z+|\\alpha|^2",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-roots",
      questionIds: [
        "00000007-0000-4000-8000-000000000901",
        "00000007-0000-4000-8000-000000000902",
        "00000007-0000-4000-8000-000000000903",
        "00000007-0000-4000-8000-000000000904",
        "00000007-0000-4000-8000-000000000905"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000092",
      inventoryCode: "A3.11-P",
      kind: "proof",
      title: "A3.11 Proof by Induction",
      bodyMarkdown:
        "What this means:\nMathematical induction is a structural chain reaction.\n\nFirst you prove the absolute bottom step can hold your weight — the base case.\n\nThen you prove the engineering logic: if any given step is stable, the step immediately above it is structurally guaranteed to hold.\n\n$$P(1)\\ \\text{and}\\ \\bigl(P(k)\\Rightarrow P(k+1)\\bigr).$$\n\nLock both rules and the entire infinite staircase is certified for use.\n\nIn a Maple-style terminal, expand the inductive step cleanly with `expand(...)` and nest every parenthesis precisely.\n\nThis is the same logic engineers use to verify recursive algorithms and to certify repeating loops on an automated assembly line.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of an infinitely tall ladder. To prove you can reach every rung, you only need two things: that you can stand on the first rung, and a rule that getting onto any rung lets you climb to the next one. That is induction: prove the statement for $n=1$ (the base case), then prove that if it holds for some $k$ it must hold for $k+1$. Together these guarantee it holds for every whole number.\n\nWhy this matters:\nIt is how you prove a formula works for all of infinitely many cases at once, instead of checking them one by one forever.",
      bodyLatex: "P(1)\\text{ and }P(k)\\Rightarrow P(k+1)",
      visualDirective:
        "Knock over the base-case domino on the timeline. Watch the automated chain reaction seamlessly validate every subsequent integer state without requiring manual calculation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-induction",
      questionIds: [
        "00000007-0000-4000-8000-000000000911",
        "00000007-0000-4000-8000-000000000912"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000093",
      inventoryCode: "A3.11-C",
      kind: "computation",
      title: "A3.11 Induction Examples",
      bodyMarkdown:
        "What this means:\nInduction examples reward a clear structure more than a clever shortcut. Write the statement $P(n)$, verify the base case, assume $P(k)$, and transform the $k+1$ case until the induction hypothesis can be inserted.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of an infinitely tall ladder. To prove you can reach every rung, you only need two things: that you can stand on the first rung, and a rule that getting onto any rung lets you climb to the next one. That is induction: prove the statement for $n=1$ (the base case), then prove that if it holds for some $k$ it must hold for $k+1$. Together these guarantee it holds for every whole number.\n\nWhy this matters:\nIt is how you prove a formula works for all of infinitely many cases at once, instead of checking them one by one forever.",
      bodyLatex: "\\sum_{r=1}^n r=\\frac{n(n+1)}{2}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-induction",
      questionIds: [
        "00000007-0000-4000-8000-000000000921",
        "00000007-0000-4000-8000-000000000922"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000094",
      inventoryCode: "A3.12-H",
      kind: "theorem",
      title: "A3.12 Binomial Theorem",
      bodyMarkdown:
        "What this means:\nThe binomial theorem is the certified blueprint for expanding any power of a sum.\n\nIt is proved by exactly the staircase logic of induction — base case, then each step guaranteeing the next.\n\n$$(a+b)^n=\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r.$$\n\nIn complex work it lets you raise $(a+bi)$ to a power, then read off the real and imaginary parts separately.\n\nEvery coefficient is just one entry read straight off Pascal's triangle.\n\nIn a Maple-style terminal, expand a complex power cleanly with `expand(...)`, keeping each bracket precisely nested.\n\nEngineers reach for this controlled expansion when verifying recursive formulas and structural loop counts.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nMultiplying out $(a+b)^n$ by hand gets ugly fast. The binomial theorem is a ready-made recipe that gives every term instantly, with the numbers out front read straight off Pascal's triangle. For instance $(a+b)^3=a^3+3a^2b+3ab^2+b^3$, using the row $1,3,3,1$. The general pattern is $$(a+b)^n=\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r.$$\n\nWhy this matters:\nIt expands any power of a sum in one step, which is essential for raising complex numbers like $(a+bi)^n$ and then reading off the real and imaginary parts.",
      bodyLatex: "(a+b)^n=\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r",
      visualDirective:
        "Step the binomial power slider upward and watch each new row of Pascal's triangle lock into place, every coefficient certified before the next row builds on it.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-binomial",
      questionIds: [
        "00000007-0000-4000-8000-000000000931",
        "00000007-0000-4000-8000-000000000932"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000095",
      inventoryCode: "A3.12-C",
      kind: "computation",
      title: "A3.12 Binomial Computation Examples",
      bodyMarkdown:
        "What this means:\nBinomial examples ask for expansions, coefficients, or complex-number simplifications. The coefficient of $a^{n-r}b^r$ in $(a+b)^n$ is $\\binom{n}{r}$. Keep track of powers of $i$ after expanding.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nMultiplying out $(a+b)^n$ by hand gets ugly fast. The binomial theorem is a ready-made recipe that gives every term instantly, with the numbers out front read straight off Pascal's triangle. For instance $(a+b)^3=a^3+3a^2b+3ab^2+b^3$, using the row $1,3,3,1$. The general pattern is $$(a+b)^n=\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r.$$\n\nWhy this matters:\nIt expands any power of a sum in one step, which is essential for raising complex numbers like $(a+bi)^n$ and then reading off the real and imaginary parts.",
      bodyLatex: "\\binom{n}{r}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a3-binomial",
      questionIds: [
        "00000007-0000-4000-8000-000000000941",
        "00000007-0000-4000-8000-000000000942"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000096",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000096",
      inventoryCode: "A3.13-A",
      kind: "application",
      title: "A3.13 Maple-Style Complex Number Workflow",
      bodyMarkdown:
        "What this means:\nThe execution terminal does not understand context.\n\nYou must explicitly command it to separate the real resistance from the imaginary phase shift.\n\nThe imaginary unit is always a capital `I` — a lowercase `i` is just an undefined variable to the engine.\n\n$$\\texttt{Re(z)},\\quad \\texttt{Im(z)},\\quad \\texttt{abs(z)},\\quad \\texttt{argument(z)}.$$\n\nFormat polar rotation angles with `Pi` so a precise quarter-turn never collapses into a rounding error.\n\nSet up the complex form by hand first, then let the terminal verify the arithmetic.\n\nThis is the discipline that lets engineers script reliable phase and impedance calculations.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nMaple is a calculator that does algebra symbolically, and here you use it to check your complex-number work. The one rule to never forget: the imaginary unit is a capital $I$ (a lowercase $i$ is just an undefined letter to it). You would type things like $\\texttt{Re(z)}$ and $\\texttt{Im(z)}$ to split a number, $\\texttt{abs(z)}$ for its size, and $\\texttt{argument(z)}$ for its angle, writing exact angles with $\\texttt{Pi}$.\n\nWhy this matters:\nIt lets you set up the complex problem by hand, then have the computer confirm the messy arithmetic so phase and impedance calculations stay exact.",
      bodyLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
      visualDirective:
        "Use the interactive console macro chart below to test your 'I' versus 'i' syntax before executing the final phase-rotation script.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000951",
        "00000007-0000-4000-8000-000000000952",
        "00000007-0000-4000-8000-000000000953"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000097",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000097",
      inventoryCode: "A3.P-Q",
      kind: "computation",
      title: "A3 Practice Strategy",
      bodyMarkdown:
        "What this means:\nReal complex-number engineering never tests one idea in isolation.\n\nChapter 3 practice is a capstone synthesis space.\n\nStandard-form arithmetic, conjugate reflections, polar rotations, roots of unity, and induction proofs all collide here.\n\nPick the form for the job — standard form for arithmetic and conjugates, polar form for powers and roots, the Argand plane for geometry, and factor form for polynomials.\n\n$$z=a+bi\\ \\longleftrightarrow\\ z=r(\\cos\\theta+i\\sin\\theta).$$\n\nKeep terminal entries exact — capital `I`, `Re(z)`, `Im(z)`, `abs(z)`, `argument(z)`, and `Pi` for angles.\n\nThis is how an engineer runs a full phase-tracking analysis of a system before signing it off.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is a mixed grab-bag of exam-style questions covering all of Chapter 3, with no labels telling you which tool to use. The trick is to pick the right form first: use standard form $a+bi$ for adding, multiplying and conjugates; use polar form $r(\\cos\\theta+i\\sin\\theta)$ for powers and roots; use the Argand plane for geometry; and use factoring for polynomials. Spotting which form fits is most of the battle.\n\nWhy this matters:\nIt trains you to recognise a problem's type on sight, which is exactly the skill an exam (and real work) tests rather than any single technique.",
      bodyLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
      visualDirective:
        "Use the interactive console macro chart below to combine standard-form, polar, and root-of-unity operations into one verified phase-rotation script.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000961",
        "00000007-0000-4000-8000-000000000962",
        "00000007-0000-4000-8000-000000000963"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      inventoryCode: "A3.1-T",
      title: "Classify numbers by system",
      promptMarkdown:
        "Classify $-3$, $\\frac{2}{5}$, $\\sqrt{2}$, and $2+3i$ by the smallest usual number system containing each.",
      stepsMarkdown: [
        "$-3$ is an integer, so it is in $\\mathbb{Z}$.",
        "$\\frac{2}{5}$ is rational, so it is in $\\mathbb{Q}$.",
        "$\\sqrt2$ is real but not rational, so it is in $\\mathbb{R}$.",
        "$2+3i$ is complex and non-real, so it is in $\\mathbb{C}$."
      ],
      conclusionMarkdown:
        "The exam move is to identify the smallest useful system, then use the larger nesting only when needed.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000066",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      inventoryCode: "A3.1-D",
      title: "Explain the closure motivation",
      promptMarkdown: "Why does $x^2+1=0$ motivate the complex numbers?",
      stepsMarkdown: [
        "Rewrite the equation as $x^2=-1$.",
        "No real number has square $-1$.",
        "Introduce $i$ with $i^2=-1$.",
        "Then $x=i$ and $x=-i$ solve the equation in $\\mathbb{C}$."
      ],
      conclusionMarkdown:
        "Complex numbers are introduced so algebraic equations that fail over $\\mathbb{R}$ can be solved.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000067",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      inventoryCode: "A3.2-T",
      title: "Read real and imaginary parts",
      promptMarkdown:
        "For $z=-4+7i$, identify $\\operatorname{Re}(z)$ and $\\operatorname{Im}(z)$.",
      stepsMarkdown: [
        "Compare $z=-4+7i$ with $a+bi$.",
        "The real part is $a=-4$.",
        "The imaginary part is $b=7$."
      ],
      conclusionMarkdown: "$\\operatorname{Im}(z)=7$, not $7i$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000068",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000068",
      inventoryCode: "A3.2-D",
      title: "Simplify a power of $i$",
      promptMarkdown: "Simplify $i^{37}$.",
      stepsMarkdown: [
        "Powers of $i$ repeat modulo 4.",
        "Since $37=4\\cdot9+1$, $i^{37}=i^1$.",
        "Therefore $i^{37}=i$."
      ],
      conclusionMarkdown: "Reduce the exponent modulo 4 before simplifying.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000069",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000069",
      inventoryCode: "A3.2-C",
      title: "Rewrite in standard form",
      promptMarkdown: "Simplify $3i^2-2i^3+5$.",
      stepsMarkdown: [
        "Use $i^2=-1$ and $i^3=-i$.",
        "$3i^2-2i^3+5=3(-1)-2(-i)+5$.",
        "This becomes $2+2i$."
      ],
      conclusionMarkdown: "The final standard form is $2+2i$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000070",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000070",
      inventoryCode: "A3.3-T",
      title: "Multiply complex numbers",
      promptMarkdown: "Compute $(2+3i)(1-4i)$.",
      stepsMarkdown: [
        "Expand: $2-8i+3i-12i^2$.",
        "Use $i^2=-1$, so $-12i^2=12$.",
        "Combine real and imaginary parts to get $14-5i$."
      ],
      conclusionMarkdown: "The standard-form answer is $14-5i$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000071",
      inventoryCode: "A3.3-H",
      title: "Use distributivity",
      promptMarkdown: "Explain why $z(w+u)=zw+zu$ can be used for complex numbers.",
      stepsMarkdown: [
        "Write $z$, $w$, and $u$ in standard form.",
        "Complex multiplication is defined by real arithmetic plus $i^2=-1$.",
        "Real-number distributivity applies to the expanded components.",
        "Therefore the complex distributive law holds."
      ],
      conclusionMarkdown:
        "The extension to complex numbers preserves the algebraic laws used in polynomial work.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000072",
      inventoryCode: "A3.3-C",
      title: "Divide complex numbers",
      promptMarkdown: "Write $\\frac{3+2i}{1-i}$ in standard form.",
      stepsMarkdown: [
        "Multiply numerator and denominator by $1+i$.",
        "$\\frac{3+2i}{1-i}=\\frac{(3+2i)(1+i)}{(1-i)(1+i)}$.",
        "The numerator is $1+5i$ and the denominator is $2$.",
        "So the answer is $\\frac12+\\frac52 i$."
      ],
      conclusionMarkdown: "Use the conjugate to force a real denominator.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      inventoryCode: "A3.4-D",
      title: "Compute a conjugate product",
      promptMarkdown: "For $z=3-4i$, find $\\overline{z}$ and $z\\overline{z}$.",
      stepsMarkdown: [
        "$\\overline{z}=3+4i$.",
        "$z\\overline{z}=(3-4i)(3+4i)$.",
        "This equals $3^2+4^2=25$."
      ],
      conclusionMarkdown: "Conjugate products are real and non-negative.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000074",
      inventoryCode: "A3.4-H",
      title: "Solve using real and imaginary parts",
      promptMarkdown: "If $x+2i=3+yi$, find $x$ and $y$.",
      stepsMarkdown: [
        "Match real parts: $x=3$.",
        "Match imaginary parts: $2=y$.",
        "Therefore $x=3$ and $y=2$."
      ],
      conclusionMarkdown:
        "Matching components is the complex-number version of vector equality.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      inventoryCode: "A3.4-C",
      title: "Use conjugates in an equation",
      promptMarkdown: "Solve $z+\\overline{z}=6$ for the real part of $z$.",
      stepsMarkdown: [
        "Let $z=a+bi$.",
        "Then $z+\\overline{z}=(a+bi)+(a-bi)=2a$.",
        "Set $2a=6$.",
        "Thus $a=3$."
      ],
      conclusionMarkdown:
        "The equation determines $\\operatorname{Re}(z)=3$ but leaves the imaginary part free.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000076",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      inventoryCode: "A3.5-T",
      title: "Plot a complex number",
      promptMarkdown: "Describe where $-2+3i$ lies on the Argand diagram.",
      stepsMarkdown: [
        "The real part is $-2$, so move 2 units left.",
        "The imaginary part is $3$, so move 3 units up.",
        "The point is $(-2,3)$."
      ],
      conclusionMarkdown:
        "Argand coordinates are $(\\operatorname{Re}z,\\operatorname{Im}z)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000077",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      inventoryCode: "A3.5-D",
      title: "Recognise an axis",
      promptMarkdown: "Which axis contains $-5i$?",
      stepsMarkdown: [
        "$-5i=0-5i$.",
        "Its real part is 0.",
        "Therefore it lies on the imaginary axis."
      ],
      conclusionMarkdown: "Pure imaginary numbers lie on the imaginary axis.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000078",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      inventoryCode: "A3.5-C",
      title: "Interpret multiplication by $i$",
      promptMarkdown: "Find $i(2+i)$ and describe the Argand movement.",
      stepsMarkdown: [
        "Compute $i(2+i)=2i+i^2$.",
        "Use $i^2=-1$ to get $-1+2i$.",
        "The point $(2,1)$ rotates to $(-1,2)$."
      ],
      conclusionMarkdown:
        "Multiplication by $i$ is a $90^\\circ$ anticlockwise rotation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000079",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      inventoryCode: "A3.6-D",
      title: "Convert to polar form",
      promptMarkdown: "Write $1+i$ in polar form.",
      stepsMarkdown: [
        "The modulus is $r=\\sqrt{1^2+1^2}=\\sqrt2$.",
        "The argument is $\\theta=\\frac{\\pi}{4}$.",
        "Thus $1+i=\\sqrt2\\left(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4}\\right)$."
      ],
      conclusionMarkdown: "Check the quadrant before choosing the argument.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000080",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      inventoryCode: "A3.6-C",
      title: "Handle a quadrant choice",
      promptMarkdown: "Find a polar form for $-1+i$.",
      stepsMarkdown: [
        "The modulus is $\\sqrt2$.",
        "The point $(-1,1)$ is in quadrant II.",
        "The argument is $\\frac{3\\pi}{4}$.",
        "So $-1+i=\\sqrt2\\left(\\cos\\frac{3\\pi}{4}+i\\sin\\frac{3\\pi}{4}\\right)$."
      ],
      conclusionMarkdown:
        "The reference angle is $\\frac{\\pi}{4}$, but the quadrant changes the argument.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      inventoryCode: "A3.7-H",
      title: "Use De Moivre's theorem",
      promptMarkdown: "Compute $(\\cos\\theta+i\\sin\\theta)^3$.",
      stepsMarkdown: [
        "Use De Moivre with $r=1$ and $n=3$.",
        "$(\\cos\\theta+i\\sin\\theta)^3=\\cos3\\theta+i\\sin3\\theta$."
      ],
      conclusionMarkdown:
        "Powers multiply arguments; roots split arguments into several possibilities.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000082",
      inventoryCode: "A3.7-C",
      title: "Find cube roots of 1",
      promptMarkdown: "Find the cube roots of $1$.",
      stepsMarkdown: [
        "Write $1=\\cos0+i\\sin0$.",
        "The roots have arguments $\\frac{0+2\\pi k}{3}$ for $k=0,1,2$.",
        "The roots are $1$, $\\cos\\frac{2\\pi}{3}+i\\sin\\frac{2\\pi}{3}$, and $\\cos\\frac{4\\pi}{3}+i\\sin\\frac{4\\pi}{3}$."
      ],
      conclusionMarkdown: "Roots of unity are evenly spaced on the unit circle.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000083",
      inventoryCode: "A3.8-A",
      title: "Recover a double-angle identity",
      promptMarkdown:
        "Use $(\\cos\\theta+i\\sin\\theta)^2$ to identify $\\cos2\\theta$.",
      stepsMarkdown: [
        "By De Moivre, $(\\cos\\theta+i\\sin\\theta)^2=\\cos2\\theta+i\\sin2\\theta$.",
        "Expanding gives $\\cos^2\\theta-\\sin^2\\theta+2i\\sin\\theta\\cos\\theta$.",
        "Compare real parts."
      ],
      conclusionMarkdown: "$\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000084",
      inventoryCode: "A3.8-C",
      title: "Find a triple-angle sine identity",
      promptMarkdown:
        "Use De Moivre to state $\\sin3\\theta$ in terms of $\\sin\\theta$.",
      stepsMarkdown: [
        "Expand $(\\cos\\theta+i\\sin\\theta)^3$.",
        "Compare the imaginary part with $\\sin3\\theta$.",
        "The identity is $\\sin3\\theta=3\\sin\\theta\\cos^2\\theta-\\sin^3\\theta$.",
        "Using $\\cos^2\\theta=1-\\sin^2\\theta$ gives $\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta$."
      ],
      conclusionMarkdown:
        "Complex-number expansions can generate standard trigonometric identities systematically.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000085",
      inventoryCode: "A3.9-A",
      title: "Interpret a circular locus",
      promptMarkdown: "Describe the locus $|z-(1+i)|=2$.",
      stepsMarkdown: [
        "The expression $z-(1+i)$ measures distance from $1+i$.",
        "The modulus is fixed at 2.",
        "The locus is a circle centred at $(1,1)$ with radius 2."
      ],
      conclusionMarkdown: "Modulus-from-a-point equations are distance equations.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000086",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000086",
      inventoryCode: "A3.9-C",
      title: "Interpret a ray",
      promptMarkdown: "Describe $\\arg(z-1)=\\frac{\\pi}{4}$.",
      stepsMarkdown: [
        "Subtracting 1 shifts the reference point to $1+0i$.",
        "Argument $\\frac{\\pi}{4}$ means direction $45^\\circ$ above the positive real axis.",
        "The locus is a ray starting at $1$ with angle $\\frac{\\pi}{4}$, excluding the starting point if argument is undefined there."
      ],
      conclusionMarkdown:
        "Always identify the reference point before sketching an argument locus.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000087",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000087",
      inventoryCode: "A3.10-T",
      title: "Use the factor theorem",
      promptMarkdown: "Show that $z=i$ is a root of $z^2+1$ and state a factor.",
      stepsMarkdown: [
        "Evaluate $p(i)=i^2+1=-1+1=0$.",
        "Therefore $i$ is a root.",
        "By the factor theorem, $z-i$ is a factor."
      ],
      conclusionMarkdown: "A root gives a linear factor over $\\mathbb{C}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000088",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      inventoryCode: "A3.10-T",
      title: "Use a known root",
      promptMarkdown:
        "If $2$ is a root of $p(z)=z^3-3z^2+4$, what factor must divide $p(z)$?",
      stepsMarkdown: [
        "A root $\\alpha$ gives factor $z-\\alpha$.",
        "Here $\\alpha=2$.",
        "Therefore $z-2$ divides $p(z)$."
      ],
      conclusionMarkdown: "Known roots are usually used to begin factorisation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000089",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000089",
      inventoryCode: "A3.10-T",
      title: "Build a real quadratic from conjugate roots",
      promptMarkdown: "Find the real quadratic factor with roots $2+3i$ and $2-3i$.",
      stepsMarkdown: [
        "Multiply $(z-(2+3i))(z-(2-3i))$.",
        "This is $((z-2)-3i)((z-2)+3i)$.",
        "Use difference of squares: $(z-2)^2+9$.",
        "Expand to $z^2-4z+13$."
      ],
      conclusionMarkdown: "Conjugate pairs combine to real quadratic factors.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000090",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      inventoryCode: "A3.10-H",
      title: "Factor over $\\mathbb{C}$",
      promptMarkdown: "Factor $z^2+1$ over $\\mathbb{C}$.",
      stepsMarkdown: [
        "The roots are $i$ and $-i$.",
        "Use the factor theorem.",
        "$z^2+1=(z-i)(z+i)$."
      ],
      conclusionMarkdown:
        "Over $\\mathbb{C}$, quadratic irreducibility over $\\mathbb{R}$ no longer blocks factorisation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      inventoryCode: "A3.10-C",
      title: "Use a conjugate-root pair",
      promptMarkdown:
        "A real polynomial has root $1-2i$. Give the corresponding real quadratic factor.",
      stepsMarkdown: [
        "The conjugate root is $1+2i$.",
        "The factor is $(z-(1-2i))(z-(1+2i))$.",
        "This is $(z-1)^2+4$.",
        "Expanded, the factor is $z^2-2z+5$."
      ],
      conclusionMarkdown:
        "A non-real root of a real polynomial always brings its conjugate.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000092",
      inventoryCode: "A3.11-P",
      title: "Set up an induction proof",
      promptMarkdown:
        "State the induction structure for proving a formula for all positive integers $n$.",
      stepsMarkdown: [
        "Prove the base case, usually $n=1$.",
        "Assume the formula is true for $n=k$.",
        "Use that assumption to prove the formula for $n=k+1$.",
        "Conclude the formula holds for all positive integers."
      ],
      conclusionMarkdown:
        "The induction hypothesis must be used in the induction step.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000093",
      inventoryCode: "A3.11-C",
      title: "Prove a sum formula by induction",
      promptMarkdown:
        "Outline the induction step for $1+2+\\cdots+n=\\frac{n(n+1)}{2}$.",
      stepsMarkdown: [
        "Assume $1+2+\\cdots+k=\\frac{k(k+1)}{2}$.",
        "Then $1+2+\\cdots+k+(k+1)=\\frac{k(k+1)}{2}+(k+1)$.",
        "Factor to get $(k+1)\\left(\\frac{k}{2}+1\\right)$.",
        "This equals $\\frac{(k+1)(k+2)}{2}$."
      ],
      conclusionMarkdown: "That is the required formula with $n=k+1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000094",
      inventoryCode: "A3.12-H",
      title: "Expand a binomial",
      promptMarkdown: "Expand $(1+i)^3$ using the binomial theorem.",
      stepsMarkdown: [
        "$(1+i)^3=1+3i+3i^2+i^3$.",
        "Use $i^2=-1$ and $i^3=-i$.",
        "The result is $1+3i-3-i=-2+2i$."
      ],
      conclusionMarkdown:
        "The binomial theorem works with complex terms, then powers of $i$ simplify the result.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000095",
      inventoryCode: "A3.12-C",
      title: "Find a coefficient",
      promptMarkdown: "Find the coefficient of $x^2y^3$ in $(x+y)^5$.",
      stepsMarkdown: [
        "Here $n=5$ and the power of $y$ is $r=3$.",
        "The coefficient is $\\binom{5}{3}$.",
        "$\\binom{5}{3}=10$."
      ],
      conclusionMarkdown:
        "Match the power of the second term to the binomial index $r$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000096",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000096",
      inventoryCode: "A3.13-A",
      title: "Check a complex product with software",
      promptMarkdown: "Use a Maple-style workflow to check $(2+3i)(1-4i)$.",
      stepsMarkdown: [
        "Set up the product mathematically.",
        "Expand and simplify by hand to get $14-5i$.",
        "Use software to confirm the arithmetic, then interpret the result in standard form."
      ],
      conclusionMarkdown:
        "Software checks computation; it does not replace the choice of standard, polar, or geometric form.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000097",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000097",
      inventoryCode: "A3.P-Q",
      title: "Choose the right A3 form",
      promptMarkdown:
        "A problem asks for all fourth roots of a complex number. Which form should you use?",
      stepsMarkdown: [
        "Convert the number to polar form.",
        "Take the fourth root of the modulus.",
        "Divide the arguments $\\theta+2\\pi k$ by 4 for $k=0,1,2,3$.",
        "Write the four roots in polar or standard form as requested."
      ],
      conclusionMarkdown:
        "Root problems are polar-form problems unless the number is already a simple root of unity.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      inventoryCode: "A3.1-T",
      title: "Practice set: A3.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000641",
        "00000007-0000-4000-8000-000000000642",
        "00000007-0000-4000-8000-000000000643",
        "00000007-0000-4000-8000-000000000644",
        "00000007-0000-4000-8000-000000000645"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000066",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      inventoryCode: "A3.1-D",
      title: "Practice set: A3.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000651",
        "00000007-0000-4000-8000-000000000652",
        "00000007-0000-4000-8000-000000000653",
        "00000007-0000-4000-8000-000000000654",
        "00000007-0000-4000-8000-000000000655"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000067",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      inventoryCode: "A3.2-T",
      title: "Practice set: A3.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000661",
        "00000007-0000-4000-8000-000000000662",
        "00000007-0000-4000-8000-000000000663",
        "00000007-0000-4000-8000-000000000664",
        "00000007-0000-4000-8000-000000000665"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000068",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000068",
      inventoryCode: "A3.2-D",
      title: "Practice set: A3.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000671",
        "00000007-0000-4000-8000-000000000672",
        "00000007-0000-4000-8000-000000000673",
        "00000007-0000-4000-8000-000000000674",
        "00000007-0000-4000-8000-000000000675"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000069",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000069",
      inventoryCode: "A3.2-C",
      title: "Practice set: A3.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000681",
        "00000007-0000-4000-8000-000000000682",
        "00000007-0000-4000-8000-000000000683",
        "00000007-0000-4000-8000-000000000684",
        "00000007-0000-4000-8000-000000000685"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000070",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000070",
      inventoryCode: "A3.3-T",
      title: "Practice set: A3.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000691",
        "00000007-0000-4000-8000-000000000692",
        "00000007-0000-4000-8000-000000000693",
        "00000007-0000-4000-8000-000000000694",
        "00000007-0000-4000-8000-000000000695"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000071",
      inventoryCode: "A3.3-H",
      title: "Practice set: A3.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000701",
        "00000007-0000-4000-8000-000000000702"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000072",
      inventoryCode: "A3.3-C",
      title: "Practice set: A3.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000711",
        "00000007-0000-4000-8000-000000000712",
        "00000007-0000-4000-8000-000000000713",
        "00000007-0000-4000-8000-000000000714",
        "00000007-0000-4000-8000-000000000715"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      inventoryCode: "A3.4-D",
      title: "Practice set: A3.4-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000721",
        "00000007-0000-4000-8000-000000000722",
        "00000007-0000-4000-8000-000000000723",
        "00000007-0000-4000-8000-000000000724",
        "00000007-0000-4000-8000-000000000725"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000074",
      inventoryCode: "A3.4-H",
      title: "Practice set: A3.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000731",
        "00000007-0000-4000-8000-000000000732",
        "00000007-0000-4000-8000-000000000733",
        "00000007-0000-4000-8000-000000000734",
        "00000007-0000-4000-8000-000000000735"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      inventoryCode: "A3.4-C",
      title: "Practice set: A3.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000741",
        "00000007-0000-4000-8000-000000000742",
        "00000007-0000-4000-8000-000000000743",
        "00000007-0000-4000-8000-000000000744",
        "00000007-0000-4000-8000-000000000745"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000076",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      inventoryCode: "A3.5-T",
      title: "Practice set: A3.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000751",
        "00000007-0000-4000-8000-000000000752",
        "00000007-0000-4000-8000-000000000753",
        "00000007-0000-4000-8000-000000000754",
        "00000007-0000-4000-8000-000000000755"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000077",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      inventoryCode: "A3.5-D",
      title: "Practice set: A3.5-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000761",
        "00000007-0000-4000-8000-000000000762",
        "00000007-0000-4000-8000-000000000763",
        "00000007-0000-4000-8000-000000000764",
        "00000007-0000-4000-8000-000000000765"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000078",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      inventoryCode: "A3.5-C",
      title: "Practice set: A3.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000771",
        "00000007-0000-4000-8000-000000000772",
        "00000007-0000-4000-8000-000000000773",
        "00000007-0000-4000-8000-000000000774",
        "00000007-0000-4000-8000-000000000775"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000079",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      inventoryCode: "A3.6-D",
      title: "Practice set: A3.6-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000781",
        "00000007-0000-4000-8000-000000000782",
        "00000007-0000-4000-8000-000000000783",
        "00000007-0000-4000-8000-000000000784",
        "00000007-0000-4000-8000-000000000785"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000080",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      inventoryCode: "A3.6-C",
      title: "Practice set: A3.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000791",
        "00000007-0000-4000-8000-000000000792",
        "00000007-0000-4000-8000-000000000793",
        "00000007-0000-4000-8000-000000000794",
        "00000007-0000-4000-8000-000000000795"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      inventoryCode: "A3.7-H",
      title: "Practice set: A3.7-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000801",
        "00000007-0000-4000-8000-000000000802",
        "00000007-0000-4000-8000-000000000803",
        "00000007-0000-4000-8000-000000000804",
        "00000007-0000-4000-8000-000000000805"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000082",
      inventoryCode: "A3.7-C",
      title: "Practice set: A3.7-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000811",
        "00000007-0000-4000-8000-000000000812",
        "00000007-0000-4000-8000-000000000813",
        "00000007-0000-4000-8000-000000000814",
        "00000007-0000-4000-8000-000000000815"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000083",
      inventoryCode: "A3.8-A",
      title: "Practice set: A3.8-A",
      questionIds: [
        "00000007-0000-4000-8000-000000000821",
        "00000007-0000-4000-8000-000000000822",
        "00000007-0000-4000-8000-000000000823"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000084",
      inventoryCode: "A3.8-C",
      title: "Practice set: A3.8-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000831",
        "00000007-0000-4000-8000-000000000832",
        "00000007-0000-4000-8000-000000000833",
        "00000007-0000-4000-8000-000000000834",
        "00000007-0000-4000-8000-000000000835"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000085",
      inventoryCode: "A3.9-A",
      title: "Practice set: A3.9-A",
      questionIds: [
        "00000007-0000-4000-8000-000000000841",
        "00000007-0000-4000-8000-000000000842",
        "00000007-0000-4000-8000-000000000843",
        "00000007-0000-4000-8000-000000000844",
        "00000007-0000-4000-8000-000000000845"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000086",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000086",
      inventoryCode: "A3.9-C",
      title: "Practice set: A3.9-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000851",
        "00000007-0000-4000-8000-000000000852",
        "00000007-0000-4000-8000-000000000853",
        "00000007-0000-4000-8000-000000000854",
        "00000007-0000-4000-8000-000000000855"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000087",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000087",
      inventoryCode: "A3.10-T",
      title: "Practice set: A3.10-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000861",
        "00000007-0000-4000-8000-000000000862",
        "00000007-0000-4000-8000-000000000863",
        "00000007-0000-4000-8000-000000000864",
        "00000007-0000-4000-8000-000000000865"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000088",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      inventoryCode: "A3.10-T",
      title: "Practice set: A3.10-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000871",
        "00000007-0000-4000-8000-000000000872",
        "00000007-0000-4000-8000-000000000873",
        "00000007-0000-4000-8000-000000000874",
        "00000007-0000-4000-8000-000000000875"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000089",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000089",
      inventoryCode: "A3.10-T",
      title: "Practice set: A3.10-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000881",
        "00000007-0000-4000-8000-000000000882",
        "00000007-0000-4000-8000-000000000883"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000090",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      inventoryCode: "A3.10-H",
      title: "Practice set: A3.10-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000891",
        "00000007-0000-4000-8000-000000000892",
        "00000007-0000-4000-8000-000000000893",
        "00000007-0000-4000-8000-000000000894",
        "00000007-0000-4000-8000-000000000895"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      inventoryCode: "A3.10-C",
      title: "Practice set: A3.10-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000901",
        "00000007-0000-4000-8000-000000000902",
        "00000007-0000-4000-8000-000000000903",
        "00000007-0000-4000-8000-000000000904",
        "00000007-0000-4000-8000-000000000905"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000092",
      inventoryCode: "A3.11-P",
      title: "Practice set: A3.11-P",
      questionIds: [
        "00000007-0000-4000-8000-000000000911",
        "00000007-0000-4000-8000-000000000912"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000093",
      inventoryCode: "A3.11-C",
      title: "Practice set: A3.11-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000921",
        "00000007-0000-4000-8000-000000000922"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000094",
      inventoryCode: "A3.12-H",
      title: "Practice set: A3.12-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000931",
        "00000007-0000-4000-8000-000000000932"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000095",
      inventoryCode: "A3.12-C",
      title: "Practice set: A3.12-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000941",
        "00000007-0000-4000-8000-000000000942"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000096",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000096",
      inventoryCode: "A3.13-A",
      title: "Practice set: A3.13-A",
      questionIds: [
        "00000007-0000-4000-8000-000000000951",
        "00000007-0000-4000-8000-000000000952",
        "00000007-0000-4000-8000-000000000953"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000097",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000097",
      inventoryCode: "A3.P-Q",
      title: "Practice set: A3.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000000961",
        "00000007-0000-4000-8000-000000000962",
        "00000007-0000-4000-8000-000000000963"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000000641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.1-T: Type the smallest usual number system that must contain $2+3i$.",
      promptLatex:
        "\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbb{C}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.1 Number systems: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "$2+3i$ has non-zero imaginary part, so it is a complex non-real number.",
      solutionLatex: "\\mathbb{C}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.1-T: How many complex roots does $x^2+1=0$ have? Enter the count.",
      promptLatex: "x^2+1=0",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.1 Number systems: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The roots are $i$ and $-i$, so there are 2 complex roots.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A3.1-T: Choose the correct reason for introducing complex numbers.",
      promptLatex: "i^2=-1",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000643-a",
          label: "A",
          bodyMarkdown:
            "Complex numbers extend the real numbers so equations such as $x^2+1=0$ have solutions."
        },
        {
          id: "00000007-0000-4000-8000-000000000643-b",
          label: "B",
          bodyMarkdown: "Complex numbers remove real numbers from the number system."
        },
        {
          id: "00000007-0000-4000-8000-000000000643-c",
          label: "C",
          bodyMarkdown:
            "Complex numbers are used only for plotting and not for algebra."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000643-a"]
      },
      hints: [
        "Choose the representation that fits A3.1 Number systems: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The imaginary unit gives solutions to equations that have no real solution.",
      solutionLatex: "i^2=-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000644",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.1-T: Type the two complex solutions of $x^2=-1$, separated by a comma.",
      promptLatex: "x^2=-1",
      validation: {
        kind: "latex",
        acceptedLatex: ["i,-i", "-i,i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.1 Number systems: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "By definition $i^2=-1$, and $(-i)^2=-1$ as well.",
      solutionLatex: "i,-i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000645",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.1-T: Type a real number $a$ as a complex number in $a+bi$ form.",
      promptLatex: "a\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["a+0i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.1 Number systems: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Every real number is complex with imaginary coefficient 0.",
      solutionLatex: "a+0i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.1-D: Type the smallest usual number system that must contain $2+3i$.",
      promptLatex:
        "\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbb{C}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.1 Number systems: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "$2+3i$ has non-zero imaginary part, so it is a complex non-real number.",
      solutionLatex: "\\mathbb{C}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.1-D: How many complex roots does $x^2+1=0$ have? Enter the count.",
      promptLatex: "x^2+1=0",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.1 Number systems: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The roots are $i$ and $-i$, so there are 2 complex roots.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A3.1-D: Choose the correct reason for introducing complex numbers.",
      promptLatex: "i^2=-1",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000653-a",
          label: "A",
          bodyMarkdown:
            "Complex numbers extend the real numbers so equations such as $x^2+1=0$ have solutions."
        },
        {
          id: "00000007-0000-4000-8000-000000000653-b",
          label: "B",
          bodyMarkdown: "Complex numbers remove real numbers from the number system."
        },
        {
          id: "00000007-0000-4000-8000-000000000653-c",
          label: "C",
          bodyMarkdown:
            "Complex numbers are used only for plotting and not for algebra."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000653-a"]
      },
      hints: [
        "Choose the representation that fits A3.1 Number systems: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The imaginary unit gives solutions to equations that have no real solution.",
      solutionLatex: "i^2=-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000654",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.1-D: Type the two complex solutions of $x^2=-1$, separated by a comma.",
      promptLatex: "x^2=-1",
      validation: {
        kind: "latex",
        acceptedLatex: ["i,-i", "-i,i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.1 Number systems: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "By definition $i^2=-1$, and $(-i)^2=-1$ as well.",
      solutionLatex: "i,-i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000655",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.1-D: Type a real number $a$ as a complex number in $a+bi$ form.",
      promptLatex: "a\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["a+0i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.1 Number systems: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Every real number is complex with imaginary coefficient 0.",
      solutionLatex: "a+0i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.2-T: Simplify $3i^2-2i^3+5$ in standard form.",
      promptLatex: "3i^2-2i^3+5",
      validation: {
        kind: "latex",
        acceptedLatex: ["2+2i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.2 Introduction to complex numbers: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Use $i^2=-1$ and $i^3=-i$: $3(-1)-2(-i)+5=2+2i$.",
      solutionLatex: "2+2i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.2-T: Enter $\\operatorname{Im}(-4+7i)$.",
      promptLatex: "\\operatorname{Im}(-4+7i)",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.2 Introduction to complex numbers: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The imaginary part is the coefficient of $i$, so it is 7.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.2-T: Choose the correct definition of imaginary part.",
      promptLatex: "z=a+bi",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000663-a",
          label: "A",
          bodyMarkdown: "The imaginary part of $a+bi$ is $b$."
        },
        {
          id: "00000007-0000-4000-8000-000000000663-b",
          label: "B",
          bodyMarkdown: "The imaginary part of $a+bi$ is $bi$."
        },
        {
          id: "00000007-0000-4000-8000-000000000663-c",
          label: "C",
          bodyMarkdown: "The imaginary part of $a+bi$ is $a$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000663-a"]
      },
      hints: [
        "Choose the representation that fits A3.2 Introduction to complex numbers: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The imaginary part is a real coefficient, not the whole imaginary term.",
      solutionLatex: "\\operatorname{Im}(a+bi)=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000664",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.2-T: Reduce the exponent of $i^{37}$ modulo 4. Enter the remainder.",
      promptLatex: "i^{37}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.2 Introduction to complex numbers: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Since $37=4\\cdot9+1$, $i^{37}=i^1=i$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000665",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.2-T: Simplify $i^{27}$.",
      promptLatex: "i^{27}",
      validation: {
        kind: "latex",
        acceptedLatex: ["-i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.2 Introduction to complex numbers: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Since $27\\equiv3\\pmod4$, $i^{27}=i^3=-i$.",
      solutionLatex: "-i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000671",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000068",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.2-D: Simplify $3i^2-2i^3+5$ in standard form.",
      promptLatex: "3i^2-2i^3+5",
      validation: {
        kind: "latex",
        acceptedLatex: ["2+2i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.2 Introduction to complex numbers: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Use $i^2=-1$ and $i^3=-i$: $3(-1)-2(-i)+5=2+2i$.",
      solutionLatex: "2+2i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000672",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000068",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.2-D: Enter $\\operatorname{Im}(-4+7i)$.",
      promptLatex: "\\operatorname{Im}(-4+7i)",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.2 Introduction to complex numbers: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The imaginary part is the coefficient of $i$, so it is 7.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000673",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000068",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.2-D: Choose the correct definition of imaginary part.",
      promptLatex: "z=a+bi",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000673-a",
          label: "A",
          bodyMarkdown: "The imaginary part of $a+bi$ is $b$."
        },
        {
          id: "00000007-0000-4000-8000-000000000673-b",
          label: "B",
          bodyMarkdown: "The imaginary part of $a+bi$ is $bi$."
        },
        {
          id: "00000007-0000-4000-8000-000000000673-c",
          label: "C",
          bodyMarkdown: "The imaginary part of $a+bi$ is $a$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000673-a"]
      },
      hints: [
        "Choose the representation that fits A3.2 Introduction to complex numbers: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The imaginary part is a real coefficient, not the whole imaginary term.",
      solutionLatex: "\\operatorname{Im}(a+bi)=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000674",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000068",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.2-D: Reduce the exponent of $i^{37}$ modulo 4. Enter the remainder.",
      promptLatex: "i^{37}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.2 Introduction to complex numbers: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Since $37=4\\cdot9+1$, $i^{37}=i^1=i$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000675",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000068",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.2-D: Simplify $i^{27}$.",
      promptLatex: "i^{27}",
      validation: {
        kind: "latex",
        acceptedLatex: ["-i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.2 Introduction to complex numbers: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Since $27\\equiv3\\pmod4$, $i^{27}=i^3=-i$.",
      solutionLatex: "-i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000681",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000069",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.2-C: Simplify $3i^2-2i^3+5$ in standard form.",
      promptLatex: "3i^2-2i^3+5",
      validation: {
        kind: "latex",
        acceptedLatex: ["2+2i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.2 Introduction to complex numbers: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Use $i^2=-1$ and $i^3=-i$: $3(-1)-2(-i)+5=2+2i$.",
      solutionLatex: "2+2i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "computation",
        "A3.2-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000682",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000069",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.2-C: Enter $\\operatorname{Im}(-4+7i)$.",
      promptLatex: "\\operatorname{Im}(-4+7i)",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.2 Introduction to complex numbers: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The imaginary part is the coefficient of $i$, so it is 7.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "computation",
        "A3.2-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000683",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000069",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.2-C: Choose the correct definition of imaginary part.",
      promptLatex: "z=a+bi",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000683-a",
          label: "A",
          bodyMarkdown: "The imaginary part of $a+bi$ is $b$."
        },
        {
          id: "00000007-0000-4000-8000-000000000683-b",
          label: "B",
          bodyMarkdown: "The imaginary part of $a+bi$ is $bi$."
        },
        {
          id: "00000007-0000-4000-8000-000000000683-c",
          label: "C",
          bodyMarkdown: "The imaginary part of $a+bi$ is $a$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000683-a"]
      },
      hints: [
        "Choose the representation that fits A3.2 Introduction to complex numbers: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The imaginary part is a real coefficient, not the whole imaginary term.",
      solutionLatex: "\\operatorname{Im}(a+bi)=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "computation",
        "A3.2-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000684",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000069",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.2-C: Reduce the exponent of $i^{37}$ modulo 4. Enter the remainder.",
      promptLatex: "i^{37}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.2 Introduction to complex numbers: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Since $37=4\\cdot9+1$, $i^{37}=i^1=i$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "computation",
        "A3.2-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000685",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000069",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.2-C: Simplify $i^{27}$.",
      promptLatex: "i^{27}",
      validation: {
        kind: "latex",
        acceptedLatex: ["-i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.2 Introduction to complex numbers: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Since $27\\equiv3\\pmod4$, $i^{27}=i^3=-i$.",
      solutionLatex: "-i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "computation",
        "A3.2-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000691",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000070",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.3-T: Compute $(2+3i)(1-4i)$ in standard form.",
      promptLatex: "(2+3i)(1-4i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["14-5i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.3 Arithmetic rules: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Expand and use $i^2=-1$: $2-8i+3i-12i^2=14-5i$.",
      solutionLatex: "14-5i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "definition",
        "A3.3-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000692",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000070",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.3-T: Write $\\frac{3+2i}{1-i}$ in standard form.",
      promptLatex: "\\frac{3+2i}{1-i}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{1}{2}+\\frac{5}{2}i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.3 Arithmetic rules: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Multiply by $1+i$ over $1+i$ to get $\\frac{1+5i}{2}=\\frac12+\\frac52 i$.",
      solutionLatex: "\\frac{1}{2}+\\frac{5}{2}i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "definition",
        "A3.3-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000693",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000070",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.3-T: Choose the correct complex-division move.",
      promptLatex: "\\overline{a+bi}=a-bi",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000693-a",
          label: "A",
          bodyMarkdown:
            "To divide by $a+bi$, multiply numerator and denominator by $a-bi$."
        },
        {
          id: "00000007-0000-4000-8000-000000000693-b",
          label: "B",
          bodyMarkdown:
            "To divide by $a+bi$, multiply numerator and denominator by $a+bi$."
        },
        {
          id: "00000007-0000-4000-8000-000000000693-c",
          label: "C",
          bodyMarkdown:
            "To divide complex numbers, divide real parts and imaginary parts separately."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000693-a"]
      },
      hints: [
        "Choose the representation that fits A3.3 Arithmetic rules: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The conjugate makes the denominator real.",
      solutionLatex: "\\frac{1}{a+bi}=\\frac{a-bi}{a^2+b^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "definition",
        "A3.3-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000694",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000070",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.3-T: Fill the multiplication formula for complex numbers.",
      promptLatex: "(a+bi)(c+di)=(ac-bd)+(ad+bc)i",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000007031",
            promptMarkdown: "Real part of $(a+bi)(c+di)$.",
            acceptedLatex: ["ac-bd"],
            hintMarkdown: "Use $i^2=-1$ for the real part."
          },
          {
            id: "00000012-0000-4000-8000-000000007032",
            promptMarkdown: "Imaginary coefficient of $(a+bi)(c+di)$.",
            acceptedLatex: ["ad+bc"],
            hintMarkdown: "Collect the coefficient of $i$."
          }
        ]
      },
      hints: [
        "Choose the representation that fits A3.3 Arithmetic rules: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Expand, replace $i^2$ by $-1$, then collect real and imaginary terms.",
      solutionLatex: "(a+bi)(c+di)=(ac-bd)+(ad+bc)i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "definition",
        "A3.3-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000695",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000070",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.3-T: Compute $(1+5i)+(3-3i)$.",
      promptLatex: "(1+5i)+(3-3i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["4+2i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.3 Arithmetic rules: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Add real parts and imaginary coefficients separately.",
      solutionLatex: "4+2i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "definition",
        "A3.3-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000701",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000071",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown: "A3.3-H: Compute $(2+3i)(1-4i)$ in standard form.",
      promptLatex: "(2+3i)(1-4i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["14-5i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.3 Arithmetic rules: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Expand and use $i^2=-1$: $2-8i+3i-12i^2=14-5i$.",
      solutionLatex: "14-5i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ],
      tags: ["A3", "A3.3", "theorem", "A3.3-H", "exam-style", "authored-a3-practice"],
      isExtension: true,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000702",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000071",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown: "A3.3-H: Write $\\frac{3+2i}{1-i}$ in standard form.",
      promptLatex: "\\frac{3+2i}{1-i}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{1}{2}+\\frac{5}{2}i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.3 Arithmetic rules: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Multiply by $1+i$ over $1+i$ to get $\\frac{1+5i}{2}=\\frac12+\\frac52 i$.",
      solutionLatex: "\\frac{1}{2}+\\frac{5}{2}i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ],
      tags: ["A3", "A3.3", "theorem", "A3.3-H", "exam-style", "authored-a3-practice"],
      isExtension: true,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000711",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000072",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.3-C: Compute $(2+3i)(1-4i)$ in standard form.",
      promptLatex: "(2+3i)(1-4i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["14-5i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.3 Arithmetic rules: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Expand and use $i^2=-1$: $2-8i+3i-12i^2=14-5i$.",
      solutionLatex: "14-5i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "computation",
        "A3.3-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000712",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000072",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.3-C: Write $\\frac{3+2i}{1-i}$ in standard form.",
      promptLatex: "\\frac{3+2i}{1-i}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{1}{2}+\\frac{5}{2}i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.3 Arithmetic rules: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Multiply by $1+i$ over $1+i$ to get $\\frac{1+5i}{2}=\\frac12+\\frac52 i$.",
      solutionLatex: "\\frac{1}{2}+\\frac{5}{2}i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "computation",
        "A3.3-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000713",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000072",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.3-C: Choose the correct complex-division move.",
      promptLatex: "\\overline{a+bi}=a-bi",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000713-a",
          label: "A",
          bodyMarkdown:
            "To divide by $a+bi$, multiply numerator and denominator by $a-bi$."
        },
        {
          id: "00000007-0000-4000-8000-000000000713-b",
          label: "B",
          bodyMarkdown:
            "To divide by $a+bi$, multiply numerator and denominator by $a+bi$."
        },
        {
          id: "00000007-0000-4000-8000-000000000713-c",
          label: "C",
          bodyMarkdown:
            "To divide complex numbers, divide real parts and imaginary parts separately."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000713-a"]
      },
      hints: [
        "Choose the representation that fits A3.3 Arithmetic rules: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The conjugate makes the denominator real.",
      solutionLatex: "\\frac{1}{a+bi}=\\frac{a-bi}{a^2+b^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "computation",
        "A3.3-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000714",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000072",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.3-C: Fill the multiplication formula for complex numbers.",
      promptLatex: "(a+bi)(c+di)=(ac-bd)+(ad+bc)i",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000007231",
            promptMarkdown: "Real part of $(a+bi)(c+di)$.",
            acceptedLatex: ["ac-bd"],
            hintMarkdown: "Use $i^2=-1$ for the real part."
          },
          {
            id: "00000012-0000-4000-8000-000000007232",
            promptMarkdown: "Imaginary coefficient of $(a+bi)(c+di)$.",
            acceptedLatex: ["ad+bc"],
            hintMarkdown: "Collect the coefficient of $i$."
          }
        ]
      },
      hints: [
        "Choose the representation that fits A3.3 Arithmetic rules: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Expand, replace $i^2$ by $-1$, then collect real and imaginary terms.",
      solutionLatex: "(a+bi)(c+di)=(ac-bd)+(ad+bc)i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "computation",
        "A3.3-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000715",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000072",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.3-C: Compute $(1+5i)+(3-3i)$.",
      promptLatex: "(1+5i)+(3-3i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["4+2i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.3 Arithmetic rules: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Add real parts and imaginary coefficients separately.",
      solutionLatex: "4+2i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "computation",
        "A3.3-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000721",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.4-D: Find $\\overline{3-4i}$.",
      promptLatex: "\\overline{3-4i}",
      validation: {
        kind: "latex",
        acceptedLatex: ["3+4i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.4 Real parts, imaginary parts, conjugates: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Conjugation changes the sign of the imaginary part.",
      solutionLatex: "3+4i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "definition",
        "A3.4-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000722",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.4-D: Compute $(3-4i)(3+4i)$.",
      promptLatex: "(3-4i)(3+4i)",
      validation: {
        kind: "numeric",
        expected: 25,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.4 Real parts, imaginary parts, conjugates: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "This is $3^2+4^2=25$.",
      solutionLatex: "25",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "definition",
        "A3.4-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000723",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.4-D: Choose the correct complex equality test.",
      promptLatex: "a+bi=c+di",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000723-a",
          label: "A",
          bodyMarkdown:
            "Two complex numbers are equal exactly when their real parts and imaginary parts match."
        },
        {
          id: "00000007-0000-4000-8000-000000000723-b",
          label: "B",
          bodyMarkdown: "Two complex numbers are equal when their moduli match."
        },
        {
          id: "00000007-0000-4000-8000-000000000723-c",
          label: "C",
          bodyMarkdown:
            "Two complex numbers are equal when their imaginary parts match only."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000723-a"]
      },
      hints: [
        "Choose the representation that fits A3.4 Real parts, imaginary parts, conjugates: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Equality in standard form is component equality.",
      solutionLatex: "a=c\\text{ and }b=d",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "definition",
        "A3.4-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000724",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.4-D: Fill the real-part identity for $z=a+bi$.",
      promptLatex: "z+\\overline{z}=2\\operatorname{Re}(z)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000007341",
            promptMarkdown: "Conjugate of $a+bi$.",
            acceptedLatex: ["a-bi"],
            hintMarkdown: "Conjugation changes the sign on $bi$."
          },
          {
            id: "00000012-0000-4000-8000-000000007342",
            promptMarkdown: "Value of $z+\\overline{z}$.",
            acceptedLatex: ["2a"],
            hintMarkdown: "Add $a+bi$ and $a-bi$."
          }
        ]
      },
      hints: [
        "Choose the representation that fits A3.4 Real parts, imaginary parts, conjugates: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The imaginary parts cancel, leaving twice the real part.",
      solutionLatex: "z+\\overline{z}=2a=2\\operatorname{Re}(z)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "definition",
        "A3.4-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000725",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.4-D: If $z+\\overline{z}=6$, enter $\\operatorname{Re}(z)$.",
      promptLatex: "z+\\overline{z}=6",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.4 Real parts, imaginary parts, conjugates: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Since $z+\\overline{z}=2\\operatorname{Re}(z)$, the real part is 3.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "definition",
        "A3.4-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000731",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000074",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.4-H: Find $\\overline{3-4i}$.",
      promptLatex: "\\overline{3-4i}",
      validation: {
        kind: "latex",
        acceptedLatex: ["3+4i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.4 Real parts, imaginary parts, conjugates: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Conjugation changes the sign of the imaginary part.",
      solutionLatex: "3+4i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      tags: ["A3", "A3.4", "theorem", "A3.4-H", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000732",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000074",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.4-H: Compute $(3-4i)(3+4i)$.",
      promptLatex: "(3-4i)(3+4i)",
      validation: {
        kind: "numeric",
        expected: 25,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.4 Real parts, imaginary parts, conjugates: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "This is $3^2+4^2=25$.",
      solutionLatex: "25",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      tags: ["A3", "A3.4", "theorem", "A3.4-H", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000733",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000074",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.4-H: Choose the correct complex equality test.",
      promptLatex: "a+bi=c+di",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000733-a",
          label: "A",
          bodyMarkdown:
            "Two complex numbers are equal exactly when their real parts and imaginary parts match."
        },
        {
          id: "00000007-0000-4000-8000-000000000733-b",
          label: "B",
          bodyMarkdown: "Two complex numbers are equal when their moduli match."
        },
        {
          id: "00000007-0000-4000-8000-000000000733-c",
          label: "C",
          bodyMarkdown:
            "Two complex numbers are equal when their imaginary parts match only."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000733-a"]
      },
      hints: [
        "Choose the representation that fits A3.4 Real parts, imaginary parts, conjugates: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Equality in standard form is component equality.",
      solutionLatex: "a=c\\text{ and }b=d",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      tags: ["A3", "A3.4", "theorem", "A3.4-H", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000734",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000074",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.4-H: Fill the real-part identity for $z=a+bi$.",
      promptLatex: "z+\\overline{z}=2\\operatorname{Re}(z)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000007441",
            promptMarkdown: "Conjugate of $a+bi$.",
            acceptedLatex: ["a-bi"],
            hintMarkdown: "Conjugation changes the sign on $bi$."
          },
          {
            id: "00000012-0000-4000-8000-000000007442",
            promptMarkdown: "Value of $z+\\overline{z}$.",
            acceptedLatex: ["2a"],
            hintMarkdown: "Add $a+bi$ and $a-bi$."
          }
        ]
      },
      hints: [
        "Choose the representation that fits A3.4 Real parts, imaginary parts, conjugates: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The imaginary parts cancel, leaving twice the real part.",
      solutionLatex: "z+\\overline{z}=2a=2\\operatorname{Re}(z)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      tags: ["A3", "A3.4", "theorem", "A3.4-H", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000735",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000074",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.4-H: If $z+\\overline{z}=6$, enter $\\operatorname{Re}(z)$.",
      promptLatex: "z+\\overline{z}=6",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.4 Real parts, imaginary parts, conjugates: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Since $z+\\overline{z}=2\\operatorname{Re}(z)$, the real part is 3.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      tags: ["A3", "A3.4", "theorem", "A3.4-H", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000741",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.4-C: Find $\\overline{3-4i}$.",
      promptLatex: "\\overline{3-4i}",
      validation: {
        kind: "latex",
        acceptedLatex: ["3+4i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.4 Real parts, imaginary parts, conjugates: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Conjugation changes the sign of the imaginary part.",
      solutionLatex: "3+4i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "computation",
        "A3.4-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000742",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.4-C: Compute $(3-4i)(3+4i)$.",
      promptLatex: "(3-4i)(3+4i)",
      validation: {
        kind: "numeric",
        expected: 25,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.4 Real parts, imaginary parts, conjugates: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "This is $3^2+4^2=25$.",
      solutionLatex: "25",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "computation",
        "A3.4-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000743",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.4-C: Choose the correct complex equality test.",
      promptLatex: "a+bi=c+di",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000743-a",
          label: "A",
          bodyMarkdown:
            "Two complex numbers are equal exactly when their real parts and imaginary parts match."
        },
        {
          id: "00000007-0000-4000-8000-000000000743-b",
          label: "B",
          bodyMarkdown: "Two complex numbers are equal when their moduli match."
        },
        {
          id: "00000007-0000-4000-8000-000000000743-c",
          label: "C",
          bodyMarkdown:
            "Two complex numbers are equal when their imaginary parts match only."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000743-a"]
      },
      hints: [
        "Choose the representation that fits A3.4 Real parts, imaginary parts, conjugates: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Equality in standard form is component equality.",
      solutionLatex: "a=c\\text{ and }b=d",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "computation",
        "A3.4-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000744",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.4-C: Fill the real-part identity for $z=a+bi$.",
      promptLatex: "z+\\overline{z}=2\\operatorname{Re}(z)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000007541",
            promptMarkdown: "Conjugate of $a+bi$.",
            acceptedLatex: ["a-bi"],
            hintMarkdown: "Conjugation changes the sign on $bi$."
          },
          {
            id: "00000012-0000-4000-8000-000000007542",
            promptMarkdown: "Value of $z+\\overline{z}$.",
            acceptedLatex: ["2a"],
            hintMarkdown: "Add $a+bi$ and $a-bi$."
          }
        ]
      },
      hints: [
        "Choose the representation that fits A3.4 Real parts, imaginary parts, conjugates: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The imaginary parts cancel, leaving twice the real part.",
      solutionLatex: "z+\\overline{z}=2a=2\\operatorname{Re}(z)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "computation",
        "A3.4-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000745",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.4-C: If $z+\\overline{z}=6$, enter $\\operatorname{Re}(z)$.",
      promptLatex: "z+\\overline{z}=6",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.4 Real parts, imaginary parts, conjugates: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Since $z+\\overline{z}=2\\operatorname{Re}(z)$, the real part is 3.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "computation",
        "A3.4-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000751",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-T: Type the Argand point for $-2+3i$ as an ordered pair.",
      promptLatex: "-2+3i",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-2,3)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.5 Argand diagram: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The Argand point is $(\\operatorname{Re}z,\\operatorname{Im}z)=(-2,3)$.",
      solutionLatex: "(-2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000000752",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-T: Compute $i(2+i)$.",
      promptLatex: "i(2+i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["-1+2i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.5 Argand diagram: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "$i(2+i)=2i+i^2=-1+2i$, a $90^\\circ$ rotation of $(2,1)$.",
      solutionLatex: "-1+2i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000753",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.5-T: Choose the Argand-diagram meaning of conjugation.",
      promptLatex: "\\overline{a+bi}=a-bi",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000753-a",
          label: "A",
          bodyMarkdown:
            "Conjugation reflects a point in the real axis on the Argand diagram."
        },
        {
          id: "00000007-0000-4000-8000-000000000753-b",
          label: "B",
          bodyMarkdown: "Conjugation reflects a point in the imaginary axis."
        },
        {
          id: "00000007-0000-4000-8000-000000000753-c",
          label: "C",
          bodyMarkdown: "Conjugation rotates every point by $90^\\circ$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000753-a"]
      },
      hints: [
        "Choose the representation that fits A3.5 Argand diagram: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The real coordinate stays fixed and the imaginary coordinate changes sign.",
      solutionLatex: "(a,b)\\mapsto(a,-b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000754",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.5-T: Enter the distance of $3+4i$ from the origin.",
      promptLatex: "|3+4i|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.5 Argand diagram: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The Argand distance from the origin is $\\sqrt{3^2+4^2}=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000755",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-T: Type the Argand point for $(1+5i)+(3-3i)$.",
      promptLatex: "(1+5i)+(3-3i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["(4,2)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.5 Argand diagram: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The sum is $4+2i$, which corresponds to $(4,2)$.",
      solutionLatex: "(4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000000761",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-D: Type the Argand point for $-2+3i$ as an ordered pair.",
      promptLatex: "-2+3i",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-2,3)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.5 Argand diagram: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The Argand point is $(\\operatorname{Re}z,\\operatorname{Im}z)=(-2,3)$.",
      solutionLatex: "(-2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000000762",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-D: Compute $i(2+i)$.",
      promptLatex: "i(2+i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["-1+2i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.5 Argand diagram: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "$i(2+i)=2i+i^2=-1+2i$, a $90^\\circ$ rotation of $(2,1)$.",
      solutionLatex: "-1+2i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000763",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.5-D: Choose the Argand-diagram meaning of conjugation.",
      promptLatex: "\\overline{a+bi}=a-bi",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000763-a",
          label: "A",
          bodyMarkdown:
            "Conjugation reflects a point in the real axis on the Argand diagram."
        },
        {
          id: "00000007-0000-4000-8000-000000000763-b",
          label: "B",
          bodyMarkdown: "Conjugation reflects a point in the imaginary axis."
        },
        {
          id: "00000007-0000-4000-8000-000000000763-c",
          label: "C",
          bodyMarkdown: "Conjugation rotates every point by $90^\\circ$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000763-a"]
      },
      hints: [
        "Choose the representation that fits A3.5 Argand diagram: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The real coordinate stays fixed and the imaginary coordinate changes sign.",
      solutionLatex: "(a,b)\\mapsto(a,-b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000764",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.5-D: Enter the distance of $3+4i$ from the origin.",
      promptLatex: "|3+4i|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.5 Argand diagram: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The Argand distance from the origin is $\\sqrt{3^2+4^2}=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000765",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-D: Type the Argand point for $(1+5i)+(3-3i)$.",
      promptLatex: "(1+5i)+(3-3i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["(4,2)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.5 Argand diagram: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The sum is $4+2i$, which corresponds to $(4,2)$.",
      solutionLatex: "(4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000000771",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-C: Type the Argand point for $-2+3i$ as an ordered pair.",
      promptLatex: "-2+3i",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-2,3)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.5 Argand diagram: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The Argand point is $(\\operatorname{Re}z,\\operatorname{Im}z)=(-2,3)$.",
      solutionLatex: "(-2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "computation",
        "A3.5-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000000772",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-C: Compute $i(2+i)$.",
      promptLatex: "i(2+i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["-1+2i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.5 Argand diagram: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "$i(2+i)=2i+i^2=-1+2i$, a $90^\\circ$ rotation of $(2,1)$.",
      solutionLatex: "-1+2i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "computation",
        "A3.5-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000773",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.5-C: Choose the Argand-diagram meaning of conjugation.",
      promptLatex: "\\overline{a+bi}=a-bi",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000773-a",
          label: "A",
          bodyMarkdown:
            "Conjugation reflects a point in the real axis on the Argand diagram."
        },
        {
          id: "00000007-0000-4000-8000-000000000773-b",
          label: "B",
          bodyMarkdown: "Conjugation reflects a point in the imaginary axis."
        },
        {
          id: "00000007-0000-4000-8000-000000000773-c",
          label: "C",
          bodyMarkdown: "Conjugation rotates every point by $90^\\circ$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000773-a"]
      },
      hints: [
        "Choose the representation that fits A3.5 Argand diagram: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The real coordinate stays fixed and the imaginary coordinate changes sign.",
      solutionLatex: "(a,b)\\mapsto(a,-b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "computation",
        "A3.5-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000774",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.5-C: Enter the distance of $3+4i$ from the origin.",
      promptLatex: "|3+4i|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.5 Argand diagram: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The Argand distance from the origin is $\\sqrt{3^2+4^2}=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "computation",
        "A3.5-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000775",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-C: Type the Argand point for $(1+5i)+(3-3i)$.",
      promptLatex: "(1+5i)+(3-3i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["(4,2)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.5 Argand diagram: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The sum is $4+2i$, which corresponds to $(4,2)$.",
      solutionLatex: "(4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "computation",
        "A3.5-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000000781",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.6-D: Type a polar form for $1+i$.",
      promptLatex: "1+i",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sqrt{2}(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.6 Polar form, modulus and argument: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The modulus is $\\sqrt2$ and the argument is $\\frac{\\pi}{4}$.",
      solutionLatex: "\\sqrt{2}(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "definition",
        "A3.6-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using explicit calculator operators: use * for multiplication and sqrt() for roots, e.g., sqrt(25 - x^2)"
    },
    {
      id: "00000007-0000-4000-8000-000000000782",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.6-D: Enter $|1+i|$ as a decimal.",
      promptLatex: "|1+i|",
      validation: {
        kind: "numeric",
        expected: 1.414213562,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.6 Polar form, modulus and argument: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "$|1+i|=\\sqrt{1^2+1^2}=\\sqrt2$.",
      solutionLatex: "\\sqrt{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "definition",
        "A3.6-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000783",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A3.6-D: Choose the correct warning when converting to polar form.",
      promptLatex: "\\tan\\theta=\\frac{b}{a}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000783-a",
          label: "A",
          bodyMarkdown:
            "The signs of real and imaginary parts determine the correct argument quadrant."
        },
        {
          id: "00000007-0000-4000-8000-000000000783-b",
          label: "B",
          bodyMarkdown:
            "The equation $\\tan\\theta=b/a$ always gives the final principal argument without quadrant checks."
        },
        {
          id: "00000007-0000-4000-8000-000000000783-c",
          label: "C",
          bodyMarkdown: "The modulus determines the argument."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000783-a"]
      },
      hints: [
        "Choose the representation that fits A3.6 Polar form, modulus and argument: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The tangent ratio gives a reference angle; the point decides the quadrant.",
      solutionLatex: "\\theta\\text{ must be in the correct quadrant}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "definition",
        "A3.6-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000784",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.6-D: Type a polar form for $-1+i$.",
      promptLatex: "-1+i",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sqrt{2}(\\cos\\frac{3\\pi}{4}+i\\sin\\frac{3\\pi}{4})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.6 Polar form, modulus and argument: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The point is in quadrant II, so the argument is $\\frac{3\\pi}{4}$.",
      solutionLatex: "\\sqrt{2}(\\cos\\frac{3\\pi}{4}+i\\sin\\frac{3\\pi}{4})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "definition",
        "A3.6-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using explicit calculator operators: use * for multiplication and sqrt() for roots, e.g., sqrt(25 - x^2)"
    },
    {
      id: "00000007-0000-4000-8000-000000000785",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.6-D: Enter $|-2i|$.",
      promptLatex: "|-2i|",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.6 Polar form, modulus and argument: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The modulus of $0-2i$ is $\\sqrt{0^2+(-2)^2}=2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "definition",
        "A3.6-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000791",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.6-C: Type a polar form for $1+i$.",
      promptLatex: "1+i",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sqrt{2}(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.6 Polar form, modulus and argument: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The modulus is $\\sqrt2$ and the argument is $\\frac{\\pi}{4}$.",
      solutionLatex: "\\sqrt{2}(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "computation",
        "A3.6-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using explicit calculator operators: use * for multiplication and sqrt() for roots, e.g., sqrt(25 - x^2)"
    },
    {
      id: "00000007-0000-4000-8000-000000000792",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.6-C: Enter $|1+i|$ as a decimal.",
      promptLatex: "|1+i|",
      validation: {
        kind: "numeric",
        expected: 1.414213562,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.6 Polar form, modulus and argument: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "$|1+i|=\\sqrt{1^2+1^2}=\\sqrt2$.",
      solutionLatex: "\\sqrt{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "computation",
        "A3.6-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000793",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A3.6-C: Choose the correct warning when converting to polar form.",
      promptLatex: "\\tan\\theta=\\frac{b}{a}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000793-a",
          label: "A",
          bodyMarkdown:
            "The signs of real and imaginary parts determine the correct argument quadrant."
        },
        {
          id: "00000007-0000-4000-8000-000000000793-b",
          label: "B",
          bodyMarkdown:
            "The equation $\\tan\\theta=b/a$ always gives the final principal argument without quadrant checks."
        },
        {
          id: "00000007-0000-4000-8000-000000000793-c",
          label: "C",
          bodyMarkdown: "The modulus determines the argument."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000793-a"]
      },
      hints: [
        "Choose the representation that fits A3.6 Polar form, modulus and argument: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The tangent ratio gives a reference angle; the point decides the quadrant.",
      solutionLatex: "\\theta\\text{ must be in the correct quadrant}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "computation",
        "A3.6-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000794",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.6-C: Type a polar form for $-1+i$.",
      promptLatex: "-1+i",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sqrt{2}(\\cos\\frac{3\\pi}{4}+i\\sin\\frac{3\\pi}{4})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.6 Polar form, modulus and argument: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The point is in quadrant II, so the argument is $\\frac{3\\pi}{4}$.",
      solutionLatex: "\\sqrt{2}(\\cos\\frac{3\\pi}{4}+i\\sin\\frac{3\\pi}{4})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "computation",
        "A3.6-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using explicit calculator operators: use * for multiplication and sqrt() for roots, e.g., sqrt(25 - x^2)"
    },
    {
      id: "00000007-0000-4000-8000-000000000795",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.6-C: Enter $|-2i|$.",
      promptLatex: "|-2i|",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.6 Polar form, modulus and argument: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The modulus of $0-2i$ is $\\sqrt{0^2+(-2)^2}=2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "computation",
        "A3.6-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000801",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.7-H: Use De Moivre's theorem to simplify $(\\cos\\theta+i\\sin\\theta)^3$.",
      promptLatex: "(\\cos\\theta+i\\sin\\theta)^3",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cos3\\theta+i\\sin3\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.7 Properties and applications of polar form: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "De Moivre multiplies the argument by 3.",
      solutionLatex: "\\cos3\\theta+i\\sin3\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      tags: ["A3", "A3.7", "theorem", "A3.7-H", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000802",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.7-H: How many cube roots of unity are there?",
      promptLatex: "z^3=1",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.7 Properties and applications of polar form: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "A non-zero complex number has 3 distinct cube roots.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      tags: ["A3", "A3.7", "theorem", "A3.7-H", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000803",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.7-H: Choose the correct polar multiplication rule.",
      promptLatex: "r_1e^{i\\theta_1}r_2e^{i\\theta_2}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000803-a",
          label: "A",
          bodyMarkdown: "In polar multiplication, moduli multiply and arguments add."
        },
        {
          id: "00000007-0000-4000-8000-000000000803-b",
          label: "B",
          bodyMarkdown: "In polar multiplication, moduli add and arguments multiply."
        },
        {
          id: "00000007-0000-4000-8000-000000000803-c",
          label: "C",
          bodyMarkdown:
            "In polar multiplication, both moduli and arguments are squared."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000803-a"]
      },
      hints: [
        "Choose the representation that fits A3.7 Properties and applications of polar form: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "This is why polar form is preferred for powers and roots.",
      solutionLatex: "r_1r_2e^{i(\\theta_1+\\theta_2)}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      tags: ["A3", "A3.7", "theorem", "A3.7-H", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000804",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.7-H: Fill the root formula for $n$th roots in polar form.",
      promptLatex:
        "z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000008171",
            promptMarkdown: "Root modulus.",
            acceptedLatex: ["r^{1/n}"],
            hintMarkdown: "Take the $n$th root of the modulus."
          },
          {
            id: "00000012-0000-4000-8000-000000008172",
            promptMarkdown: "Root argument.",
            acceptedLatex: ["\\frac{\\theta+2\\pi k}{n}"],
            hintMarkdown: "Add full turns before dividing the argument."
          }
        ]
      },
      hints: [
        "Choose the representation that fits A3.7 Properties and applications of polar form: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Use $k=0,\\ldots,n-1$ to get all distinct roots.",
      solutionLatex:
        "z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      tags: ["A3", "A3.7", "theorem", "A3.7-H", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000805",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.7-H: Simplify $(\\cos0+i\\sin0)^5$.",
      promptLatex: "(\\cos0+i\\sin0)^5",
      validation: {
        kind: "latex",
        acceptedLatex: ["1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.7 Properties and applications of polar form: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The base is 1, so the fifth power is 1.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      tags: ["A3", "A3.7", "theorem", "A3.7-H", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000811",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000082",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.7-C: Use De Moivre's theorem to simplify $(\\cos\\theta+i\\sin\\theta)^3$.",
      promptLatex: "(\\cos\\theta+i\\sin\\theta)^3",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cos3\\theta+i\\sin3\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.7 Properties and applications of polar form: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "De Moivre multiplies the argument by 3.",
      solutionLatex: "\\cos3\\theta+i\\sin3\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      tags: [
        "A3",
        "A3.7",
        "computation",
        "A3.7-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000812",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000082",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.7-C: How many cube roots of unity are there?",
      promptLatex: "z^3=1",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.7 Properties and applications of polar form: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "A non-zero complex number has 3 distinct cube roots.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      tags: [
        "A3",
        "A3.7",
        "computation",
        "A3.7-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000813",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000082",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.7-C: Choose the correct polar multiplication rule.",
      promptLatex: "r_1e^{i\\theta_1}r_2e^{i\\theta_2}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000813-a",
          label: "A",
          bodyMarkdown: "In polar multiplication, moduli multiply and arguments add."
        },
        {
          id: "00000007-0000-4000-8000-000000000813-b",
          label: "B",
          bodyMarkdown: "In polar multiplication, moduli add and arguments multiply."
        },
        {
          id: "00000007-0000-4000-8000-000000000813-c",
          label: "C",
          bodyMarkdown:
            "In polar multiplication, both moduli and arguments are squared."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000813-a"]
      },
      hints: [
        "Choose the representation that fits A3.7 Properties and applications of polar form: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "This is why polar form is preferred for powers and roots.",
      solutionLatex: "r_1r_2e^{i(\\theta_1+\\theta_2)}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      tags: [
        "A3",
        "A3.7",
        "computation",
        "A3.7-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000814",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000082",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.7-C: Fill the root formula for $n$th roots in polar form.",
      promptLatex:
        "z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000008271",
            promptMarkdown: "Root modulus.",
            acceptedLatex: ["r^{1/n}"],
            hintMarkdown: "Take the $n$th root of the modulus."
          },
          {
            id: "00000012-0000-4000-8000-000000008272",
            promptMarkdown: "Root argument.",
            acceptedLatex: ["\\frac{\\theta+2\\pi k}{n}"],
            hintMarkdown: "Add full turns before dividing the argument."
          }
        ]
      },
      hints: [
        "Choose the representation that fits A3.7 Properties and applications of polar form: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Use $k=0,\\ldots,n-1$ to get all distinct roots.",
      solutionLatex:
        "z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      tags: [
        "A3",
        "A3.7",
        "computation",
        "A3.7-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000815",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000082",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.7-C: Simplify $(\\cos0+i\\sin0)^5$.",
      promptLatex: "(\\cos0+i\\sin0)^5",
      validation: {
        kind: "latex",
        acceptedLatex: ["1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.7 Properties and applications of polar form: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The base is 1, so the fifth power is 1.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      tags: [
        "A3",
        "A3.7",
        "computation",
        "A3.7-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000821",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000083",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A3.8-A: Type the real-part identity for $\\cos2\\theta$ obtained from complex numbers.",
      promptLatex: "\\cos2\\theta",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cos^2\\theta-\\sin^2\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.8 Trigonometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Compare real parts in $(\\cos\\theta+i\\sin\\theta)^2$.",
      solutionLatex: "\\cos^2\\theta-\\sin^2\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ],
      tags: [
        "A3",
        "A3.8",
        "application",
        "A3.8-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000822",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000083",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A3.8-A: Type the identity for $\\sin3\\theta$ in terms of $\\sin\\theta$.",
      promptLatex: "\\sin3\\theta",
      validation: {
        kind: "latex",
        acceptedLatex: ["3\\sin\\theta-4\\sin^3\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.8 Trigonometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Compare imaginary parts in the cube and replace $\\cos^2\\theta$ by $1-\\sin^2\\theta$.",
      solutionLatex: "3\\sin\\theta-4\\sin^3\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ],
      tags: [
        "A3",
        "A3.8",
        "application",
        "A3.8-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000823",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000083",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A3.8-A: Choose the correct comparison principle.",
      promptLatex: "e^{i\\theta}=\\cos\\theta+i\\sin\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000823-a",
          label: "A",
          bodyMarkdown:
            "Comparing real parts gives cosine identities; comparing imaginary parts gives sine identities."
        },
        {
          id: "00000007-0000-4000-8000-000000000823-b",
          label: "B",
          bodyMarkdown: "Comparing real parts gives sine identities."
        },
        {
          id: "00000007-0000-4000-8000-000000000823-c",
          label: "C",
          bodyMarkdown: "Complex expansions cannot produce trigonometric identities."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000823-a"]
      },
      hints: [
        "Choose the representation that fits A3.8 Trigonometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Euler/polar form stores cosine in the real part and sine in the imaginary part.",
      solutionLatex:
        "\\operatorname{Re}\\leftrightarrow\\cos,\\quad \\operatorname{Im}\\leftrightarrow\\sin",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ],
      tags: [
        "A3",
        "A3.8",
        "application",
        "A3.8-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000831",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000084",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.8-C: Type the real-part identity for $\\cos2\\theta$ obtained from complex numbers.",
      promptLatex: "\\cos2\\theta",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cos^2\\theta-\\sin^2\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.8 Trigonometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Compare real parts in $(\\cos\\theta+i\\sin\\theta)^2$.",
      solutionLatex: "\\cos^2\\theta-\\sin^2\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      tags: [
        "A3",
        "A3.8",
        "computation",
        "A3.8-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000832",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000084",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.8-C: Type the identity for $\\sin3\\theta$ in terms of $\\sin\\theta$.",
      promptLatex: "\\sin3\\theta",
      validation: {
        kind: "latex",
        acceptedLatex: ["3\\sin\\theta-4\\sin^3\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.8 Trigonometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Compare imaginary parts in the cube and replace $\\cos^2\\theta$ by $1-\\sin^2\\theta$.",
      solutionLatex: "3\\sin\\theta-4\\sin^3\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      tags: [
        "A3",
        "A3.8",
        "computation",
        "A3.8-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000833",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000084",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.8-C: Choose the correct comparison principle.",
      promptLatex: "e^{i\\theta}=\\cos\\theta+i\\sin\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000833-a",
          label: "A",
          bodyMarkdown:
            "Comparing real parts gives cosine identities; comparing imaginary parts gives sine identities."
        },
        {
          id: "00000007-0000-4000-8000-000000000833-b",
          label: "B",
          bodyMarkdown: "Comparing real parts gives sine identities."
        },
        {
          id: "00000007-0000-4000-8000-000000000833-c",
          label: "C",
          bodyMarkdown: "Complex expansions cannot produce trigonometric identities."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000833-a"]
      },
      hints: [
        "Choose the representation that fits A3.8 Trigonometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Euler/polar form stores cosine in the real part and sine in the imaginary part.",
      solutionLatex:
        "\\operatorname{Re}\\leftrightarrow\\cos,\\quad \\operatorname{Im}\\leftrightarrow\\sin",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      tags: [
        "A3",
        "A3.8",
        "computation",
        "A3.8-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000834",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000084",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.8-C: Type the real-part identity for $\\cos2\\theta$ obtained from complex numbers.",
      promptLatex: "\\cos2\\theta",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cos^2\\theta-\\sin^2\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.8 Trigonometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Compare real parts in $(\\cos\\theta+i\\sin\\theta)^2$.",
      solutionLatex: "\\cos^2\\theta-\\sin^2\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      tags: [
        "A3",
        "A3.8",
        "computation",
        "A3.8-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000835",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000084",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.8-C: Type the identity for $\\sin3\\theta$ in terms of $\\sin\\theta$.",
      promptLatex: "\\sin3\\theta",
      validation: {
        kind: "latex",
        acceptedLatex: ["3\\sin\\theta-4\\sin^3\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.8 Trigonometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Compare imaginary parts in the cube and replace $\\cos^2\\theta$ by $1-\\sin^2\\theta$.",
      solutionLatex: "3\\sin\\theta-4\\sin^3\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      tags: [
        "A3",
        "A3.8",
        "computation",
        "A3.8-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000841",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000085",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.9-A: Type the locus equation for the circle centred at $1+i$ with radius 2.",
      promptLatex: "|z-(1+i)|=2",
      validation: {
        kind: "latex",
        acceptedLatex: ["|z-(1+i)|=2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.9 Geometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "A fixed modulus from a centre is a circle.",
      solutionLatex: "|z-(1+i)|=2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "application",
        "A3.9-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000842",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000085",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.9-A: For $|z-(1+i)|=2$, enter the radius.",
      promptLatex: "|z-(1+i)|=2",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.9 Geometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The number on the right side of the distance equation is the radius.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "application",
        "A3.9-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000843",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000085",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A3.9-A: Choose the correct geometric meaning of an argument locus.",
      promptLatex: "\\arg(z-a)=\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000843-a",
          label: "A",
          bodyMarkdown: "$\\arg(z-a)=\\theta$ is a ray from $a$ in direction $\\theta$."
        },
        {
          id: "00000007-0000-4000-8000-000000000843-b",
          label: "B",
          bodyMarkdown: "$\\arg(z-a)=\\theta$ is a circle centred at $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000000843-c",
          label: "C",
          bodyMarkdown: "$\\arg(z-a)=\\theta$ is the whole complex plane."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000843-a"]
      },
      hints: [
        "Choose the representation that fits A3.9 Geometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Argument fixes direction from the reference point.",
      solutionLatex: "\\arg(z-a)=\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "application",
        "A3.9-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000844",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000085",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.9-A: For $\\arg(z-1)=\\frac{\\pi}{4}$, type the ray angle.",
      promptLatex: "\\arg(z-1)=\\frac{\\pi}{4}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{\\pi}{4}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.9 Geometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The argument condition fixes a ray at angle $\\frac{\\pi}{4}$ from the point 1.",
      solutionLatex: "\\frac{\\pi}{4}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "application",
        "A3.9-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000845",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000085",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.9-A: Multiplication by $2e^{i\\pi/3}$ scales moduli by what factor?",
      promptLatex: "|2e^{i\\pi/3}|",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.9 Geometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The modulus of the multiplier is 2.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "application",
        "A3.9-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000851",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000086",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.9-C: Type the locus equation for the circle centred at $1+i$ with radius 2.",
      promptLatex: "|z-(1+i)|=2",
      validation: {
        kind: "latex",
        acceptedLatex: ["|z-(1+i)|=2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.9 Geometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "A fixed modulus from a centre is a circle.",
      solutionLatex: "|z-(1+i)|=2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "computation",
        "A3.9-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000852",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000086",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.9-C: For $|z-(1+i)|=2$, enter the radius.",
      promptLatex: "|z-(1+i)|=2",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.9 Geometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The number on the right side of the distance equation is the radius.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "computation",
        "A3.9-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000853",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000086",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A3.9-C: Choose the correct geometric meaning of an argument locus.",
      promptLatex: "\\arg(z-a)=\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000853-a",
          label: "A",
          bodyMarkdown: "$\\arg(z-a)=\\theta$ is a ray from $a$ in direction $\\theta$."
        },
        {
          id: "00000007-0000-4000-8000-000000000853-b",
          label: "B",
          bodyMarkdown: "$\\arg(z-a)=\\theta$ is a circle centred at $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000000853-c",
          label: "C",
          bodyMarkdown: "$\\arg(z-a)=\\theta$ is the whole complex plane."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000853-a"]
      },
      hints: [
        "Choose the representation that fits A3.9 Geometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Argument fixes direction from the reference point.",
      solutionLatex: "\\arg(z-a)=\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "computation",
        "A3.9-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000854",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000086",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.9-C: For $\\arg(z-1)=\\frac{\\pi}{4}$, type the ray angle.",
      promptLatex: "\\arg(z-1)=\\frac{\\pi}{4}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{\\pi}{4}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.9 Geometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The argument condition fixes a ray at angle $\\frac{\\pi}{4}$ from the point 1.",
      solutionLatex: "\\frac{\\pi}{4}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "computation",
        "A3.9-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000855",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000086",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.9-C: Multiplication by $2e^{i\\pi/3}$ scales moduli by what factor?",
      promptLatex: "|2e^{i\\pi/3}|",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.9 Geometric applications: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The modulus of the multiplier is 2.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "computation",
        "A3.9-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000861",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000087",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.10-T: Factor $z^2+1$ over $\\mathbb{C}$.",
      promptLatex: "z^2+1",
      validation: {
        kind: "latex",
        acceptedLatex: ["(z-i)(z+i)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The roots are $i$ and $-i$, so the complex factorisation is $(z-i)(z+i)$.",
      solutionLatex: "(z-i)(z+i)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000862",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000087",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.10-T: Find the real quadratic factor with roots $2+3i$ and $2-3i$.",
      promptLatex: "(z-(2+3i))(z-(2-3i))",
      validation: {
        kind: "latex",
        acceptedLatex: ["z^2-4z+13"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "$(z-2)^2+9=z^2-4z+13$.",
      solutionLatex: "z^2-4z+13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000863",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000087",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.10-T: Choose the correct conjugate-root theorem statement.",
      promptLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000863-a",
          label: "A",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur in conjugate pairs."
        },
        {
          id: "00000007-0000-4000-8000-000000000863-b",
          label: "B",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur without restrictions."
        },
        {
          id: "00000007-0000-4000-8000-000000000863-c",
          label: "C",
          bodyMarkdown: "The conjugate-root theorem applies only to real roots."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000863-a"]
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Real coefficients make conjugation preserve the equation $p(z)=0$.",
      solutionLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000864",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000087",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.10-T: Fill the factor theorem statement.",
      promptLatex: "p(\\alpha)=0\\iff z-\\alpha\\mid p(z)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000008801",
            promptMarkdown: "Root condition.",
            acceptedLatex: ["p(\\alpha)=0"],
            hintMarkdown: "A root makes the polynomial value zero."
          },
          {
            id: "00000012-0000-4000-8000-000000008802",
            promptMarkdown: "Corresponding factor.",
            acceptedLatex: ["z-\\alpha"],
            hintMarkdown: "The corresponding linear factor subtracts the root."
          }
        ]
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The factor theorem turns roots into linear factors and back again.",
      solutionLatex: "p(\\alpha)=0\\iff (z-\\alpha)\\mid p(z)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000865",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000087",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.10-T: The real quadratic factor from roots $2\\pm3i$ has middle coefficient $-4$. Enter $2\\operatorname{Re}(2+3i)$.",
      promptLatex: "z^2-4z+13",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "$2\\operatorname{Re}(2+3i)=4$, and the factor is $z^2-4z+13$.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000871",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.10-T: Factor $z^2+1$ over $\\mathbb{C}$.",
      promptLatex: "z^2+1",
      validation: {
        kind: "latex",
        acceptedLatex: ["(z-i)(z+i)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The roots are $i$ and $-i$, so the complex factorisation is $(z-i)(z+i)$.",
      solutionLatex: "(z-i)(z+i)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000872",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.10-T: Find the real quadratic factor with roots $2+3i$ and $2-3i$.",
      promptLatex: "(z-(2+3i))(z-(2-3i))",
      validation: {
        kind: "latex",
        acceptedLatex: ["z^2-4z+13"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "$(z-2)^2+9=z^2-4z+13$.",
      solutionLatex: "z^2-4z+13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000873",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.10-T: Choose the correct conjugate-root theorem statement.",
      promptLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000873-a",
          label: "A",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur in conjugate pairs."
        },
        {
          id: "00000007-0000-4000-8000-000000000873-b",
          label: "B",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur without restrictions."
        },
        {
          id: "00000007-0000-4000-8000-000000000873-c",
          label: "C",
          bodyMarkdown: "The conjugate-root theorem applies only to real roots."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000873-a"]
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Real coefficients make conjugation preserve the equation $p(z)=0$.",
      solutionLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000874",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.10-T: Fill the factor theorem statement.",
      promptLatex: "p(\\alpha)=0\\iff z-\\alpha\\mid p(z)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000008901",
            promptMarkdown: "Root condition.",
            acceptedLatex: ["p(\\alpha)=0"],
            hintMarkdown: "A root makes the polynomial value zero."
          },
          {
            id: "00000012-0000-4000-8000-000000008902",
            promptMarkdown: "Corresponding factor.",
            acceptedLatex: ["z-\\alpha"],
            hintMarkdown: "The corresponding linear factor subtracts the root."
          }
        ]
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The factor theorem turns roots into linear factors and back again.",
      solutionLatex: "p(\\alpha)=0\\iff (z-\\alpha)\\mid p(z)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.10-T: The real quadratic factor from roots $2\\pm3i$ has middle coefficient $-4$. Enter $2\\operatorname{Re}(2+3i)$.",
      promptLatex: "z^2-4z+13",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "$2\\operatorname{Re}(2+3i)=4$, and the factor is $z^2-4z+13$.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000881",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000089",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "A3.10-T: Factor $z^2+1$ over $\\mathbb{C}$.",
      promptLatex: "z^2+1",
      validation: {
        kind: "latex",
        acceptedLatex: ["(z-i)(z+i)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The roots are $i$ and $-i$, so the complex factorisation is $(z-i)(z+i)$.",
      solutionLatex: "(z-i)(z+i)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-T", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000882",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000089",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A3.10-T: Find the real quadratic factor with roots $2+3i$ and $2-3i$.",
      promptLatex: "(z-(2+3i))(z-(2-3i))",
      validation: {
        kind: "latex",
        acceptedLatex: ["z^2-4z+13"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "$(z-2)^2+9=z^2-4z+13$.",
      solutionLatex: "z^2-4z+13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-T", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000883",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000089",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A3.10-T: Choose the correct conjugate-root theorem statement.",
      promptLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000883-a",
          label: "A",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur in conjugate pairs."
        },
        {
          id: "00000007-0000-4000-8000-000000000883-b",
          label: "B",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur without restrictions."
        },
        {
          id: "00000007-0000-4000-8000-000000000883-c",
          label: "C",
          bodyMarkdown: "The conjugate-root theorem applies only to real roots."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000883-a"]
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Real coefficients make conjugation preserve the equation $p(z)=0$.",
      solutionLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-T", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000891",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.10-H: Factor $z^2+1$ over $\\mathbb{C}$.",
      promptLatex: "z^2+1",
      validation: {
        kind: "latex",
        acceptedLatex: ["(z-i)(z+i)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The roots are $i$ and $-i$, so the complex factorisation is $(z-i)(z+i)$.",
      solutionLatex: "(z-i)(z+i)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-H", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000892",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.10-H: Find the real quadratic factor with roots $2+3i$ and $2-3i$.",
      promptLatex: "(z-(2+3i))(z-(2-3i))",
      validation: {
        kind: "latex",
        acceptedLatex: ["z^2-4z+13"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "$(z-2)^2+9=z^2-4z+13$.",
      solutionLatex: "z^2-4z+13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-H", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000893",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.10-H: Choose the correct conjugate-root theorem statement.",
      promptLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000893-a",
          label: "A",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur in conjugate pairs."
        },
        {
          id: "00000007-0000-4000-8000-000000000893-b",
          label: "B",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur without restrictions."
        },
        {
          id: "00000007-0000-4000-8000-000000000893-c",
          label: "C",
          bodyMarkdown: "The conjugate-root theorem applies only to real roots."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000893-a"]
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Real coefficients make conjugation preserve the equation $p(z)=0$.",
      solutionLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-H", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000894",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.10-H: Fill the factor theorem statement.",
      promptLatex: "p(\\alpha)=0\\iff z-\\alpha\\mid p(z)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009101",
            promptMarkdown: "Root condition.",
            acceptedLatex: ["p(\\alpha)=0"],
            hintMarkdown: "A root makes the polynomial value zero."
          },
          {
            id: "00000012-0000-4000-8000-000000009102",
            promptMarkdown: "Corresponding factor.",
            acceptedLatex: ["z-\\alpha"],
            hintMarkdown: "The corresponding linear factor subtracts the root."
          }
        ]
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The factor theorem turns roots into linear factors and back again.",
      solutionLatex: "p(\\alpha)=0\\iff (z-\\alpha)\\mid p(z)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-H", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000895",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.10-H: The real quadratic factor from roots $2\\pm3i$ has middle coefficient $-4$. Enter $2\\operatorname{Re}(2+3i)$.",
      promptLatex: "z^2-4z+13",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "$2\\operatorname{Re}(2+3i)=4$, and the factor is $z^2-4z+13$.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-H", "exam-style", "authored-a3-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000901",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.10-C: Factor $z^2+1$ over $\\mathbb{C}$.",
      promptLatex: "z^2+1",
      validation: {
        kind: "latex",
        acceptedLatex: ["(z-i)(z+i)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The roots are $i$ and $-i$, so the complex factorisation is $(z-i)(z+i)$.",
      solutionLatex: "(z-i)(z+i)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "computation",
        "A3.10-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000902",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.10-C: Find the real quadratic factor with roots $2+3i$ and $2-3i$.",
      promptLatex: "(z-(2+3i))(z-(2-3i))",
      validation: {
        kind: "latex",
        acceptedLatex: ["z^2-4z+13"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "$(z-2)^2+9=z^2-4z+13$.",
      solutionLatex: "z^2-4z+13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "computation",
        "A3.10-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000903",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.10-C: Choose the correct conjugate-root theorem statement.",
      promptLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000903-a",
          label: "A",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur in conjugate pairs."
        },
        {
          id: "00000007-0000-4000-8000-000000000903-b",
          label: "B",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur without restrictions."
        },
        {
          id: "00000007-0000-4000-8000-000000000903-c",
          label: "C",
          bodyMarkdown: "The conjugate-root theorem applies only to real roots."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000903-a"]
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Real coefficients make conjugation preserve the equation $p(z)=0$.",
      solutionLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "computation",
        "A3.10-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000904",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.10-C: Fill the factor theorem statement.",
      promptLatex: "p(\\alpha)=0\\iff z-\\alpha\\mid p(z)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009201",
            promptMarkdown: "Root condition.",
            acceptedLatex: ["p(\\alpha)=0"],
            hintMarkdown: "A root makes the polynomial value zero."
          },
          {
            id: "00000012-0000-4000-8000-000000009202",
            promptMarkdown: "Corresponding factor.",
            acceptedLatex: ["z-\\alpha"],
            hintMarkdown: "The corresponding linear factor subtracts the root."
          }
        ]
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The factor theorem turns roots into linear factors and back again.",
      solutionLatex: "p(\\alpha)=0\\iff (z-\\alpha)\\mid p(z)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "computation",
        "A3.10-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000905",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.10-C: The real quadratic factor from roots $2\\pm3i$ has middle coefficient $-4$. Enter $2\\operatorname{Re}(2+3i)$.",
      promptLatex: "z^2-4z+13",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.10 Complex polynomials: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "$2\\operatorname{Re}(2+3i)=4$, and the factor is $z^2-4z+13$.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "computation",
        "A3.10-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000911",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000092",
      kind: "step-derivation",
      difficulty: 3,
      promptMarkdown:
        "A3.11-P: Fill the two logical parts after the base case in induction.",
      promptLatex: "P(1),\\ P(k)\\Rightarrow P(k+1)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009311",
            promptMarkdown: "Induction hypothesis.",
            acceptedLatex: ["P(k)"],
            hintMarkdown: "Assume the statement at a general integer $k$."
          },
          {
            id: "00000012-0000-4000-8000-000000009312",
            promptMarkdown: "Induction step target.",
            acceptedLatex: ["P(k+1)"],
            hintMarkdown: "Prove the next case using the hypothesis."
          }
        ]
      },
      hints: [
        "Choose the representation that fits A3.11 Proof by induction: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Base case, hypothesis, and induction step form the proof.",
      solutionLatex: "P(1)\\text{ and }P(k)\\Rightarrow P(k+1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ],
      tags: ["A3", "A3.11", "proof", "A3.11-P", "exam-style", "authored-a3-practice"],
      isExtension: true,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000912",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000092",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown:
        "A3.11-P: Simplify $\\frac{k(k+1)}{2}+(k+1)$ for the induction step of the sum formula.",
      promptLatex: "\\frac{k(k+1)}{2}+(k+1)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{(k+1)(k+2)}{2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.11 Proof by induction: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Factor $k+1$ to get $(k+1)(k+2)/2$.",
      solutionLatex: "\\frac{(k+1)(k+2)}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ],
      tags: ["A3", "A3.11", "proof", "A3.11-P", "exam-style", "authored-a3-practice"],
      isExtension: true,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000921",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000093",
      kind: "step-derivation",
      difficulty: 3,
      promptMarkdown:
        "A3.11-C: Fill the two logical parts after the base case in induction.",
      promptLatex: "P(1),\\ P(k)\\Rightarrow P(k+1)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009411",
            promptMarkdown: "Induction hypothesis.",
            acceptedLatex: ["P(k)"],
            hintMarkdown: "Assume the statement at a general integer $k$."
          },
          {
            id: "00000012-0000-4000-8000-000000009412",
            promptMarkdown: "Induction step target.",
            acceptedLatex: ["P(k+1)"],
            hintMarkdown: "Prove the next case using the hypothesis."
          }
        ]
      },
      hints: [
        "Choose the representation that fits A3.11 Proof by induction: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Base case, hypothesis, and induction step form the proof.",
      solutionLatex: "P(1)\\text{ and }P(k)\\Rightarrow P(k+1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ],
      tags: [
        "A3",
        "A3.11",
        "computation",
        "A3.11-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: true,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000922",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000093",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown:
        "A3.11-C: Simplify $\\frac{k(k+1)}{2}+(k+1)$ for the induction step of the sum formula.",
      promptLatex: "\\frac{k(k+1)}{2}+(k+1)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{(k+1)(k+2)}{2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.11 Proof by induction: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "Factor $k+1$ to get $(k+1)(k+2)/2$.",
      solutionLatex: "\\frac{(k+1)(k+2)}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ],
      tags: [
        "A3",
        "A3.11",
        "computation",
        "A3.11-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: true,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000931",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000094",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown:
        "A3.12-H: Type the summation side of the binomial theorem for $(a+b)^n$.",
      promptLatex: "(a+b)^n",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.12 Binomial theorem: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The binomial theorem expands by choosing $r$ copies of the second term.",
      solutionLatex: "\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ],
      tags: ["A3", "A3.12", "theorem", "A3.12-H", "exam-style", "authored-a3-practice"],
      isExtension: true,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000932",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000094",
      kind: "numeric",
      difficulty: 3,
      promptMarkdown: "A3.12-H: Enter the coefficient of $x^2y^3$ in $(x+y)^5$.",
      promptLatex: "\\binom{5}{3}",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.12 Binomial theorem: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The coefficient is $\\binom{5}{3}=10$.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ],
      tags: ["A3", "A3.12", "theorem", "A3.12-H", "exam-style", "authored-a3-practice"],
      isExtension: true,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000941",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000095",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown:
        "A3.12-C: Type the summation side of the binomial theorem for $(a+b)^n$.",
      promptLatex: "(a+b)^n",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.12 Binomial theorem: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The binomial theorem expands by choosing $r$ copies of the second term.",
      solutionLatex: "\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ],
      tags: [
        "A3",
        "A3.12",
        "computation",
        "A3.12-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: true,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000942",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000095",
      kind: "numeric",
      difficulty: 3,
      promptMarkdown: "A3.12-C: Enter the coefficient of $x^2y^3$ in $(x+y)^5$.",
      promptLatex: "\\binom{5}{3}",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.12 Binomial theorem: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The coefficient is $\\binom{5}{3}=10$.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ],
      tags: [
        "A3",
        "A3.12",
        "computation",
        "A3.12-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: true,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000096",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A3.13-A: A Maple-style complex arithmetic check for $(2+3i)(1-4i)$ should return what standard form?",
      promptLatex: "(2+3i)(1-4i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["14-5i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.13 Complex numbers and Maple: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The mathematical product is $14-5i$; software should confirm this value.",
      solutionLatex: "14-5i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ],
      tags: [
        "A3",
        "A3.13",
        "application",
        "A3.13-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000952",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000096",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "A3.13-A: A polar-form software check shows modulus $2$. Enter the modulus.",
      promptLatex: "|2e^{i\\theta}|",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.13 Complex numbers and Maple: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "The modulus is the radial scale in polar form.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ],
      tags: [
        "A3",
        "A3.13",
        "application",
        "A3.13-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000953",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000096",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A3.13-A: Choose the correct role of Maple-style support in A3.",
      promptLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000953-a",
          label: "A",
          bodyMarkdown:
            "Use software to check arithmetic after choosing standard, polar, root, or locus form."
        },
        {
          id: "00000007-0000-4000-8000-000000000953-b",
          label: "B",
          bodyMarkdown:
            "Use software before deciding whether a problem is standard, polar, or geometric."
        },
        {
          id: "00000007-0000-4000-8000-000000000953-c",
          label: "C",
          bodyMarkdown:
            "Use software output without converting it to the requested form."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000953-a"]
      },
      hints: [
        "Choose the representation that fits A3.13 Complex numbers and Maple: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "The exam skill is choosing and explaining the form; software checks arithmetic.",
      solutionLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ],
      tags: [
        "A3",
        "A3.13",
        "application",
        "A3.13-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000961",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000097",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A3.P-Q: Type the form you should usually use before finding powers or roots of a complex number.",
      promptLatex: "z^n",
      validation: {
        kind: "latex",
        acceptedLatex: ["z=r(\\cos\\theta+i\\sin\\theta)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose the representation that fits A3.P Problems for Chapter 3: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown:
        "Polar form turns powers and roots into modulus and argument operations.",
      solutionLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ],
      tags: [
        "A3",
        "A3.P",
        "computation",
        "A3.P-Q",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000962",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000097",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "A3.P-Q: How many fourth roots does a non-zero complex number have?",
      promptLatex: "z^4=w",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Choose the representation that fits A3.P Problems for Chapter 3: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "A non-zero complex number has exactly 4 fourth roots.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ],
      tags: [
        "A3",
        "A3.P",
        "computation",
        "A3.P-Q",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000963",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000097",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A3.P-Q: Choose the best A3 form-selection summary.",
      promptLatex: "a+bi,\\quad r(\\cos\\theta+i\\sin\\theta)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000963-a",
          label: "A",
          bodyMarkdown:
            "Use standard form for arithmetic, polar form for powers/roots, Argand form for loci, and factor form for polynomials."
        },
        {
          id: "00000007-0000-4000-8000-000000000963-b",
          label: "B",
          bodyMarkdown: "Use standard form for every complex-number problem."
        },
        {
          id: "00000007-0000-4000-8000-000000000963-c",
          label: "C",
          bodyMarkdown: "Use polar form for polynomial factor theorem questions first."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000963-a"]
      },
      hints: [
        "Choose the representation that fits A3.P Problems for Chapter 3: Cartesian a+bi, modulus-argument (polar) form, or an Argand-plane picture.",
        "Convert to that form first, then apply the operation - multiply moduli and add arguments for products, or collect real and imaginary parts for sums.",
        "Work through like the example and convert back to the form the question asks for. Type complex answers in Maple-style input such as 2*exp(i*pi/3) and check the preview."
      ],
      solutionMarkdown: "A3 exam performance depends on switching forms deliberately.",
      solutionLatex: "\\text{choose the form to match the task}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ],
      tags: [
        "A3",
        "A3.P",
        "computation",
        "A3.P-Q",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000003",
      title: "A3 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000000641",
        "00000007-0000-4000-8000-000000000642",
        "00000007-0000-4000-8000-000000000643",
        "00000007-0000-4000-8000-000000000644",
        "00000007-0000-4000-8000-000000000645",
        "00000007-0000-4000-8000-000000000651"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ],
      tags: ["A3", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000019",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "complex-roots-loci",
      title: "A3: Complex Roots and Loci Lab",
      promptMarkdown:
        "Use the complex roots and loci lab to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000020",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "a3-number-systems",
      title: "A3: a3 number systems",
      promptMarkdown:
        "Use the a3 number systems to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "a3-intro",
      title: "A3: a3 intro",
      promptMarkdown:
        "Use the a3 intro to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "a3-arithmetic",
      title: "A3: a3 arithmetic",
      promptMarkdown:
        "Use the a3 arithmetic to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "a3-conjugate",
      title: "A3: a3 conjugate",
      promptMarkdown:
        "Use the a3 conjugate to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "a3-argand",
      title: "A3: a3 argand",
      promptMarkdown:
        "Use the a3 argand to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "a3-polar",
      title: "A3: a3 polar",
      promptMarkdown:
        "Use the a3 polar to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000026",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "a3-powers",
      title: "A3: a3 powers",
      promptMarkdown:
        "Use the a3 powers to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000027",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "a3-trig",
      title: "A3: a3 trig",
      promptMarkdown:
        "Use the a3 trig to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000028",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "a3-loci",
      title: "A3: a3 loci",
      promptMarkdown:
        "Use the a3 loci to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000029",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "a3-roots",
      title: "A3: a3 roots",
      promptMarkdown:
        "Use the a3 roots to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000030",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "a3-induction",
      title: "A3: a3 induction",
      promptMarkdown:
        "Use the a3 induction to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "a3-binomial",
      title: "A3: a3 binomial",
      promptMarkdown:
        "Use the a3 binomial to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "maple-sandbox",
      title: "A3: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000000641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000641",
      title: "A3.1-T A3 answer help",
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
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000642",
      title: "A3.1-T A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000643",
      title: "A3.1-T A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000644",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000644",
      title: "A3.1-T A3 answer help",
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
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000645",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000645",
      title: "A3.1-T A3 answer help",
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
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000651",
      title: "A3.1-D A3 answer help",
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
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000652",
      title: "A3.1-D A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000653",
      title: "A3.1-D A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000654",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000654",
      title: "A3.1-D A3 answer help",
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
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000655",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000655",
      title: "A3.1-D A3 answer help",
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
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000661",
      title: "A3.2-T A3 answer help",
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
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000662",
      title: "A3.2-T A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000663",
      title: "A3.2-T A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000664",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000664",
      title: "A3.2-T A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000665",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000665",
      title: "A3.2-T A3 answer help",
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
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000671",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000671",
      title: "A3.2-D A3 answer help",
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
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000672",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000672",
      title: "A3.2-D A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000673",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000673",
      title: "A3.2-D A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000674",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000674",
      title: "A3.2-D A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000675",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000675",
      title: "A3.2-D A3 answer help",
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
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000681",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000681",
      title: "A3.2-C A3 answer help",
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
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000682",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000682",
      title: "A3.2-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000683",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000683",
      title: "A3.2-C A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000684",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000684",
      title: "A3.2-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000685",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000685",
      title: "A3.2-C A3 answer help",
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
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000691",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000691",
      title: "A3.3-T A3 answer help",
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
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000692",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000692",
      title: "A3.3-T A3 answer help",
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
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000693",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000693",
      title: "A3.3-T A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000694",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000694",
      title: "A3.3-T A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000695",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000695",
      title: "A3.3-T A3 answer help",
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
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000701",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000701",
      title: "A3.3-H A3 answer help",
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
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000702",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000702",
      title: "A3.3-H A3 answer help",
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
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000711",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000711",
      title: "A3.3-C A3 answer help",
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
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000712",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000712",
      title: "A3.3-C A3 answer help",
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
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000713",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000713",
      title: "A3.3-C A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000714",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000714",
      title: "A3.3-C A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000715",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000715",
      title: "A3.3-C A3 answer help",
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
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000721",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000721",
      title: "A3.4-D A3 answer help",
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
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000722",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000722",
      title: "A3.4-D A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000723",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000723",
      title: "A3.4-D A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000724",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000724",
      title: "A3.4-D A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000725",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000725",
      title: "A3.4-D A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000731",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000731",
      title: "A3.4-H A3 answer help",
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
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000732",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000732",
      title: "A3.4-H A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000733",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000733",
      title: "A3.4-H A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000734",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000734",
      title: "A3.4-H A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000735",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000735",
      title: "A3.4-H A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000741",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000741",
      title: "A3.4-C A3 answer help",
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
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000742",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000742",
      title: "A3.4-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000743",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000743",
      title: "A3.4-C A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000744",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000744",
      title: "A3.4-C A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000745",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000745",
      title: "A3.4-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000751",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000751",
      title: "A3.5-T A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000752",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000752",
      title: "A3.5-T A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000753",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000753",
      title: "A3.5-T A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000754",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000754",
      title: "A3.5-T A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000755",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000755",
      title: "A3.5-T A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000761",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000761",
      title: "A3.5-D A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000762",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000762",
      title: "A3.5-D A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000763",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000763",
      title: "A3.5-D A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000764",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000764",
      title: "A3.5-D A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000765",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000765",
      title: "A3.5-D A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000771",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000771",
      title: "A3.5-C A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000772",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000772",
      title: "A3.5-C A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000773",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000773",
      title: "A3.5-C A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000774",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000774",
      title: "A3.5-C A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000775",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000775",
      title: "A3.5-C A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000781",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000781",
      title: "A3.6-D A3 answer help",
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
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000782",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000782",
      title: "A3.6-D A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000783",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000783",
      title: "A3.6-D A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000784",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000784",
      title: "A3.6-D A3 answer help",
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
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000785",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000785",
      title: "A3.6-D A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000791",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000791",
      title: "A3.6-C A3 answer help",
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
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000792",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000792",
      title: "A3.6-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000793",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000793",
      title: "A3.6-C A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000794",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000794",
      title: "A3.6-C A3 answer help",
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
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000795",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000795",
      title: "A3.6-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000801",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000801",
      title: "A3.7-H A3 answer help",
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
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000802",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000802",
      title: "A3.7-H A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000803",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000803",
      title: "A3.7-H A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000804",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000804",
      title: "A3.7-H A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000805",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000805",
      title: "A3.7-H A3 answer help",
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
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000811",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000811",
      title: "A3.7-C A3 answer help",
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
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000812",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000812",
      title: "A3.7-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000813",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000813",
      title: "A3.7-C A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000814",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000814",
      title: "A3.7-C A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000815",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000815",
      title: "A3.7-C A3 answer help",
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
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000821",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000821",
      title: "A3.8-A A3 answer help",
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
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000822",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000822",
      title: "A3.8-A A3 answer help",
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
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000823",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000823",
      title: "A3.8-A A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000831",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000831",
      title: "A3.8-C A3 answer help",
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
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000832",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000832",
      title: "A3.8-C A3 answer help",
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
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000833",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000833",
      title: "A3.8-C A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000834",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000834",
      title: "A3.8-C A3 answer help",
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
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000835",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000835",
      title: "A3.8-C A3 answer help",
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
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000841",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000841",
      title: "A3.9-A A3 answer help",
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
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000842",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000842",
      title: "A3.9-A A3 answer help",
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
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000843",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000843",
      title: "A3.9-A A3 answer help",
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
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000844",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000844",
      title: "A3.9-A A3 answer help",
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
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000845",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000845",
      title: "A3.9-A A3 answer help",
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
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000851",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000851",
      title: "A3.9-C A3 answer help",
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
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000852",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000852",
      title: "A3.9-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000853",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000853",
      title: "A3.9-C A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000854",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000854",
      title: "A3.9-C A3 answer help",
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
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000855",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000855",
      title: "A3.9-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000861",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000861",
      title: "A3.10-T A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000862",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000862",
      title: "A3.10-T A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000863",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000863",
      title: "A3.10-T A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000864",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000864",
      title: "A3.10-T A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000865",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000865",
      title: "A3.10-T A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000871",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000871",
      title: "A3.10-T A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000872",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000872",
      title: "A3.10-T A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000873",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000873",
      title: "A3.10-T A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000874",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000874",
      title: "A3.10-T A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000875",
      title: "A3.10-T A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000881",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000881",
      title: "A3.10-T A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000882",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000882",
      title: "A3.10-T A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000883",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000883",
      title: "A3.10-T A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000891",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000891",
      title: "A3.10-H A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000892",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000892",
      title: "A3.10-H A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000893",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000893",
      title: "A3.10-H A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000894",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000894",
      title: "A3.10-H A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000895",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000895",
      title: "A3.10-H A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000901",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000901",
      title: "A3.10-C A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000902",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000902",
      title: "A3.10-C A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000903",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000903",
      title: "A3.10-C A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000904",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000904",
      title: "A3.10-C A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000905",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000905",
      title: "A3.10-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000911",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000911",
      title: "A3.11-P A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000912",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000912",
      title: "A3.11-P A3 answer help",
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
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000921",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000921",
      title: "A3.11-C A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000922",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000922",
      title: "A3.11-C A3 answer help",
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
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000931",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000931",
      title: "A3.12-H A3 answer help",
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
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000932",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000932",
      title: "A3.12-H A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000941",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000941",
      title: "A3.12-C A3 answer help",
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
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000942",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000942",
      title: "A3.12-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000951",
      title: "A3.13-A A3 answer help",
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
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000952",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000952",
      title: "A3.13-A A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000953",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000953",
      title: "A3.13-A A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000961",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000961",
      title: "A3.P-Q A3 answer help",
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
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000962",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000962",
      title: "A3.P-Q A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000963",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000963",
      title: "A3.P-Q A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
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
    id: "00000008-0000-4000-8000-000000000003",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "a3-boss",
    title: "A3 Boss Fight: Complex Numbers",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000003",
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
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000004"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A3",
        note: "A3"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "A3.1-T#065",
      code: "A3.1-T",
      chapterCode: "A3",
      sectionCode: "A3.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000641",
        "00000007-0000-4000-8000-000000000642",
        "00000007-0000-4000-8000-000000000643",
        "00000007-0000-4000-8000-000000000644",
        "00000007-0000-4000-8000-000000000645"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a3-number-systems",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000641",
        "00000007-0000-4000-8000-000000000642",
        "00000007-0000-4000-8000-000000000643",
        "00000007-0000-4000-8000-000000000644",
        "00000007-0000-4000-8000-000000000645"
      ]
    },
    {
      leafKey: "A3.1-D#066",
      code: "A3.1-D",
      chapterCode: "A3",
      sectionCode: "A3.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000651",
        "00000007-0000-4000-8000-000000000652",
        "00000007-0000-4000-8000-000000000653",
        "00000007-0000-4000-8000-000000000654",
        "00000007-0000-4000-8000-000000000655"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a3-number-systems",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000651",
        "00000007-0000-4000-8000-000000000652",
        "00000007-0000-4000-8000-000000000653",
        "00000007-0000-4000-8000-000000000654",
        "00000007-0000-4000-8000-000000000655"
      ]
    },
    {
      leafKey: "A3.2-T#067",
      code: "A3.2-T",
      chapterCode: "A3",
      sectionCode: "A3.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000661",
        "00000007-0000-4000-8000-000000000662",
        "00000007-0000-4000-8000-000000000663",
        "00000007-0000-4000-8000-000000000664",
        "00000007-0000-4000-8000-000000000665"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a3-intro",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000661",
        "00000007-0000-4000-8000-000000000662",
        "00000007-0000-4000-8000-000000000663",
        "00000007-0000-4000-8000-000000000664",
        "00000007-0000-4000-8000-000000000665"
      ]
    },
    {
      leafKey: "A3.2-D#068",
      code: "A3.2-D",
      chapterCode: "A3",
      sectionCode: "A3.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000671",
        "00000007-0000-4000-8000-000000000672",
        "00000007-0000-4000-8000-000000000673",
        "00000007-0000-4000-8000-000000000674",
        "00000007-0000-4000-8000-000000000675"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a3-intro",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000671",
        "00000007-0000-4000-8000-000000000672",
        "00000007-0000-4000-8000-000000000673",
        "00000007-0000-4000-8000-000000000674",
        "00000007-0000-4000-8000-000000000675"
      ]
    },
    {
      leafKey: "A3.2-C#069",
      code: "A3.2-C",
      chapterCode: "A3",
      sectionCode: "A3.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000681",
        "00000007-0000-4000-8000-000000000682",
        "00000007-0000-4000-8000-000000000683",
        "00000007-0000-4000-8000-000000000684",
        "00000007-0000-4000-8000-000000000685"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a3-intro",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000681",
        "00000007-0000-4000-8000-000000000682",
        "00000007-0000-4000-8000-000000000683",
        "00000007-0000-4000-8000-000000000684",
        "00000007-0000-4000-8000-000000000685"
      ]
    },
    {
      leafKey: "A3.3-T#070",
      code: "A3.3-T",
      chapterCode: "A3",
      sectionCode: "A3.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000691",
        "00000007-0000-4000-8000-000000000692",
        "00000007-0000-4000-8000-000000000693",
        "00000007-0000-4000-8000-000000000694",
        "00000007-0000-4000-8000-000000000695"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a3-arithmetic",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000691",
        "00000007-0000-4000-8000-000000000692",
        "00000007-0000-4000-8000-000000000693",
        "00000007-0000-4000-8000-000000000695"
      ]
    },
    {
      leafKey: "A3.3-H#071",
      code: "A3.3-H",
      chapterCode: "A3",
      sectionCode: "A3.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000701",
        "00000007-0000-4000-8000-000000000702"
      ],
      questionKinds: ["free-form-latex", "free-form-latex"],
      questionCount: 2,
      widgetKey: "a3-arithmetic",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 2,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000701",
        "00000007-0000-4000-8000-000000000702"
      ]
    },
    {
      leafKey: "A3.3-C#072",
      code: "A3.3-C",
      chapterCode: "A3",
      sectionCode: "A3.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000711",
        "00000007-0000-4000-8000-000000000712",
        "00000007-0000-4000-8000-000000000713",
        "00000007-0000-4000-8000-000000000714",
        "00000007-0000-4000-8000-000000000715"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a3-arithmetic",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000711",
        "00000007-0000-4000-8000-000000000712",
        "00000007-0000-4000-8000-000000000713",
        "00000007-0000-4000-8000-000000000715"
      ]
    },
    {
      leafKey: "A3.4-D#073",
      code: "A3.4-D",
      chapterCode: "A3",
      sectionCode: "A3.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000721",
        "00000007-0000-4000-8000-000000000722",
        "00000007-0000-4000-8000-000000000723",
        "00000007-0000-4000-8000-000000000724",
        "00000007-0000-4000-8000-000000000725"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a3-conjugate",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000721",
        "00000007-0000-4000-8000-000000000722",
        "00000007-0000-4000-8000-000000000723",
        "00000007-0000-4000-8000-000000000725"
      ]
    },
    {
      leafKey: "A3.4-H#074",
      code: "A3.4-H",
      chapterCode: "A3",
      sectionCode: "A3.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000731",
        "00000007-0000-4000-8000-000000000732",
        "00000007-0000-4000-8000-000000000733",
        "00000007-0000-4000-8000-000000000734",
        "00000007-0000-4000-8000-000000000735"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a3-conjugate",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000731",
        "00000007-0000-4000-8000-000000000732",
        "00000007-0000-4000-8000-000000000733",
        "00000007-0000-4000-8000-000000000735"
      ]
    },
    {
      leafKey: "A3.4-C#075",
      code: "A3.4-C",
      chapterCode: "A3",
      sectionCode: "A3.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000741",
        "00000007-0000-4000-8000-000000000742",
        "00000007-0000-4000-8000-000000000743",
        "00000007-0000-4000-8000-000000000744",
        "00000007-0000-4000-8000-000000000745"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a3-conjugate",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000741",
        "00000007-0000-4000-8000-000000000742",
        "00000007-0000-4000-8000-000000000743",
        "00000007-0000-4000-8000-000000000745"
      ]
    },
    {
      leafKey: "A3.5-T#076",
      code: "A3.5-T",
      chapterCode: "A3",
      sectionCode: "A3.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000751",
        "00000007-0000-4000-8000-000000000752",
        "00000007-0000-4000-8000-000000000753",
        "00000007-0000-4000-8000-000000000754",
        "00000007-0000-4000-8000-000000000755"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a3-argand",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000751",
        "00000007-0000-4000-8000-000000000752",
        "00000007-0000-4000-8000-000000000753",
        "00000007-0000-4000-8000-000000000754",
        "00000007-0000-4000-8000-000000000755"
      ]
    },
    {
      leafKey: "A3.5-D#077",
      code: "A3.5-D",
      chapterCode: "A3",
      sectionCode: "A3.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000761",
        "00000007-0000-4000-8000-000000000762",
        "00000007-0000-4000-8000-000000000763",
        "00000007-0000-4000-8000-000000000764",
        "00000007-0000-4000-8000-000000000765"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a3-argand",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000761",
        "00000007-0000-4000-8000-000000000762",
        "00000007-0000-4000-8000-000000000763",
        "00000007-0000-4000-8000-000000000764",
        "00000007-0000-4000-8000-000000000765"
      ]
    },
    {
      leafKey: "A3.5-C#078",
      code: "A3.5-C",
      chapterCode: "A3",
      sectionCode: "A3.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000771",
        "00000007-0000-4000-8000-000000000772",
        "00000007-0000-4000-8000-000000000773",
        "00000007-0000-4000-8000-000000000774",
        "00000007-0000-4000-8000-000000000775"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a3-argand",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000771",
        "00000007-0000-4000-8000-000000000772",
        "00000007-0000-4000-8000-000000000773",
        "00000007-0000-4000-8000-000000000774",
        "00000007-0000-4000-8000-000000000775"
      ]
    },
    {
      leafKey: "A3.6-D#079",
      code: "A3.6-D",
      chapterCode: "A3",
      sectionCode: "A3.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000781",
        "00000007-0000-4000-8000-000000000782",
        "00000007-0000-4000-8000-000000000783",
        "00000007-0000-4000-8000-000000000784",
        "00000007-0000-4000-8000-000000000785"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a3-polar",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000781",
        "00000007-0000-4000-8000-000000000782",
        "00000007-0000-4000-8000-000000000783",
        "00000007-0000-4000-8000-000000000784",
        "00000007-0000-4000-8000-000000000785"
      ]
    },
    {
      leafKey: "A3.6-C#080",
      code: "A3.6-C",
      chapterCode: "A3",
      sectionCode: "A3.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000791",
        "00000007-0000-4000-8000-000000000792",
        "00000007-0000-4000-8000-000000000793",
        "00000007-0000-4000-8000-000000000794",
        "00000007-0000-4000-8000-000000000795"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a3-polar",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000791",
        "00000007-0000-4000-8000-000000000792",
        "00000007-0000-4000-8000-000000000793",
        "00000007-0000-4000-8000-000000000794",
        "00000007-0000-4000-8000-000000000795"
      ]
    },
    {
      leafKey: "A3.7-H#081",
      code: "A3.7-H",
      chapterCode: "A3",
      sectionCode: "A3.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000801",
        "00000007-0000-4000-8000-000000000802",
        "00000007-0000-4000-8000-000000000803",
        "00000007-0000-4000-8000-000000000804",
        "00000007-0000-4000-8000-000000000805"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a3-powers",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000801",
        "00000007-0000-4000-8000-000000000802",
        "00000007-0000-4000-8000-000000000803",
        "00000007-0000-4000-8000-000000000805"
      ]
    },
    {
      leafKey: "A3.7-C#082",
      code: "A3.7-C",
      chapterCode: "A3",
      sectionCode: "A3.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000811",
        "00000007-0000-4000-8000-000000000812",
        "00000007-0000-4000-8000-000000000813",
        "00000007-0000-4000-8000-000000000814",
        "00000007-0000-4000-8000-000000000815"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a3-powers",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000811",
        "00000007-0000-4000-8000-000000000812",
        "00000007-0000-4000-8000-000000000813",
        "00000007-0000-4000-8000-000000000815"
      ]
    },
    {
      leafKey: "A3.8-A#083",
      code: "A3.8-A",
      chapterCode: "A3",
      sectionCode: "A3.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000821",
        "00000007-0000-4000-8000-000000000822",
        "00000007-0000-4000-8000-000000000823"
      ],
      questionKinds: ["free-form-latex", "free-form-latex", "mcq"],
      questionCount: 3,
      widgetKey: "a3-trig",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000821",
        "00000007-0000-4000-8000-000000000822",
        "00000007-0000-4000-8000-000000000823"
      ]
    },
    {
      leafKey: "A3.8-C#084",
      code: "A3.8-C",
      chapterCode: "A3",
      sectionCode: "A3.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000831",
        "00000007-0000-4000-8000-000000000832",
        "00000007-0000-4000-8000-000000000833",
        "00000007-0000-4000-8000-000000000834",
        "00000007-0000-4000-8000-000000000835"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a3-trig",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000831",
        "00000007-0000-4000-8000-000000000832",
        "00000007-0000-4000-8000-000000000833",
        "00000007-0000-4000-8000-000000000834",
        "00000007-0000-4000-8000-000000000835"
      ]
    },
    {
      leafKey: "A3.9-A#085",
      code: "A3.9-A",
      chapterCode: "A3",
      sectionCode: "A3.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000841",
        "00000007-0000-4000-8000-000000000842",
        "00000007-0000-4000-8000-000000000843",
        "00000007-0000-4000-8000-000000000844",
        "00000007-0000-4000-8000-000000000845"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a3-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000841",
        "00000007-0000-4000-8000-000000000842",
        "00000007-0000-4000-8000-000000000843",
        "00000007-0000-4000-8000-000000000844",
        "00000007-0000-4000-8000-000000000845"
      ]
    },
    {
      leafKey: "A3.9-C#086",
      code: "A3.9-C",
      chapterCode: "A3",
      sectionCode: "A3.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000851",
        "00000007-0000-4000-8000-000000000852",
        "00000007-0000-4000-8000-000000000853",
        "00000007-0000-4000-8000-000000000854",
        "00000007-0000-4000-8000-000000000855"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a3-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000851",
        "00000007-0000-4000-8000-000000000852",
        "00000007-0000-4000-8000-000000000853",
        "00000007-0000-4000-8000-000000000854",
        "00000007-0000-4000-8000-000000000855"
      ]
    },
    {
      leafKey: "A3.10-T#087",
      code: "A3.10-T",
      chapterCode: "A3",
      sectionCode: "A3.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000861",
        "00000007-0000-4000-8000-000000000862",
        "00000007-0000-4000-8000-000000000863",
        "00000007-0000-4000-8000-000000000864",
        "00000007-0000-4000-8000-000000000865"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a3-roots",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000861",
        "00000007-0000-4000-8000-000000000862",
        "00000007-0000-4000-8000-000000000863",
        "00000007-0000-4000-8000-000000000865"
      ]
    },
    {
      leafKey: "A3.10-T#088",
      code: "A3.10-T",
      chapterCode: "A3",
      sectionCode: "A3.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000871",
        "00000007-0000-4000-8000-000000000872",
        "00000007-0000-4000-8000-000000000873",
        "00000007-0000-4000-8000-000000000874",
        "00000007-0000-4000-8000-000000000875"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a3-roots",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000871",
        "00000007-0000-4000-8000-000000000872",
        "00000007-0000-4000-8000-000000000873",
        "00000007-0000-4000-8000-000000000875"
      ]
    },
    {
      leafKey: "A3.10-T#089",
      code: "A3.10-T",
      chapterCode: "A3",
      sectionCode: "A3.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000881",
        "00000007-0000-4000-8000-000000000882",
        "00000007-0000-4000-8000-000000000883"
      ],
      questionKinds: ["free-form-latex", "free-form-latex", "mcq"],
      questionCount: 3,
      widgetKey: "a3-roots",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000881",
        "00000007-0000-4000-8000-000000000882",
        "00000007-0000-4000-8000-000000000883"
      ]
    },
    {
      leafKey: "A3.10-H#090",
      code: "A3.10-H",
      chapterCode: "A3",
      sectionCode: "A3.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000891",
        "00000007-0000-4000-8000-000000000892",
        "00000007-0000-4000-8000-000000000893",
        "00000007-0000-4000-8000-000000000894",
        "00000007-0000-4000-8000-000000000895"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a3-roots",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000891",
        "00000007-0000-4000-8000-000000000892",
        "00000007-0000-4000-8000-000000000893",
        "00000007-0000-4000-8000-000000000895"
      ]
    },
    {
      leafKey: "A3.10-C#091",
      code: "A3.10-C",
      chapterCode: "A3",
      sectionCode: "A3.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000901",
        "00000007-0000-4000-8000-000000000902",
        "00000007-0000-4000-8000-000000000903",
        "00000007-0000-4000-8000-000000000904",
        "00000007-0000-4000-8000-000000000905"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a3-roots",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000901",
        "00000007-0000-4000-8000-000000000902",
        "00000007-0000-4000-8000-000000000903",
        "00000007-0000-4000-8000-000000000905"
      ]
    },
    {
      leafKey: "A3.11-P#092",
      code: "A3.11-P",
      chapterCode: "A3",
      sectionCode: "A3.11",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000911",
        "00000007-0000-4000-8000-000000000912"
      ],
      questionKinds: ["step-derivation", "free-form-latex"],
      questionCount: 2,
      widgetKey: "a3-induction",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 2,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: ["00000007-0000-4000-8000-000000000912"]
    },
    {
      leafKey: "A3.11-C#093",
      code: "A3.11-C",
      chapterCode: "A3",
      sectionCode: "A3.11",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000921",
        "00000007-0000-4000-8000-000000000922"
      ],
      questionKinds: ["step-derivation", "free-form-latex"],
      questionCount: 2,
      widgetKey: "a3-induction",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 2,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: ["00000007-0000-4000-8000-000000000922"]
    },
    {
      leafKey: "A3.12-H#094",
      code: "A3.12-H",
      chapterCode: "A3",
      sectionCode: "A3.12",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000931",
        "00000007-0000-4000-8000-000000000932"
      ],
      questionKinds: ["free-form-latex", "numeric"],
      questionCount: 2,
      widgetKey: "a3-binomial",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 2,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000931",
        "00000007-0000-4000-8000-000000000932"
      ]
    },
    {
      leafKey: "A3.12-C#095",
      code: "A3.12-C",
      chapterCode: "A3",
      sectionCode: "A3.12",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000941",
        "00000007-0000-4000-8000-000000000942"
      ],
      questionKinds: ["free-form-latex", "numeric"],
      questionCount: 2,
      widgetKey: "a3-binomial",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 2,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000941",
        "00000007-0000-4000-8000-000000000942"
      ]
    },
    {
      leafKey: "A3.13-A#096",
      code: "A3.13-A",
      chapterCode: "A3",
      sectionCode: "A3.13",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000951",
        "00000007-0000-4000-8000-000000000952",
        "00000007-0000-4000-8000-000000000953"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000951",
        "00000007-0000-4000-8000-000000000952",
        "00000007-0000-4000-8000-000000000953"
      ]
    },
    {
      leafKey: "A3.P-Q#097",
      code: "A3.P-Q",
      chapterCode: "A3",
      sectionCode: "A3.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000961",
        "00000007-0000-4000-8000-000000000962",
        "00000007-0000-4000-8000-000000000963"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000961",
        "00000007-0000-4000-8000-000000000962",
        "00000007-0000-4000-8000-000000000963"
      ]
    }
  ]
};
