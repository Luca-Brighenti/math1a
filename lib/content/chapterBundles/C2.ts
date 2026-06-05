import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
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
  topic: {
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
  subLessons: [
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
    }
  ],
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000166",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.1-D",
      title: "Definitions: limit as x tends to infinity",
      order: 166,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001651",
        "00000007-0000-4000-8000-000000001652",
        "00000007-0000-4000-8000-000000001653",
        "00000007-0000-4000-8000-000000001654",
        "00000007-0000-4000-8000-000000001655"
      ],
      lessonMarkdown:
        "What this means:\nA limit at infinity is not about reaching a destination.\n\nIt is about finding a system's permanent steady state.\n\nAs the input $x$ grows large, the small, fast-changing parts of $f(x)$ fade out, and only the dominant term that controls its long-run value is left.\n\n$$\\lim_{x\\to\\infty}f(x)=L$$\n\nmeans the values of $f(x)$ settle as close as you like to the steady-state level $L$.\n\nTo evaluate an unbounded limit, type the target as `infinity` or `-infinity` with absolutely no spaces.\n\nThis is how engineers read the long-run behaviour of a system once its start-up transients have decayed away.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000167",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.1-T",
      title: "Subtopic: basic rules for limits at infinity",
      order: 167,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001661",
        "00000007-0000-4000-8000-000000001662",
        "00000007-0000-4000-8000-000000001663",
        "00000007-0000-4000-8000-000000001664",
        "00000007-0000-4000-8000-000000001665"
      ],
      lessonMarkdown:
        "What this means:\nLimit laws at infinity let you combine already-known finite limits. If\n\n$$\\lim_{x\\to\\infty}f(x)=L\\qquad\\text{and}\\qquad\\lim_{x\\to\\infty}g(x)=M,$$\n\nthen sums, differences, scalar multiples, and products behave as expected. Quotients also work when the denominator limit is non-zero:\n\n$$\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=\\frac{L}{M}\\quad(M\\ne0).$$\n\nThe trap is applying these rules before removing an indeterminate form.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000168",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.1-T",
      title: "Subtopic: the pinching theorem at infinity",
      order: 168,
      contentType: "theorem",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001671",
        "00000007-0000-4000-8000-000000001672",
        "00000007-0000-4000-8000-000000001673",
        "00000007-0000-4000-8000-000000001674",
        "00000007-0000-4000-8000-000000001675"
      ],
      lessonMarkdown:
        "What this means:\nThe pinching theorem is used when a function is hard to evaluate directly but can be trapped between two simpler functions. If eventually\n\n$$g(x)\\le f(x)\\le h(x)$$\n\nand\n\n$$\\lim_{x\\to\\infty}g(x)=\\lim_{x\\to\\infty}h(x)=L,$$\n\nthen $\\lim_{x\\to\\infty}f(x)=L$. The word eventually matters: the inequalities only need to hold for all sufficiently large $x$.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000169",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.1-T",
      title:
        "Subtopic: limits of the form f(x)/g(x), especially rational-function growth comparisons",
      order: 169,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001681",
        "00000007-0000-4000-8000-000000001682",
        "00000007-0000-4000-8000-000000001683",
        "00000007-0000-4000-8000-000000001684",
        "00000007-0000-4000-8000-000000001685"
      ],
      lessonMarkdown:
        "What this means:\nFor rational functions at infinity, compare the highest powers of $x$. Divide numerator and denominator by the highest power in the denominator. If the numerator has lower degree, the limit is $0$. If the degrees are equal, the limit is the ratio of leading coefficients. If the numerator has higher degree, the function usually diverges instead of approaching a finite number.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000170",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.1-T",
      title:
        "Subtopic: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods",
      order: 170,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001691",
        "00000007-0000-4000-8000-000000001692",
        "00000007-0000-4000-8000-000000001693",
        "00000007-0000-4000-8000-000000001694",
        "00000007-0000-4000-8000-000000001695"
      ],
      lessonMarkdown:
        "What this means:\nDifferences such as $\\infty-\\infty$ are indeterminate. The usual C2 move is to transform the expression before taking the limit. For square-root differences, multiply by the conjugate:\n\n$$\\sqrt{x^2+x}-x=\\frac{(x^2+x)-x^2}{\\sqrt{x^2+x}+x}=\\frac{x}{\\sqrt{x^2+x}+x}.$$\n\nAfter the transformation, divide by the dominant power of $x$.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.1-T",
      title:
        "Subtopic: indeterminate forms and how to transform them before evaluation",
      order: 171,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001701",
        "00000007-0000-4000-8000-000000001702",
        "00000007-0000-4000-8000-000000001703",
        "00000007-0000-4000-8000-000000001704",
        "00000007-0000-4000-8000-000000001705"
      ],
      lessonMarkdown:
        "What this means:\nAn indeterminate form is a warning that the limit laws do not yet decide the answer. Common forms in C2 include\n\n$$\\frac{\\infty}{\\infty},\\qquad \\infty-\\infty,\\qquad \\frac00.$$\n\nThey do not all mean the same answer. They mean the expression must be simplified, compared, rationalised, factored, or squeezed before evaluation.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.1-H",
      title: "Theorem/proposition family: basic limit rules",
      order: 172,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001711",
        "00000007-0000-4000-8000-000000001712",
        "00000007-0000-4000-8000-000000001713",
        "00000007-0000-4000-8000-000000001714",
        "00000007-0000-4000-8000-000000001715"
      ],
      lessonMarkdown:
        "What this means:\nThe C2 theorem toolkit at infinity has two roles. Limit laws combine functions whose limits are already known. The pinching theorem proves a limit by trapping a function between two functions with the same limit. Indeterminate-form work sits before these theorems: transform the expression until the theorem hypotheses are actually available.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.1-C",
      title: "Worked examples: limits of rational functions",
      order: 173,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001721",
        "00000007-0000-4000-8000-000000001722",
        "00000007-0000-4000-8000-000000001723",
        "00000007-0000-4000-8000-000000001724",
        "00000007-0000-4000-8000-000000001725"
      ],
      lessonMarkdown:
        "What this means:\nMost C2 infinity-limit computations fall into one of three exam patterns: compare dominant powers, rationalise a difference, or apply the pinching theorem. A clean solution names the pattern first, then performs the algebra that makes the limit law valid.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.2-D",
      title:
        "Definition: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers",
      order: 174,
      contentType: "definition",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001731",
        "00000007-0000-4000-8000-000000001732",
        "00000007-0000-4000-8000-000000001733",
        "00000007-0000-4000-8000-000000001734",
        "00000007-0000-4000-8000-000000001735"
      ],
      lessonMarkdown:
        "What this means:\nFormal limit proofs are just manufacturing tolerance contracts.\n\nEpsilon is the strict error margin your customer demands on the final product.\n\nThe threshold $M$ is the input cut-off you calibrate to: pick it far enough out and every later input stays in spec.\n\nCalibrate it correctly and the system can never breach the customer's accepted error threshold.\n\n$$\\forall\\epsilon>0\\ \\exists M\\ \\text{such that}\\ x>M\\Rightarrow|f(x)-L|<\\epsilon.$$\n\nThe contract reads in that order — the customer names $\\epsilon$ first, then you find a threshold that honours it.\n\nWhen you type the conditions, use the exact comparison operators `<`, `>`, `<=`, `>=`, and wrap distances in `abs(...)` for absolute-value boundaries.\n\nThis is the same discipline as holding a machined part inside its quality-control tolerance band.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.2-C",
      title: "Worked examples: interpret epsilon/M bands geometrically",
      order: 175,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001741",
        "00000007-0000-4000-8000-000000001742",
        "00000007-0000-4000-8000-000000001743",
        "00000007-0000-4000-8000-000000001744",
        "00000007-0000-4000-8000-000000001745"
      ],
      lessonMarkdown:
        "What this means:\nThe inequality\n\n$$|f(x)-L|<\\epsilon$$\n\nmeans the graph lies inside the horizontal strip\n\n$$L-\\epsilon<f(x)<L+\\epsilon.$$\n\nThe definition asks for a vertical strip target first, then a horizontal threshold $M$ that makes the right-hand tail of the graph stay inside that target.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000176",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.3-P",
      title: "Proof topic: proving that lim f(x)=L using the limit definition",
      order: 176,
      contentType: "proof",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001751",
        "00000007-0000-4000-8000-000000001752",
        "00000007-0000-4000-8000-000000001753"
      ],
      lessonMarkdown:
        "What this means:\nA limit proof is you signing the tolerance contract and proving you can meet it.\n\nEpsilon is the error margin the customer hands you; you do not get to choose it.\n\nYour job is to calibrate the input safety-zone — the threshold — that guarantees the output never breaches that margin.\n\n$$|f(x)-L|<\\epsilon.$$\n\nWork it backwards first: start from the demanded inequality and reduce it to a plain condition on the input.\n\nThen present it forwards — let $\\epsilon>0$ be given, name the threshold, and show the margin always holds.\n\nType every comparison with the exact operators `<`, `>`, `<=`, `>=`, and format distance bounds as `abs(...)`.\n\nThat is precisely how an engineer certifies a process will stay inside spec for every part it produces.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000177",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.3-C",
      title:
        "Worked examples: construct epsilon/M proofs for rational and reciprocal functions",
      order: 177,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001761",
        "00000007-0000-4000-8000-000000001762",
        "00000007-0000-4000-8000-000000001763",
        "00000007-0000-4000-8000-000000001764",
        "00000007-0000-4000-8000-000000001765"
      ],
      lessonMarkdown:
        "What this means:\nFor rational or reciprocal functions, choose $M$ large enough to make every denominator estimate legal. It is common to use a maximum such as\n\n$$M=\\max\\{1,1/\\epsilon\\}$$\n\nso the proof can say both $x>1$ and $x>1/\\epsilon$ when needed.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000178",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.4-P",
      title: "Proof topic: MATH1141-only proofs of limit laws",
      order: 178,
      contentType: "proof",
      interactivityCandidate: "step-fill",
      priority: 3,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001771",
        "00000007-0000-4000-8000-000000001772"
      ],
      lessonMarkdown:
        "What this means:\nPicture tracking a chaotic, highly erratic signal wave through a narrow canyon.\n\nThe squeeze theorem traps that unpredictable signal between two unyielding guide rails.\n\nA rigid concrete ceiling function sits above it, and a solid floor function sits below it.\n\nWhen those two outer boundaries compress together and pinch at a single doorway, the trapped signal has no structural choice.\n\nIt is forced through that exact same coordinate gate.\n\n$$g(x)\\le f(x)\\le h(x),\\quad \\lim g=\\lim h=L\\ \\Rightarrow\\ \\lim f=L.$$\n\nWhen you type a squeezed expression, keep the algebra parser-safe — use an explicit `*` for every multiplication and write square roots as `sqrt(...)`.\n\nFormat the bounding constraints cleanly with `<=` and `>=` so the inequality chain reads correctly.\n\nThis trapping idea is useful whenever a quantity is hard to compute directly but easy to bound above and below by two simpler quantities that meet at the same value.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000179",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.4-H",
      title:
        "Theorems: sum, difference, scalar multiple, product, quotient, and order-preserving limit laws",
      order: 179,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001781",
        "00000007-0000-4000-8000-000000001782",
        "00000007-0000-4000-8000-000000001783"
      ],
      lessonMarkdown:
        "What this means:\nThe theorem family includes sum, difference, scalar multiple, product, quotient, and order-preserving laws. The quotient law requires the denominator limit to be non-zero. The order law says that if $f(x)\\le g(x)$ eventually and both limits exist, then the limiting values keep the same order.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000180",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.5-D",
      title: "Definitions: left-hand limit",
      order: 180,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001791",
        "00000007-0000-4000-8000-000000001792",
        "00000007-0000-4000-8000-000000001793",
        "00000007-0000-4000-8000-000000001794",
        "00000007-0000-4000-8000-000000001795"
      ],
      lessonMarkdown:
        "What this means:\nAn indeterminate form like 0/0 is an unresolved drag race.\n\nThe numerator is trying to collapse the system to zero while the denominator is trying to blow it wide open.\n\nTo resolve it, you inspect the bridge joints of the function.\n\nThe path approaching from the left hemisphere and the path approaching from the right hemisphere must target the exact same height.\n\n$$\\lim_{x\\to a}f(x)=L\\iff \\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x).$$\n\nIf the two approaches miss each other, the bridge snaps — a step-discontinuity opens at the joint.\n\nDeclare the directional approach explicitly, and output the raw word `undefined` when the left and right trajectories fail to match.\n\nThis is exactly how engineers test a structural joint or a switching circuit for a clean, continuous connection.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.5-T",
      title: "Subtopic: left-hand, right-hand and two-sided limits",
      order: 181,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001801",
        "00000007-0000-4000-8000-000000001802",
        "00000007-0000-4000-8000-000000001803",
        "00000007-0000-4000-8000-000000001804",
        "00000007-0000-4000-8000-000000001805"
      ],
      lessonMarkdown:
        "What this means:\nOne-sided notation records the direction of approach. The symbol $x\\to a^-$ means values less than $a$ approach $a$; $x\\to a^+$ means values greater than $a$ approach $a$. A two-sided limit can only be claimed after both sides have been checked.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.5-T",
      title: "Subtopic: limits and continuous functions",
      order: 182,
      contentType: "theorem",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001811",
        "00000007-0000-4000-8000-000000001812",
        "00000007-0000-4000-8000-000000001813",
        "00000007-0000-4000-8000-000000001814",
        "00000007-0000-4000-8000-000000001815"
      ],
      lessonMarkdown:
        "What this means:\nFor a continuous function, limits can be evaluated by substitution:\n\n$$\\lim_{x\\to a}f(x)=f(a).$$\n\nPolynomials are continuous everywhere, and rational functions are continuous where their denominators are non-zero. This rule is powerful only after the function is known to be continuous at the point.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.5-T",
      title: "Subtopic: rules for limits at a point",
      order: 183,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001821",
        "00000007-0000-4000-8000-000000001822",
        "00000007-0000-4000-8000-000000001823",
        "00000007-0000-4000-8000-000000001824",
        "00000007-0000-4000-8000-000000001825"
      ],
      lessonMarkdown:
        "What this means:\nPointwise limit laws mirror the rules at infinity. Once $f(x)\\to L$ and $g(x)\\to M$ as $x\\to a$, you can combine them using sums, differences, scalar multiples, products, and quotients when $M\\ne0$. The main exam trap is using the quotient rule when the denominator limit is zero.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.5-H",
      title: "Theorems/proposition family: pointwise limit rules",
      order: 184,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001831",
        "00000007-0000-4000-8000-000000001832",
        "00000007-0000-4000-8000-000000001833",
        "00000007-0000-4000-8000-000000001834",
        "00000007-0000-4000-8000-000000001835"
      ],
      lessonMarkdown:
        "What this means:\nThe pointwise theorem family includes algebraic limit laws, continuous-function substitution, continuous composition, and the pinching theorem. Composition needs the outside function to be continuous at the limiting value. Pinching works near $a$ when the inequalities hold for $x$ sufficiently close to $a$.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.5-C",
      title: "Worked examples: evaluate point limits",
      order: 185,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001841",
        "00000007-0000-4000-8000-000000001842",
        "00000007-0000-4000-8000-000000001843",
        "00000007-0000-4000-8000-000000001844",
        "00000007-0000-4000-8000-000000001845"
      ],
      lessonMarkdown:
        "What this means:\nPoint-limit examples often involve substitution, one-sided comparison, cancellation of a removable factor, or pinching. When a formula is undefined at the target point, simplify only for nearby $x$, keep the excluded point in mind, and then take the limit.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000186",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.6-A",
      title: "Application: Maple limit syntax and graph-supported limit exploration",
      order: 186,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001851",
        "00000007-0000-4000-8000-000000001852",
        "00000007-0000-4000-8000-000000001853"
      ],
      lessonMarkdown:
        "What this means:\nThe Maple limit engine is a rigid execution terminal.\n\nIt does not guess your intent.\n\nYou must explicitly tell the engine which variable is moving.\n\nYou must state where that variable is targeting.\n\nAnd you must say whether the approach is restricted to one directional hemisphere.\n\n$$\\texttt{limit}(f(x),x=a)\\quad\\text{and}\\quad \\texttt{limit}(f(x),x=a,\\texttt{left}).$$\n\nType the target as `infinity` for an unbounded limit, and add `left` or `right` to lock the approach to one side.\n\nThis is the same precision that lets engineers automate limit and stability checks inside symbolic scripting tools.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000187",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C2.P-Q",
      title:
        "Practice categories: limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit ...",
      order: 187,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001861",
        "00000007-0000-4000-8000-000000001862",
        "00000007-0000-4000-8000-000000001863"
      ],
      lessonMarkdown:
        "What this means:\nReal engineering limits do not happen in isolation.\n\nChapter 2 practice is a capstone synthesis space.\n\nSteady-state asymptotes, structural tolerance proofs, and piecewise bridge joints all collide here.\n\nTogether they evaluate the absolute stability of a complex system.\n\n$$\\text{form}\\to\\text{method}\\to\\text{hypotheses}\\to\\text{answer}.$$\n\nName the form first — infinity limit, point limit, one-sided limit, indeterminate form, or proof — then pick the matching method.\n\nKeep your terminal entries exact: `infinity` with no spaces, `abs(...)` for distances, `<=` and `>=` for bounds, and `undefined` when a limit genuinely breaks.\n\nThis is how an engineer maps the full operational envelope of a system before signing off on it.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000166",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      inventoryCode: "C2.1-D",
      kind: "definition",
      title: "C2.1 Limits at Infinity and Large-x Behaviour",
      bodyMarkdown:
        "What this means:\nA limit at infinity is not about reaching a destination.\n\nIt is about finding a system's permanent steady state.\n\nAs the input $x$ grows large, the small, fast-changing parts of $f(x)$ fade out, and only the dominant term that controls its long-run value is left.\n\n$$\\lim_{x\\to\\infty}f(x)=L$$\n\nmeans the values of $f(x)$ settle as close as you like to the steady-state level $L$.\n\nTo evaluate an unbounded limit, type the target as `infinity` or `-infinity` with absolutely no spaces.\n\nThis is how engineers read the long-run behaviour of a system once its start-up transients have decayed away.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine a wobbly toy car that shakes a lot when you switch it on, but after rolling for a long time it just cruises at one steady speed. A limit at infinity asks: as $x$ gets bigger and bigger forever, what single value does $f(x)$ settle down to? We write $\\lim_{x\\to\\infty}f(x)=L$, meaning the outputs get and stay as close as you like to the steady level $L$. It is about the long-run cruising value, not about ever 'arriving' at infinity.\n\nWhy this matters:\nIt tells you the eventual behaviour of a process once the early wobbles fade, which is exactly what horizontal asymptotes and long-run predictions are built on.",
      bodyLatex: "\\lim_{x\\to\\infty}f(x)=L",
      visualDirective:
        "Drag the tracking node far out along the horizontal timeline. Watch the HUD auto-scale, showing how the chaotic initial oscillations flatten out as the system locks onto its permanent steady-state cruise altitude.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-limit-infinity",
      questionIds: [
        "00000007-0000-4000-8000-000000001651",
        "00000007-0000-4000-8000-000000001652",
        "00000007-0000-4000-8000-000000001653",
        "00000007-0000-4000-8000-000000001654",
        "00000007-0000-4000-8000-000000001655"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000167",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      inventoryCode: "C2.1-T",
      kind: "theorem",
      title: "C2.1 Basic Rules for Limits at Infinity",
      bodyMarkdown:
        "What this means:\nLimit laws at infinity let you combine already-known finite limits. If\n\n$$\\lim_{x\\to\\infty}f(x)=L\\qquad\\text{and}\\qquad\\lim_{x\\to\\infty}g(x)=M,$$\n\nthen sums, differences, scalar multiples, and products behave as expected. Quotients also work when the denominator limit is non-zero:\n\n$$\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=\\frac{L}{M}\\quad(M\\ne0).$$\n\nThe trap is applying these rules before removing an indeterminate form.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine a wobbly toy car that shakes a lot when you switch it on, but after rolling for a long time it just cruises at one steady speed. A limit at infinity asks: as $x$ gets bigger and bigger forever, what single value does $f(x)$ settle down to? We write $\\lim_{x\\to\\infty}f(x)=L$, meaning the outputs get and stay as close as you like to the steady level $L$. It is about the long-run cruising value, not about ever 'arriving' at infinity.\n\nWhy this matters:\nIt tells you the eventual behaviour of a process once the early wobbles fade, which is exactly what horizontal asymptotes and long-run predictions are built on.",
      bodyLatex:
        "\\lim_{x\\to\\infty}(f(x)+g(x))=\\lim_{x\\to\\infty}f(x)+\\lim_{x\\to\\infty}g(x)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-limit-infinity",
      questionIds: [
        "00000007-0000-4000-8000-000000001661",
        "00000007-0000-4000-8000-000000001662",
        "00000007-0000-4000-8000-000000001663",
        "00000007-0000-4000-8000-000000001664",
        "00000007-0000-4000-8000-000000001665"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000168",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      inventoryCode: "C2.1-T",
      kind: "theorem",
      title: "C2.1 Pinching Theorem at Infinity",
      bodyMarkdown:
        "What this means:\nThe pinching theorem is used when a function is hard to evaluate directly but can be trapped between two simpler functions. If eventually\n\n$$g(x)\\le f(x)\\le h(x)$$\n\nand\n\n$$\\lim_{x\\to\\infty}g(x)=\\lim_{x\\to\\infty}h(x)=L,$$\n\nthen $\\lim_{x\\to\\infty}f(x)=L$. The word eventually matters: the inequalities only need to hold for all sufficiently large $x$.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine a wobbly toy car that shakes a lot when you switch it on, but after rolling for a long time it just cruises at one steady speed. A limit at infinity asks: as $x$ gets bigger and bigger forever, what single value does $f(x)$ settle down to? We write $\\lim_{x\\to\\infty}f(x)=L$, meaning the outputs get and stay as close as you like to the steady level $L$. It is about the long-run cruising value, not about ever 'arriving' at infinity.\n\nWhy this matters:\nIt tells you the eventual behaviour of a process once the early wobbles fade, which is exactly what horizontal asymptotes and long-run predictions are built on.",
      bodyLatex:
        "g(x)\\le f(x)\\le h(x),\\quad \\lim_{x\\to\\infty}g(x)=\\lim_{x\\to\\infty}h(x)=L",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-limit-infinity",
      questionIds: [
        "00000007-0000-4000-8000-000000001671",
        "00000007-0000-4000-8000-000000001672",
        "00000007-0000-4000-8000-000000001673",
        "00000007-0000-4000-8000-000000001674",
        "00000007-0000-4000-8000-000000001675"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000169",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      inventoryCode: "C2.1-T",
      kind: "computation",
      title: "C2.1 Rational Growth Comparisons",
      bodyMarkdown:
        "What this means:\nFor rational functions at infinity, compare the highest powers of $x$. Divide numerator and denominator by the highest power in the denominator. If the numerator has lower degree, the limit is $0$. If the degrees are equal, the limit is the ratio of leading coefficients. If the numerator has higher degree, the function usually diverges instead of approaching a finite number.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine a wobbly toy car that shakes a lot when you switch it on, but after rolling for a long time it just cruises at one steady speed. A limit at infinity asks: as $x$ gets bigger and bigger forever, what single value does $f(x)$ settle down to? We write $\\lim_{x\\to\\infty}f(x)=L$, meaning the outputs get and stay as close as you like to the steady level $L$. It is about the long-run cruising value, not about ever 'arriving' at infinity.\n\nWhy this matters:\nIt tells you the eventual behaviour of a process once the early wobbles fade, which is exactly what horizontal asymptotes and long-run predictions are built on.",
      bodyLatex: "\\lim_{x\\to\\infty}\\frac{a_nx^n+\\cdots}{b_mx^m+\\cdots}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-limit-infinity",
      questionIds: [
        "00000007-0000-4000-8000-000000001681",
        "00000007-0000-4000-8000-000000001682",
        "00000007-0000-4000-8000-000000001683",
        "00000007-0000-4000-8000-000000001684",
        "00000007-0000-4000-8000-000000001685"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000170",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      inventoryCode: "C2.1-T",
      kind: "computation",
      title: "C2.1 Difference Forms and Rationalisation",
      bodyMarkdown:
        "What this means:\nDifferences such as $\\infty-\\infty$ are indeterminate. The usual C2 move is to transform the expression before taking the limit. For square-root differences, multiply by the conjugate:\n\n$$\\sqrt{x^2+x}-x=\\frac{(x^2+x)-x^2}{\\sqrt{x^2+x}+x}=\\frac{x}{\\sqrt{x^2+x}+x}.$$\n\nAfter the transformation, divide by the dominant power of $x$.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine a wobbly toy car that shakes a lot when you switch it on, but after rolling for a long time it just cruises at one steady speed. A limit at infinity asks: as $x$ gets bigger and bigger forever, what single value does $f(x)$ settle down to? We write $\\lim_{x\\to\\infty}f(x)=L$, meaning the outputs get and stay as close as you like to the steady level $L$. It is about the long-run cruising value, not about ever 'arriving' at infinity.\n\nWhy this matters:\nIt tells you the eventual behaviour of a process once the early wobbles fade, which is exactly what horizontal asymptotes and long-run predictions are built on.",
      bodyLatex: "\\sqrt{x^2+x}-x",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-limit-infinity",
      questionIds: [
        "00000007-0000-4000-8000-000000001691",
        "00000007-0000-4000-8000-000000001692",
        "00000007-0000-4000-8000-000000001693",
        "00000007-0000-4000-8000-000000001694",
        "00000007-0000-4000-8000-000000001695"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      inventoryCode: "C2.1-T",
      kind: "definition",
      title: "C2.1 Indeterminate Forms",
      bodyMarkdown:
        "What this means:\nAn indeterminate form is a warning that the limit laws do not yet decide the answer. Common forms in C2 include\n\n$$\\frac{\\infty}{\\infty},\\qquad \\infty-\\infty,\\qquad \\frac00.$$\n\nThey do not all mean the same answer. They mean the expression must be simplified, compared, rationalised, factored, or squeezed before evaluation.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine a wobbly toy car that shakes a lot when you switch it on, but after rolling for a long time it just cruises at one steady speed. A limit at infinity asks: as $x$ gets bigger and bigger forever, what single value does $f(x)$ settle down to? We write $\\lim_{x\\to\\infty}f(x)=L$, meaning the outputs get and stay as close as you like to the steady level $L$. It is about the long-run cruising value, not about ever 'arriving' at infinity.\n\nWhy this matters:\nIt tells you the eventual behaviour of a process once the early wobbles fade, which is exactly what horizontal asymptotes and long-run predictions are built on.",
      bodyLatex: "\\frac{\\infty}{\\infty},\\quad \\infty-\\infty,\\quad \\frac{0}{0}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-limit-infinity",
      questionIds: [
        "00000007-0000-4000-8000-000000001701",
        "00000007-0000-4000-8000-000000001702",
        "00000007-0000-4000-8000-000000001703",
        "00000007-0000-4000-8000-000000001704",
        "00000007-0000-4000-8000-000000001705"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      inventoryCode: "C2.1-H",
      kind: "theorem",
      title: "C2.1 Theorem Family for Infinity Limits",
      bodyMarkdown:
        "What this means:\nThe C2 theorem toolkit at infinity has two roles. Limit laws combine functions whose limits are already known. The pinching theorem proves a limit by trapping a function between two functions with the same limit. Indeterminate-form work sits before these theorems: transform the expression until the theorem hypotheses are actually available.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine a wobbly toy car that shakes a lot when you switch it on, but after rolling for a long time it just cruises at one steady speed. A limit at infinity asks: as $x$ gets bigger and bigger forever, what single value does $f(x)$ settle down to? We write $\\lim_{x\\to\\infty}f(x)=L$, meaning the outputs get and stay as close as you like to the steady level $L$. It is about the long-run cruising value, not about ever 'arriving' at infinity.\n\nWhy this matters:\nIt tells you the eventual behaviour of a process once the early wobbles fade, which is exactly what horizontal asymptotes and long-run predictions are built on.",
      bodyLatex: "\\lim_{x\\to\\infty}f(x)=L,\\quad \\lim_{x\\to\\infty}g(x)=M",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-limit-infinity",
      questionIds: [
        "00000007-0000-4000-8000-000000001711",
        "00000007-0000-4000-8000-000000001712",
        "00000007-0000-4000-8000-000000001713",
        "00000007-0000-4000-8000-000000001714",
        "00000007-0000-4000-8000-000000001715"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      inventoryCode: "C2.1-C",
      kind: "computation",
      title: "C2.1 Worked Limit Patterns at Infinity",
      bodyMarkdown:
        "What this means:\nMost C2 infinity-limit computations fall into one of three exam patterns: compare dominant powers, rationalise a difference, or apply the pinching theorem. A clean solution names the pattern first, then performs the algebra that makes the limit law valid.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine a wobbly toy car that shakes a lot when you switch it on, but after rolling for a long time it just cruises at one steady speed. A limit at infinity asks: as $x$ gets bigger and bigger forever, what single value does $f(x)$ settle down to? We write $\\lim_{x\\to\\infty}f(x)=L$, meaning the outputs get and stay as close as you like to the steady level $L$. It is about the long-run cruising value, not about ever 'arriving' at infinity.\n\nWhy this matters:\nIt tells you the eventual behaviour of a process once the early wobbles fade, which is exactly what horizontal asymptotes and long-run predictions are built on.",
      bodyLatex:
        "\\text{dominant terms}\\quad\\text{rationalisation}\\quad\\text{pinching}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-limit-infinity",
      questionIds: [
        "00000007-0000-4000-8000-000000001721",
        "00000007-0000-4000-8000-000000001722",
        "00000007-0000-4000-8000-000000001723",
        "00000007-0000-4000-8000-000000001724",
        "00000007-0000-4000-8000-000000001725"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      inventoryCode: "C2.2-D",
      kind: "definition",
      title: "C2.2 Epsilon-M Definition of a Limit at Infinity",
      bodyMarkdown:
        "What this means:\nFormal limit proofs are just manufacturing tolerance contracts.\n\nEpsilon is the strict error margin your customer demands on the final product.\n\nThe threshold $M$ is the input cut-off you calibrate to: pick it far enough out and every later input stays in spec.\n\nCalibrate it correctly and the system can never breach the customer's accepted error threshold.\n\n$$\\forall\\epsilon>0\\ \\exists M\\ \\text{such that}\\ x>M\\Rightarrow|f(x)-L|<\\epsilon.$$\n\nThe contract reads in that order — the customer names $\\epsilon$ first, then you find a threshold that honours it.\n\nWhen you type the conditions, use the exact comparison operators `<`, `>`, `<=`, `>=`, and wrap distances in `abs(...)` for absolute-value boundaries.\n\nThis is the same discipline as holding a machined part inside its quality-control tolerance band.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of a promise between a fussy customer and a factory. The customer first names an error margin $\\epsilon$ (how close to $L$ is 'close enough'); then you must find a cut-off $M$ so that every input past it keeps the output inside that margin. In symbols: for every $\\epsilon>0$ there is an $M$ with $x>M\\Rightarrow|f(x)-L|<\\epsilon$. The key is the order: the customer picks $\\epsilon$ first, then you find the $M$ that honours it.\n\nWhy this matters:\nThis nails down exactly what 'gets close to $L$' really means, turning a vague picture into a rule you can actually prove.",
      bodyLatex:
        "\\forall\\epsilon>0\\ \\exists M\\ \\forall x>M:\\ |f(x)-L|<\\epsilon",
      visualDirective:
        "Adjust the epsilon error-margin slider on the vertical axis to shrink the target output band. Watch the delta safety-zone automatically tighten on the horizontal axis to guarantee the signal stays within specification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-epsilon-m",
      questionIds: [
        "00000007-0000-4000-8000-000000001731",
        "00000007-0000-4000-8000-000000001732",
        "00000007-0000-4000-8000-000000001733",
        "00000007-0000-4000-8000-000000001734",
        "00000007-0000-4000-8000-000000001735"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      inventoryCode: "C2.2-C",
      kind: "computation",
      title: "C2.2 Geometric Meaning of Epsilon Bands",
      bodyMarkdown:
        "What this means:\nThe inequality\n\n$$|f(x)-L|<\\epsilon$$\n\nmeans the graph lies inside the horizontal strip\n\n$$L-\\epsilon<f(x)<L+\\epsilon.$$\n\nThe definition asks for a vertical strip target first, then a horizontal threshold $M$ that makes the right-hand tail of the graph stay inside that target.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of a promise between a fussy customer and a factory. The customer first names an error margin $\\epsilon$ (how close to $L$ is 'close enough'); then you must find a cut-off $M$ so that every input past it keeps the output inside that margin. In symbols: for every $\\epsilon>0$ there is an $M$ with $x>M\\Rightarrow|f(x)-L|<\\epsilon$. The key is the order: the customer picks $\\epsilon$ first, then you find the $M$ that honours it.\n\nWhy this matters:\nThis nails down exactly what 'gets close to $L$' really means, turning a vague picture into a rule you can actually prove.",
      bodyLatex: "L-\\epsilon<f(x)<L+\\epsilon",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-epsilon-m",
      questionIds: [
        "00000007-0000-4000-8000-000000001741",
        "00000007-0000-4000-8000-000000001742",
        "00000007-0000-4000-8000-000000001743",
        "00000007-0000-4000-8000-000000001744",
        "00000007-0000-4000-8000-000000001745"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000176",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      inventoryCode: "C2.3-P",
      kind: "proof",
      title: "C2.3 Proving Limits from the Definition",
      bodyMarkdown:
        "What this means:\nA limit proof is you signing the tolerance contract and proving you can meet it.\n\nEpsilon is the error margin the customer hands you; you do not get to choose it.\n\nYour job is to calibrate the input safety-zone — the threshold — that guarantees the output never breaches that margin.\n\n$$|f(x)-L|<\\epsilon.$$\n\nWork it backwards first: start from the demanded inequality and reduce it to a plain condition on the input.\n\nThen present it forwards — let $\\epsilon>0$ be given, name the threshold, and show the margin always holds.\n\nType every comparison with the exact operators `<`, `>`, `<=`, `>=`, and format distance bounds as `abs(...)`.\n\nThat is precisely how an engineer certifies a process will stay inside spec for every part it produces.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nIf C2.2 is the contract, this is you signing it and showing you can deliver. You are handed any $\\epsilon>0$ and must produce the cut-off that forces $|f(x)-L|<\\epsilon$. The trick is to work backwards first: start from the inequality you need and simplify it into a plain condition on $x$. Then write it forwards cleanly: let $\\epsilon>0$ be given, name your cut-off, and show the margin always holds.\n\nWhy this matters:\nIt turns the limit definition into a repeatable recipe, so you can rigorously confirm a limit instead of just guessing from a table.",
      bodyLatex: "|f(x)-L|<\\epsilon",
      visualDirective:
        "Adjust the epsilon error-margin slider on the vertical axis to shrink the target output band. Watch the delta safety-zone automatically tighten on the horizontal axis to guarantee the signal stays within specification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-epsilon-delta",
      questionIds: [
        "00000007-0000-4000-8000-000000001751",
        "00000007-0000-4000-8000-000000001752",
        "00000007-0000-4000-8000-000000001753"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000177",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      inventoryCode: "C2.3-C",
      kind: "computation",
      title: "C2.3 Constructing Epsilon-M Proofs",
      bodyMarkdown:
        "What this means:\nFor rational or reciprocal functions, choose $M$ large enough to make every denominator estimate legal. It is common to use a maximum such as\n\n$$M=\\max\\{1,1/\\epsilon\\}$$\n\nso the proof can say both $x>1$ and $x>1/\\epsilon$ when needed.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nIf C2.2 is the contract, this is you signing it and showing you can deliver. You are handed any $\\epsilon>0$ and must produce the cut-off that forces $|f(x)-L|<\\epsilon$. The trick is to work backwards first: start from the inequality you need and simplify it into a plain condition on $x$. Then write it forwards cleanly: let $\\epsilon>0$ be given, name your cut-off, and show the margin always holds.\n\nWhy this matters:\nIt turns the limit definition into a repeatable recipe, so you can rigorously confirm a limit instead of just guessing from a table.",
      bodyLatex: "M=\\max\\{1,1/\\epsilon\\}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-epsilon-delta",
      questionIds: [
        "00000007-0000-4000-8000-000000001761",
        "00000007-0000-4000-8000-000000001762",
        "00000007-0000-4000-8000-000000001763",
        "00000007-0000-4000-8000-000000001764",
        "00000007-0000-4000-8000-000000001765"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000178",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      inventoryCode: "C2.4-P",
      kind: "proof",
      title: "C2.4 Proofs of Basic Limit Laws",
      bodyMarkdown:
        "What this means:\nPicture tracking a chaotic, highly erratic signal wave through a narrow canyon.\n\nThe squeeze theorem traps that unpredictable signal between two unyielding guide rails.\n\nA rigid concrete ceiling function sits above it, and a solid floor function sits below it.\n\nWhen those two outer boundaries compress together and pinch at a single doorway, the trapped signal has no structural choice.\n\nIt is forced through that exact same coordinate gate.\n\n$$g(x)\\le f(x)\\le h(x),\\quad \\lim g=\\lim h=L\\ \\Rightarrow\\ \\lim f=L.$$\n\nWhen you type a squeezed expression, keep the algebra parser-safe — use an explicit `*` for every multiplication and write square roots as `sqrt(...)`.\n\nFormat the bounding constraints cleanly with `<=` and `>=` so the inequality chain reads correctly.\n\nThis trapping idea is useful whenever a quantity is hard to compute directly but easy to bound above and below by two simpler quantities that meet at the same value.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a jittery hiker squeezed between a low ceiling and a high floor in a narrowing canyon. If both walls funnel toward the same doorway, the hiker has no choice but to go through it too. That is the squeeze theorem: if $g(x)\\le f(x)\\le h(x)$ and both $g$ and $h$ head to the same limit $L$, then $f$ must also go to $L$. For example $x\\sin(1/x)$ is trapped between $-|x|$ and $|x|$, so it is forced to $0$ as $x\\to0$.\n\nWhy this matters:\nIt lets you pin down tricky limits that you cannot compute directly, just by trapping them between two friendly bounds.",
      bodyLatex: "\\frac{\\epsilon}{2}+\\frac{\\epsilon}{2}=\\epsilon",
      visualDirective:
        "Drag the domain selector forward along the timeline. Watch how the golden ceiling function and the dark blue floor function aggressively pinch inward. See how the chaotic, oscillating wave is completely starved of space until it is physically crushed into the target coordinate gate.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-limit-laws",
      questionIds: [
        "00000007-0000-4000-8000-000000001771",
        "00000007-0000-4000-8000-000000001772"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000179",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      inventoryCode: "C2.4-H",
      kind: "theorem",
      title: "C2.4 Algebraic Limit Laws and Order Law",
      bodyMarkdown:
        "What this means:\nThe theorem family includes sum, difference, scalar multiple, product, quotient, and order-preserving laws. The quotient law requires the denominator limit to be non-zero. The order law says that if $f(x)\\le g(x)$ eventually and both limits exist, then the limiting values keep the same order.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a jittery hiker squeezed between a low ceiling and a high floor in a narrowing canyon. If both walls funnel toward the same doorway, the hiker has no choice but to go through it too. That is the squeeze theorem: if $g(x)\\le f(x)\\le h(x)$ and both $g$ and $h$ head to the same limit $L$, then $f$ must also go to $L$. For example $x\\sin(1/x)$ is trapped between $-|x|$ and $|x|$, so it is forced to $0$ as $x\\to0$.\n\nWhy this matters:\nIt lets you pin down tricky limits that you cannot compute directly, just by trapping them between two friendly bounds.",
      bodyLatex:
        "\\lim(f\\pm g)=L\\pm M,\\quad \\lim(fg)=LM,\\quad \\lim\\frac fg=\\frac LM",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-limit-laws",
      questionIds: [
        "00000007-0000-4000-8000-000000001781",
        "00000007-0000-4000-8000-000000001782",
        "00000007-0000-4000-8000-000000001783"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000180",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      inventoryCode: "C2.5-D",
      kind: "definition",
      title: "C2.5 One-Sided, Two-Sided, and Continuity Limits",
      bodyMarkdown:
        "What this means:\nAn indeterminate form like 0/0 is an unresolved drag race.\n\nThe numerator is trying to collapse the system to zero while the denominator is trying to blow it wide open.\n\nTo resolve it, you inspect the bridge joints of the function.\n\nThe path approaching from the left hemisphere and the path approaching from the right hemisphere must target the exact same height.\n\n$$\\lim_{x\\to a}f(x)=L\\iff \\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x).$$\n\nIf the two approaches miss each other, the bridge snaps — a step-discontinuity opens at the joint.\n\nDeclare the directional approach explicitly, and output the raw word `undefined` when the left and right trajectories fail to match.\n\nThis is exactly how engineers test a structural joint or a switching circuit for a clean, continuous connection.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine walking toward a point on a bridge from the left side and from the right side. If both walks bring you to the exact same height, the bridge connects smoothly; if they land at different heights, there is a gap. A limit at a point exists only when both sides agree: $\\lim_{x\\to a}f(x)=L$ exactly when $\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)$. This is also how you crack a $0/0$ form like $\\frac{x^2-1}{x-1}$, which simplifies to $x+1$ and approaches $2$ as $x\\to1$.\n\nWhy this matters:\nMatching the two sides is the test for whether a function joins up cleanly, which is the foundation of continuity and of differentiation.",
      bodyLatex:
        "\\lim_{x\\to a}f(x)=L\\iff \\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)",
      visualDirective:
        "Activate the left-hand and right-hand approach sliders independently. Notice how the left track and the right track target completely mismatched coordinate heights at the joint boundary, causing the structural connection to fail.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-limit-point",
      questionIds: [
        "00000007-0000-4000-8000-000000001791",
        "00000007-0000-4000-8000-000000001792",
        "00000007-0000-4000-8000-000000001793",
        "00000007-0000-4000-8000-000000001794",
        "00000007-0000-4000-8000-000000001795"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      inventoryCode: "C2.5-T",
      kind: "definition",
      title: "C2.5 Left-Hand, Right-Hand, and Two-Sided Limits",
      bodyMarkdown:
        "What this means:\nOne-sided notation records the direction of approach. The symbol $x\\to a^-$ means values less than $a$ approach $a$; $x\\to a^+$ means values greater than $a$ approach $a$. A two-sided limit can only be claimed after both sides have been checked.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine walking toward a point on a bridge from the left side and from the right side. If both walks bring you to the exact same height, the bridge connects smoothly; if they land at different heights, there is a gap. A limit at a point exists only when both sides agree: $\\lim_{x\\to a}f(x)=L$ exactly when $\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)$. This is also how you crack a $0/0$ form like $\\frac{x^2-1}{x-1}$, which simplifies to $x+1$ and approaches $2$ as $x\\to1$.\n\nWhy this matters:\nMatching the two sides is the test for whether a function joins up cleanly, which is the foundation of continuity and of differentiation.",
      bodyLatex: "\\lim_{x\\to a^-}f(x),\\quad \\lim_{x\\to a^+}f(x)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-limit-point",
      questionIds: [
        "00000007-0000-4000-8000-000000001801",
        "00000007-0000-4000-8000-000000001802",
        "00000007-0000-4000-8000-000000001803",
        "00000007-0000-4000-8000-000000001804",
        "00000007-0000-4000-8000-000000001805"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      inventoryCode: "C2.5-T",
      kind: "theorem",
      title: "C2.5 Limits and Continuous Functions",
      bodyMarkdown:
        "What this means:\nFor a continuous function, limits can be evaluated by substitution:\n\n$$\\lim_{x\\to a}f(x)=f(a).$$\n\nPolynomials are continuous everywhere, and rational functions are continuous where their denominators are non-zero. This rule is powerful only after the function is known to be continuous at the point.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine walking toward a point on a bridge from the left side and from the right side. If both walks bring you to the exact same height, the bridge connects smoothly; if they land at different heights, there is a gap. A limit at a point exists only when both sides agree: $\\lim_{x\\to a}f(x)=L$ exactly when $\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)$. This is also how you crack a $0/0$ form like $\\frac{x^2-1}{x-1}$, which simplifies to $x+1$ and approaches $2$ as $x\\to1$.\n\nWhy this matters:\nMatching the two sides is the test for whether a function joins up cleanly, which is the foundation of continuity and of differentiation.",
      bodyLatex: "\\lim_{x\\to a}f(x)=f(a)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-limit-point",
      questionIds: [
        "00000007-0000-4000-8000-000000001811",
        "00000007-0000-4000-8000-000000001812",
        "00000007-0000-4000-8000-000000001813",
        "00000007-0000-4000-8000-000000001814",
        "00000007-0000-4000-8000-000000001815"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      inventoryCode: "C2.5-T",
      kind: "theorem",
      title: "C2.5 Rules for Limits at a Point",
      bodyMarkdown:
        "What this means:\nPointwise limit laws mirror the rules at infinity. Once $f(x)\\to L$ and $g(x)\\to M$ as $x\\to a$, you can combine them using sums, differences, scalar multiples, products, and quotients when $M\\ne0$. The main exam trap is using the quotient rule when the denominator limit is zero.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine walking toward a point on a bridge from the left side and from the right side. If both walks bring you to the exact same height, the bridge connects smoothly; if they land at different heights, there is a gap. A limit at a point exists only when both sides agree: $\\lim_{x\\to a}f(x)=L$ exactly when $\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)$. This is also how you crack a $0/0$ form like $\\frac{x^2-1}{x-1}$, which simplifies to $x+1$ and approaches $2$ as $x\\to1$.\n\nWhy this matters:\nMatching the two sides is the test for whether a function joins up cleanly, which is the foundation of continuity and of differentiation.",
      bodyLatex:
        "\\lim_{x\\to a}(f(x)g(x))=\\left(\\lim_{x\\to a}f(x)\\right)\\left(\\lim_{x\\to a}g(x)\\right)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-limit-point",
      questionIds: [
        "00000007-0000-4000-8000-000000001821",
        "00000007-0000-4000-8000-000000001822",
        "00000007-0000-4000-8000-000000001823",
        "00000007-0000-4000-8000-000000001824",
        "00000007-0000-4000-8000-000000001825"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      inventoryCode: "C2.5-H",
      kind: "theorem",
      title: "C2.5 Composition, Substitution, and Pinching at a Point",
      bodyMarkdown:
        "What this means:\nThe pointwise theorem family includes algebraic limit laws, continuous-function substitution, continuous composition, and the pinching theorem. Composition needs the outside function to be continuous at the limiting value. Pinching works near $a$ when the inequalities hold for $x$ sufficiently close to $a$.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine walking toward a point on a bridge from the left side and from the right side. If both walks bring you to the exact same height, the bridge connects smoothly; if they land at different heights, there is a gap. A limit at a point exists only when both sides agree: $\\lim_{x\\to a}f(x)=L$ exactly when $\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)$. This is also how you crack a $0/0$ form like $\\frac{x^2-1}{x-1}$, which simplifies to $x+1$ and approaches $2$ as $x\\to1$.\n\nWhy this matters:\nMatching the two sides is the test for whether a function joins up cleanly, which is the foundation of continuity and of differentiation.",
      bodyLatex:
        "g(x)\\le f(x)\\le h(x),\\quad \\lim_{x\\to a}g(x)=\\lim_{x\\to a}h(x)=L",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-limit-point",
      questionIds: [
        "00000007-0000-4000-8000-000000001831",
        "00000007-0000-4000-8000-000000001832",
        "00000007-0000-4000-8000-000000001833",
        "00000007-0000-4000-8000-000000001834",
        "00000007-0000-4000-8000-000000001835"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      inventoryCode: "C2.5-C",
      kind: "computation",
      title: "C2.5 Worked Point-Limit Examples",
      bodyMarkdown:
        "What this means:\nPoint-limit examples often involve substitution, one-sided comparison, cancellation of a removable factor, or pinching. When a formula is undefined at the target point, simplify only for nearby $x$, keep the excluded point in mind, and then take the limit.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine walking toward a point on a bridge from the left side and from the right side. If both walks bring you to the exact same height, the bridge connects smoothly; if they land at different heights, there is a gap. A limit at a point exists only when both sides agree: $\\lim_{x\\to a}f(x)=L$ exactly when $\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)$. This is also how you crack a $0/0$ form like $\\frac{x^2-1}{x-1}$, which simplifies to $x+1$ and approaches $2$ as $x\\to1$.\n\nWhy this matters:\nMatching the two sides is the test for whether a function joins up cleanly, which is the foundation of continuity and of differentiation.",
      bodyLatex: "\\frac{x^2-1}{x-1}=x+1\\quad(x\\ne1)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c2-limit-point",
      questionIds: [
        "00000007-0000-4000-8000-000000001841",
        "00000007-0000-4000-8000-000000001842",
        "00000007-0000-4000-8000-000000001843",
        "00000007-0000-4000-8000-000000001844",
        "00000007-0000-4000-8000-000000001845"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000186",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      inventoryCode: "C2.6-A",
      kind: "application",
      title: "C2.6 Maple Syntax for Limit Exploration",
      bodyMarkdown:
        "What this means:\nThe Maple limit engine is a rigid execution terminal.\n\nIt does not guess your intent.\n\nYou must explicitly tell the engine which variable is moving.\n\nYou must state where that variable is targeting.\n\nAnd you must say whether the approach is restricted to one directional hemisphere.\n\n$$\\texttt{limit}(f(x),x=a)\\quad\\text{and}\\quad \\texttt{limit}(f(x),x=a,\\texttt{left}).$$\n\nType the target as `infinity` for an unbounded limit, and add `left` or `right` to lock the approach to one side.\n\nThis is the same precision that lets engineers automate limit and stability checks inside symbolic scripting tools.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nMaple is a calculator that does algebra and limits for you, but it never guesses what you mean. To take a limit you must spell out three things: the function, which variable moves, and where it heads. You type $\\texttt{limit}(f(x),x=a)$, and add a side like $\\texttt{limit}(f(x),x=a,\\texttt{left})$ to approach from one direction only. Use the word $\\texttt{infinity}$ (no spaces) for an unbounded target.\n\nWhy this matters:\nIt lets you check your hand-computed limits and handle messy expressions quickly, as long as you state the variable and target precisely.",
      bodyLatex: "\\texttt{limit}(f(x),x=a)",
      visualDirective:
        "Review the syntax macro chart below. Practice formatting directional limits and indeterminate fractions inside the interactive code console before pushing the script to the evaluator.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000001851",
        "00000007-0000-4000-8000-000000001852",
        "00000007-0000-4000-8000-000000001853"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000187",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      inventoryCode: "C2.P-Q",
      kind: "computation",
      title: "C2.P Chapter 2 Exam Practice Checklist",
      bodyMarkdown:
        "What this means:\nReal engineering limits do not happen in isolation.\n\nChapter 2 practice is a capstone synthesis space.\n\nSteady-state asymptotes, structural tolerance proofs, and piecewise bridge joints all collide here.\n\nTogether they evaluate the absolute stability of a complex system.\n\n$$\\text{form}\\to\\text{method}\\to\\text{hypotheses}\\to\\text{answer}.$$\n\nName the form first — infinity limit, point limit, one-sided limit, indeterminate form, or proof — then pick the matching method.\n\nKeep your terminal entries exact: `infinity` with no spaces, `abs(...)` for distances, `<=` and `>=` for bounds, and `undefined` when a limit genuinely breaks.\n\nThis is how an engineer maps the full operational envelope of a system before signing off on it.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of this as a mixed bag of limit puzzles for the whole chapter, like an exam grab-bag where each question is a different shape. The trick is to NAME the kind of limit before you compute: is $x$ heading to infinity, to a single point $a$, approaching from one side only, stuck in a $\\tfrac{0}{0}$ form, or asking for a proof? Once you spot the type, the matching method (asymptote behaviour, factor-and-cancel, the squeeze theorem, or one-sided checks) is obvious. So the first move is diagnosis, not algebra.\n\nWhy this matters:\nPicking the method first saves you from grinding the wrong tool on every problem, which is exactly how you stay fast and accurate under exam time pressure.",
      bodyLatex:
        "\\text{form}\\to\\text{method}\\to\\text{hypotheses}\\to\\text{answer}",
      visualDirective:
        "Utilize the master telemetry canvas below to cross-examine how the limits at infinity and the local point discontinuities interact to map the entire operational envelope of the function.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000001861",
        "00000007-0000-4000-8000-000000001862",
        "00000007-0000-4000-8000-000000001863"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000166",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      inventoryCode: "C2.1-D",
      title: "Read a horizontal asymptote from a formula",
      promptMarkdown: "Find $\\lim_{x\\to\\infty}\\frac{3x+1}{x+5}$.",
      stepsMarkdown: [
        "For large $x$, the highest powers dominate the numerator and denominator.",
        "Divide top and bottom by $x$ to get $\\frac{3+1/x}{1+5/x}$.",
        "As $x\\to\\infty$, the terms $1/x$ and $5/x$ approach $0$."
      ],
      conclusionMarkdown:
        "The limit is $3$, so $y=3$ is the right-hand horizontal asymptote.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000167",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      inventoryCode: "C2.1-T",
      title: "Use finite limit laws",
      promptMarkdown:
        "Suppose $\\lim_{x\\to\\infty}f(x)=2$ and $\\lim_{x\\to\\infty}g(x)=-1$. Find $\\lim_{x\\to\\infty}(3f(x)-g(x))$.",
      stepsMarkdown: [
        "Use the scalar multiple rule on $3f(x)$.",
        "Use the difference rule for $3f(x)-g(x)$.",
        "Substitute the known limits: $3(2)-(-1)$."
      ],
      conclusionMarkdown: "The limit is $7$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000168",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      inventoryCode: "C2.1-T",
      title: "Pinch an oscillating expression",
      promptMarkdown: "Find $\\lim_{x\\to\\infty}\\frac{\\sin x}{x}$.",
      stepsMarkdown: [
        "Use $-1\\le\\sin x\\le1$.",
        "For $x>0$, divide by $x$ to get $-1/x\\le\\sin x/x\\le1/x$.",
        "Both bounding functions tend to $0$ as $x\\to\\infty$."
      ],
      conclusionMarkdown:
        "By the pinching theorem, $\\lim_{x\\to\\infty}\\frac{\\sin x}{x}=0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000169",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      inventoryCode: "C2.1-T",
      title: "Compare leading degrees",
      promptMarkdown: "Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2-x+1}{5x^2+3}$.",
      stepsMarkdown: [
        "The top and bottom both have degree $2$.",
        "Divide by $x^2$ to get $\\frac{2-1/x+1/x^2}{5+3/x^2}$.",
        "The lower-power terms vanish as $x\\to\\infty$."
      ],
      conclusionMarkdown: "The limit is $\\frac25$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000170",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      inventoryCode: "C2.1-T",
      title: "Rationalise a root difference",
      promptMarkdown: "Find $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
      stepsMarkdown: [
        "Multiply by the conjugate $\\sqrt{x^2+x}+x$.",
        "Simplify the numerator to $x$.",
        "Divide numerator and denominator by $x$."
      ],
      conclusionMarkdown:
        "The expression becomes $\\frac{1}{\\sqrt{1+1/x}+1}$, so the limit is $\\frac12$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      inventoryCode: "C2.1-T",
      title: "Recognise before evaluating",
      promptMarkdown:
        "Explain why $\\lim_{x\\to\\infty}\\left(\\sqrt{x^2+1}-x\\right)$ should not be evaluated by saying $\\infty-\\infty=0$.",
      stepsMarkdown: [
        "Both terms grow without bound.",
        "The displayed form is $\\infty-\\infty$, which is indeterminate.",
        "Rationalise before taking the limit."
      ],
      conclusionMarkdown:
        "The expression equals $\\frac{1}{\\sqrt{x^2+1}+x}$ and tends to $0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      inventoryCode: "C2.1-H",
      title: "Choose the theorem before computing",
      promptMarkdown:
        "For $-1/x\\le f(x)\\le1/x$, identify the theorem and find $\\lim_{x\\to\\infty}f(x)$.",
      stepsMarkdown: [
        "The function is trapped between two bounding functions.",
        "Both $-1/x$ and $1/x$ tend to $0$.",
        "The relevant theorem is the pinching theorem."
      ],
      conclusionMarkdown: "The limit is $0$ by the pinching theorem.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      inventoryCode: "C2.1-C",
      title: "Pick the right infinity-limit method",
      promptMarkdown: "Evaluate $\\lim_{x\\to\\infty}\\frac{x\\cos x}{x^2+1}$.",
      stepsMarkdown: [
        "Since $-1\\le\\cos x\\le1$, multiply by $x/(x^2+1)$ for large positive $x$.",
        "This gives $-\\frac{x}{x^2+1}\\le\\frac{x\\cos x}{x^2+1}\\le\\frac{x}{x^2+1}$.",
        "Both bounds tend to $0$."
      ],
      conclusionMarkdown: "The limit is $0$ by pinching.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      inventoryCode: "C2.2-D",
      title: "Decode the quantifiers",
      promptMarkdown:
        "In the definition of $\\lim_{x\\to\\infty}f(x)=L$, what must be true after $x>M$?",
      stepsMarkdown: [
        "Start with an arbitrary tolerance $\\epsilon>0$.",
        "Choose a threshold $M$.",
        "For every $x>M$, the output must stay in the band around $L$."
      ],
      conclusionMarkdown: "The required inequality is $|f(x)-L|<\\epsilon$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      inventoryCode: "C2.2-C",
      title: "Find a threshold for a strip",
      promptMarkdown:
        "For $f(x)=1/x$ and $L=0$, find a suitable $M$ when $\\epsilon=0.01$.",
      stepsMarkdown: [
        "The condition is $|1/x-0|<0.01$.",
        "For $x>0$, this is $1/x<0.01$.",
        "Solving gives $x>100$."
      ],
      conclusionMarkdown: "A valid threshold is $M=100$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000176",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      inventoryCode: "C2.3-P",
      title: "Prove a reciprocal limit",
      promptMarkdown: "Prove $\\lim_{x\\to\\infty}\\frac1x=0$.",
      stepsMarkdown: [
        "We need $|1/x-0|<\\epsilon$.",
        "For $x>0$, this is $1/x<\\epsilon$.",
        "It is enough to require $x>1/\\epsilon$."
      ],
      conclusionMarkdown: "Choose $M=1/\\epsilon$. If $x>M$, then $|1/x-0|<\\epsilon$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000177",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      inventoryCode: "C2.3-C",
      title: "Handle a denominator estimate",
      promptMarkdown: "Prove $\\lim_{x\\to\\infty}\\frac{2}{x+1}=0$.",
      stepsMarkdown: [
        "For $x>0$, $x+1>x$, so $0<\\frac{2}{x+1}<\\frac2x$.",
        "It is enough to force $2/x<\\epsilon$.",
        "Choose $M=2/\\epsilon$."
      ],
      conclusionMarkdown: "If $x>M$, then $\\left|\\frac{2}{x+1}-0\\right|<\\epsilon$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000178",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      inventoryCode: "C2.4-P",
      title: "Prove the sum law structure",
      promptMarkdown:
        "If $f(x)\\to L$ and $g(x)\\to M$ as $x\\to\\infty$, outline why $f(x)+g(x)\\to L+M$.",
      stepsMarkdown: [
        "Use the triangle inequality to split the error.",
        "Make $|f(x)-L|<\\epsilon/2$ and $|g(x)-M|<\\epsilon/2$.",
        "Take the larger of the two required thresholds."
      ],
      conclusionMarkdown:
        "The total error is less than $\\epsilon/2+\\epsilon/2=\\epsilon$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000179",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      inventoryCode: "C2.4-H",
      title: "Check a quotient-law hypothesis",
      promptMarkdown:
        "If $f(x)\\to3$ and $g(x)\\to0$, can the quotient law alone find $\\lim f(x)/g(x)$?",
      stepsMarkdown: [
        "The quotient law requires the denominator limit to be non-zero.",
        "Here the denominator limit is $0$.",
        "The theorem does not apply."
      ],
      conclusionMarkdown:
        "More information is needed; the quotient law alone is invalid.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000180",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      inventoryCode: "C2.5-D",
      title: "Compare one-sided limits",
      promptMarkdown:
        "For $f(x)=\\begin{cases}1,&x<0\\\\2,&x\\ge0\\end{cases}$, decide whether $\\lim_{x\\to0}f(x)$ exists.",
      stepsMarkdown: [
        "The left-hand limit is $1$.",
        "The right-hand limit is $2$.",
        "The one-sided limits are not equal."
      ],
      conclusionMarkdown: "The two-sided limit does not exist.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      inventoryCode: "C2.5-T",
      title: "Use direction of approach",
      promptMarkdown: "Find the one-sided limits of $f(x)=|x|/x$ at $0$.",
      stepsMarkdown: [
        "For $x>0$, $|x|/x=1$.",
        "For $x<0$, $|x|/x=-1$.",
        "The two one-sided limits differ."
      ],
      conclusionMarkdown:
        "$\\lim_{x\\to0^+}|x|/x=1$, $\\lim_{x\\to0^-}|x|/x=-1$, so the two-sided limit does not exist.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      inventoryCode: "C2.5-T",
      title: "Use continuity by substitution",
      promptMarkdown: "Find $\\lim_{x\\to2}(x^2+3x)$.",
      stepsMarkdown: [
        "The function is a polynomial, so it is continuous everywhere.",
        "Substitute $x=2$.",
        "Compute $2^2+3(2)$."
      ],
      conclusionMarkdown: "The limit is $10$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      inventoryCode: "C2.5-T",
      title: "Apply pointwise laws",
      promptMarkdown:
        "If $\\lim_{x\\to a}f(x)=4$ and $\\lim_{x\\to a}g(x)=2$, find $\\lim_{x\\to a}\\frac{f(x)-g(x)}{g(x)}$.",
      stepsMarkdown: [
        "Use the difference law in the numerator.",
        "Check the denominator limit is $2\\ne0$.",
        "Apply the quotient law."
      ],
      conclusionMarkdown: "The limit is $\\frac{4-2}{2}=1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      inventoryCode: "C2.5-H",
      title: "Pinch near a point",
      promptMarkdown: "Use pinching to find $\\lim_{x\\to0}x\\sin(1/x)$.",
      stepsMarkdown: [
        "Use $-1\\le\\sin(1/x)\\le1$.",
        "Multiply by $|x|$ in the equivalent bound $-|x|\\le x\\sin(1/x)\\le |x|$.",
        "Both $-|x|$ and $|x|$ tend to $0$ as $x\\to0$."
      ],
      conclusionMarkdown: "The limit is $0$ by the pinching theorem.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      inventoryCode: "C2.5-C",
      title: "Remove a factor before the limit",
      promptMarkdown: "Find $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$.",
      stepsMarkdown: [
        "Factor $x^2-1=(x-1)(x+1)$.",
        "For $x\\ne1$, cancel the common factor.",
        "The nearby expression is $x+1$."
      ],
      conclusionMarkdown:
        "The limit is $2$, even though the original expression is undefined at $x=1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000186",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      inventoryCode: "C2.6-A",
      title: "Pair software output with reasoning",
      promptMarkdown:
        "What should you check after software reports a two-sided limit for a piecewise expression?",
      stepsMarkdown: [
        "Check the left-hand and right-hand rules near the joining point.",
        "Confirm the function is defined where continuity is being claimed.",
        "Use the software output as a check, not as the proof."
      ],
      conclusionMarkdown:
        "For C2, software is useful only when paired with one-sided and domain reasoning.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000187",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      inventoryCode: "C2.P-Q",
      title: "Classify a mixed limit problem",
      promptMarkdown:
        "Describe the method for $\\lim_{x\\to\\infty}\\left(\\sqrt{x^2+x}-x\\right)$.",
      stepsMarkdown: [
        "The expression has the form $\\infty-\\infty$.",
        "Choose rationalisation using the conjugate.",
        "After rationalising, divide by the dominant power of $x$."
      ],
      conclusionMarkdown: "The limit is $\\frac12$, and the method is rationalisation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000166",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      inventoryCode: "C2.1-D",
      title: "Practice set: C2.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001651",
        "00000007-0000-4000-8000-000000001652",
        "00000007-0000-4000-8000-000000001653",
        "00000007-0000-4000-8000-000000001654",
        "00000007-0000-4000-8000-000000001655"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000167",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      inventoryCode: "C2.1-T",
      title: "Practice set: C2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001661",
        "00000007-0000-4000-8000-000000001662",
        "00000007-0000-4000-8000-000000001663",
        "00000007-0000-4000-8000-000000001664",
        "00000007-0000-4000-8000-000000001665"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000168",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      inventoryCode: "C2.1-T",
      title: "Practice set: C2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001671",
        "00000007-0000-4000-8000-000000001672",
        "00000007-0000-4000-8000-000000001673",
        "00000007-0000-4000-8000-000000001674",
        "00000007-0000-4000-8000-000000001675"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000169",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      inventoryCode: "C2.1-T",
      title: "Practice set: C2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001681",
        "00000007-0000-4000-8000-000000001682",
        "00000007-0000-4000-8000-000000001683",
        "00000007-0000-4000-8000-000000001684",
        "00000007-0000-4000-8000-000000001685"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000170",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      inventoryCode: "C2.1-T",
      title: "Practice set: C2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001691",
        "00000007-0000-4000-8000-000000001692",
        "00000007-0000-4000-8000-000000001693",
        "00000007-0000-4000-8000-000000001694",
        "00000007-0000-4000-8000-000000001695"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      inventoryCode: "C2.1-T",
      title: "Practice set: C2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001701",
        "00000007-0000-4000-8000-000000001702",
        "00000007-0000-4000-8000-000000001703",
        "00000007-0000-4000-8000-000000001704",
        "00000007-0000-4000-8000-000000001705"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      inventoryCode: "C2.1-H",
      title: "Practice set: C2.1-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001711",
        "00000007-0000-4000-8000-000000001712",
        "00000007-0000-4000-8000-000000001713",
        "00000007-0000-4000-8000-000000001714",
        "00000007-0000-4000-8000-000000001715"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      inventoryCode: "C2.1-C",
      title: "Practice set: C2.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001721",
        "00000007-0000-4000-8000-000000001722",
        "00000007-0000-4000-8000-000000001723",
        "00000007-0000-4000-8000-000000001724",
        "00000007-0000-4000-8000-000000001725"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      inventoryCode: "C2.2-D",
      title: "Practice set: C2.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001731",
        "00000007-0000-4000-8000-000000001732",
        "00000007-0000-4000-8000-000000001733",
        "00000007-0000-4000-8000-000000001734",
        "00000007-0000-4000-8000-000000001735"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      inventoryCode: "C2.2-C",
      title: "Practice set: C2.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001741",
        "00000007-0000-4000-8000-000000001742",
        "00000007-0000-4000-8000-000000001743",
        "00000007-0000-4000-8000-000000001744",
        "00000007-0000-4000-8000-000000001745"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000176",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      inventoryCode: "C2.3-P",
      title: "Practice set: C2.3-P",
      questionIds: [
        "00000007-0000-4000-8000-000000001751",
        "00000007-0000-4000-8000-000000001752",
        "00000007-0000-4000-8000-000000001753"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000177",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      inventoryCode: "C2.3-C",
      title: "Practice set: C2.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001761",
        "00000007-0000-4000-8000-000000001762",
        "00000007-0000-4000-8000-000000001763",
        "00000007-0000-4000-8000-000000001764",
        "00000007-0000-4000-8000-000000001765"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000178",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      inventoryCode: "C2.4-P",
      title: "Practice set: C2.4-P",
      questionIds: [
        "00000007-0000-4000-8000-000000001771",
        "00000007-0000-4000-8000-000000001772"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000179",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      inventoryCode: "C2.4-H",
      title: "Practice set: C2.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001781",
        "00000007-0000-4000-8000-000000001782",
        "00000007-0000-4000-8000-000000001783"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000180",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      inventoryCode: "C2.5-D",
      title: "Practice set: C2.5-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001791",
        "00000007-0000-4000-8000-000000001792",
        "00000007-0000-4000-8000-000000001793",
        "00000007-0000-4000-8000-000000001794",
        "00000007-0000-4000-8000-000000001795"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      inventoryCode: "C2.5-T",
      title: "Practice set: C2.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001801",
        "00000007-0000-4000-8000-000000001802",
        "00000007-0000-4000-8000-000000001803",
        "00000007-0000-4000-8000-000000001804",
        "00000007-0000-4000-8000-000000001805"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      inventoryCode: "C2.5-T",
      title: "Practice set: C2.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001811",
        "00000007-0000-4000-8000-000000001812",
        "00000007-0000-4000-8000-000000001813",
        "00000007-0000-4000-8000-000000001814",
        "00000007-0000-4000-8000-000000001815"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      inventoryCode: "C2.5-T",
      title: "Practice set: C2.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001821",
        "00000007-0000-4000-8000-000000001822",
        "00000007-0000-4000-8000-000000001823",
        "00000007-0000-4000-8000-000000001824",
        "00000007-0000-4000-8000-000000001825"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      inventoryCode: "C2.5-H",
      title: "Practice set: C2.5-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001831",
        "00000007-0000-4000-8000-000000001832",
        "00000007-0000-4000-8000-000000001833",
        "00000007-0000-4000-8000-000000001834",
        "00000007-0000-4000-8000-000000001835"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      inventoryCode: "C2.5-C",
      title: "Practice set: C2.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001841",
        "00000007-0000-4000-8000-000000001842",
        "00000007-0000-4000-8000-000000001843",
        "00000007-0000-4000-8000-000000001844",
        "00000007-0000-4000-8000-000000001845"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000186",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      inventoryCode: "C2.6-A",
      title: "Practice set: C2.6-A",
      questionIds: [
        "00000007-0000-4000-8000-000000001851",
        "00000007-0000-4000-8000-000000001852",
        "00000007-0000-4000-8000-000000001853"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000187",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      inventoryCode: "C2.P-Q",
      title: "Practice set: C2.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000001861",
        "00000007-0000-4000-8000-000000001862",
        "00000007-0000-4000-8000-000000001863"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000001651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.1-D: Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The numerator and denominator have the same degree, so the limit is the ratio of leading coefficients.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.1-D: Evaluate $\\lim_{x\\to\\infty}\\frac5x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{5}{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "A constant divided by $x$ tends to $0$ as $x$ grows.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.1-D: Choose the correct rational-limit rule at infinity.",
      promptLatex: "\\frac{a_nx^n+\\cdots}{b_nx^n+\\cdots}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001653-a",
          label: "A",
          bodyMarkdown:
            "For a rational function with equal top and bottom degree, the limit is the ratio of leading coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000001653-b",
          label: "B",
          bodyMarkdown: "For equal degrees, the limit is always $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001653-c",
          label: "C",
          bodyMarkdown: "For equal degrees, add the leading coefficients."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001653-a"]
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "Divide top and bottom by $x^n$; lower powers vanish.",
      solutionLatex: "\\frac{a_n}{b_n}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001654",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.1-D: Fill the rationalisation steps for $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
      promptLatex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000016691",
            promptMarkdown: "Expression after rationalising.",
            acceptedLatex: ["\\frac{x}{\\sqrt{x^2+x}+x}", "x/(\\sqrt{x^2+x}+x)"],
            hintMarkdown: "Multiply by the conjugate and simplify the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000016692",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac{1}{2}", "1/2"],
            hintMarkdown: "Divide numerator and denominator by $x$."
          }
        ]
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Rationalising gives $\\frac{x}{\\sqrt{x^2+x}+x}=\\frac{1}{\\sqrt{1+1/x}+1}$, whose limit is $\\frac12$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001655",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.1-D: If $-\\frac1x\\le f(x)\\le\\frac1x$ for sufficiently large $x$, find $\\lim_{x\\to\\infty}f(x)$.",
      promptLatex: "-\\frac1x\\le f(x)\\le\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Both bounding functions tend to $0$, so the pinching theorem gives the limit.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The numerator and denominator have the same degree, so the limit is the ratio of leading coefficients.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac5x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{5}{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "A constant divided by $x$ tends to $0$ as $x$ grows.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Choose the correct rational-limit rule at infinity.",
      promptLatex: "\\frac{a_nx^n+\\cdots}{b_nx^n+\\cdots}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001663-a",
          label: "A",
          bodyMarkdown:
            "For a rational function with equal top and bottom degree, the limit is the ratio of leading coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000001663-b",
          label: "B",
          bodyMarkdown: "For equal degrees, the limit is always $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001663-c",
          label: "C",
          bodyMarkdown: "For equal degrees, add the leading coefficients."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001663-a"]
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "Divide top and bottom by $x^n$; lower powers vanish.",
      solutionLatex: "\\frac{a_n}{b_n}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001664",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: Fill the rationalisation steps for $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
      promptLatex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000016791",
            promptMarkdown: "Expression after rationalising.",
            acceptedLatex: ["\\frac{x}{\\sqrt{x^2+x}+x}", "x/(\\sqrt{x^2+x}+x)"],
            hintMarkdown: "Multiply by the conjugate and simplify the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000016792",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac{1}{2}", "1/2"],
            hintMarkdown: "Divide numerator and denominator by $x$."
          }
        ]
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Rationalising gives $\\frac{x}{\\sqrt{x^2+x}+x}=\\frac{1}{\\sqrt{1+1/x}+1}$, whose limit is $\\frac12$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001665",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: If $-\\frac1x\\le f(x)\\le\\frac1x$ for sufficiently large $x$, find $\\lim_{x\\to\\infty}f(x)$.",
      promptLatex: "-\\frac1x\\le f(x)\\le\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Both bounding functions tend to $0$, so the pinching theorem gives the limit.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001671",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The numerator and denominator have the same degree, so the limit is the ratio of leading coefficients.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001672",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac5x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{5}{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "A constant divided by $x$ tends to $0$ as $x$ grows.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001673",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Choose the correct rational-limit rule at infinity.",
      promptLatex: "\\frac{a_nx^n+\\cdots}{b_nx^n+\\cdots}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001673-a",
          label: "A",
          bodyMarkdown:
            "For a rational function with equal top and bottom degree, the limit is the ratio of leading coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000001673-b",
          label: "B",
          bodyMarkdown: "For equal degrees, the limit is always $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001673-c",
          label: "C",
          bodyMarkdown: "For equal degrees, add the leading coefficients."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001673-a"]
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "Divide top and bottom by $x^n$; lower powers vanish.",
      solutionLatex: "\\frac{a_n}{b_n}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001674",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: Fill the rationalisation steps for $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
      promptLatex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000016891",
            promptMarkdown: "Expression after rationalising.",
            acceptedLatex: ["\\frac{x}{\\sqrt{x^2+x}+x}", "x/(\\sqrt{x^2+x}+x)"],
            hintMarkdown: "Multiply by the conjugate and simplify the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000016892",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac{1}{2}", "1/2"],
            hintMarkdown: "Divide numerator and denominator by $x$."
          }
        ]
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Rationalising gives $\\frac{x}{\\sqrt{x^2+x}+x}=\\frac{1}{\\sqrt{1+1/x}+1}$, whose limit is $\\frac12$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001675",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: If $-\\frac1x\\le f(x)\\le\\frac1x$ for sufficiently large $x$, find $\\lim_{x\\to\\infty}f(x)$.",
      promptLatex: "-\\frac1x\\le f(x)\\le\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Both bounding functions tend to $0$, so the pinching theorem gives the limit.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001681",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The numerator and denominator have the same degree, so the limit is the ratio of leading coefficients.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001682",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac5x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{5}{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "A constant divided by $x$ tends to $0$ as $x$ grows.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001683",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Choose the correct rational-limit rule at infinity.",
      promptLatex: "\\frac{a_nx^n+\\cdots}{b_nx^n+\\cdots}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001683-a",
          label: "A",
          bodyMarkdown:
            "For a rational function with equal top and bottom degree, the limit is the ratio of leading coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000001683-b",
          label: "B",
          bodyMarkdown: "For equal degrees, the limit is always $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001683-c",
          label: "C",
          bodyMarkdown: "For equal degrees, add the leading coefficients."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001683-a"]
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "Divide top and bottom by $x^n$; lower powers vanish.",
      solutionLatex: "\\frac{a_n}{b_n}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001684",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: Fill the rationalisation steps for $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
      promptLatex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000016991",
            promptMarkdown: "Expression after rationalising.",
            acceptedLatex: ["\\frac{x}{\\sqrt{x^2+x}+x}", "x/(\\sqrt{x^2+x}+x)"],
            hintMarkdown: "Multiply by the conjugate and simplify the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000016992",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac{1}{2}", "1/2"],
            hintMarkdown: "Divide numerator and denominator by $x$."
          }
        ]
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Rationalising gives $\\frac{x}{\\sqrt{x^2+x}+x}=\\frac{1}{\\sqrt{1+1/x}+1}$, whose limit is $\\frac12$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001685",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: If $-\\frac1x\\le f(x)\\le\\frac1x$ for sufficiently large $x$, find $\\lim_{x\\to\\infty}f(x)$.",
      promptLatex: "-\\frac1x\\le f(x)\\le\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Both bounding functions tend to $0$, so the pinching theorem gives the limit.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001691",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The numerator and denominator have the same degree, so the limit is the ratio of leading coefficients.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001692",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac5x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{5}{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "A constant divided by $x$ tends to $0$ as $x$ grows.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001693",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Choose the correct rational-limit rule at infinity.",
      promptLatex: "\\frac{a_nx^n+\\cdots}{b_nx^n+\\cdots}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001693-a",
          label: "A",
          bodyMarkdown:
            "For a rational function with equal top and bottom degree, the limit is the ratio of leading coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000001693-b",
          label: "B",
          bodyMarkdown: "For equal degrees, the limit is always $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001693-c",
          label: "C",
          bodyMarkdown: "For equal degrees, add the leading coefficients."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001693-a"]
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "Divide top and bottom by $x^n$; lower powers vanish.",
      solutionLatex: "\\frac{a_n}{b_n}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001694",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: Fill the rationalisation steps for $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
      promptLatex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017091",
            promptMarkdown: "Expression after rationalising.",
            acceptedLatex: ["\\frac{x}{\\sqrt{x^2+x}+x}", "x/(\\sqrt{x^2+x}+x)"],
            hintMarkdown: "Multiply by the conjugate and simplify the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000017092",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac{1}{2}", "1/2"],
            hintMarkdown: "Divide numerator and denominator by $x$."
          }
        ]
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Rationalising gives $\\frac{x}{\\sqrt{x^2+x}+x}=\\frac{1}{\\sqrt{1+1/x}+1}$, whose limit is $\\frac12$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001695",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: If $-\\frac1x\\le f(x)\\le\\frac1x$ for sufficiently large $x$, find $\\lim_{x\\to\\infty}f(x)$.",
      promptLatex: "-\\frac1x\\le f(x)\\le\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Both bounding functions tend to $0$, so the pinching theorem gives the limit.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001701",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The numerator and denominator have the same degree, so the limit is the ratio of leading coefficients.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001702",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac5x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{5}{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "A constant divided by $x$ tends to $0$ as $x$ grows.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001703",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Choose the correct rational-limit rule at infinity.",
      promptLatex: "\\frac{a_nx^n+\\cdots}{b_nx^n+\\cdots}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001703-a",
          label: "A",
          bodyMarkdown:
            "For a rational function with equal top and bottom degree, the limit is the ratio of leading coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000001703-b",
          label: "B",
          bodyMarkdown: "For equal degrees, the limit is always $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001703-c",
          label: "C",
          bodyMarkdown: "For equal degrees, add the leading coefficients."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001703-a"]
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "Divide top and bottom by $x^n$; lower powers vanish.",
      solutionLatex: "\\frac{a_n}{b_n}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001704",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: Fill the rationalisation steps for $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
      promptLatex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017191",
            promptMarkdown: "Expression after rationalising.",
            acceptedLatex: ["\\frac{x}{\\sqrt{x^2+x}+x}", "x/(\\sqrt{x^2+x}+x)"],
            hintMarkdown: "Multiply by the conjugate and simplify the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000017192",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac{1}{2}", "1/2"],
            hintMarkdown: "Divide numerator and denominator by $x$."
          }
        ]
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Rationalising gives $\\frac{x}{\\sqrt{x^2+x}+x}=\\frac{1}{\\sqrt{1+1/x}+1}$, whose limit is $\\frac12$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001705",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: If $-\\frac1x\\le f(x)\\le\\frac1x$ for sufficiently large $x$, find $\\lim_{x\\to\\infty}f(x)$.",
      promptLatex: "-\\frac1x\\le f(x)\\le\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Both bounding functions tend to $0$, so the pinching theorem gives the limit.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001711",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.1-H: Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The numerator and denominator have the same degree, so the limit is the ratio of leading coefficients.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-H", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001712",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.1-H: Evaluate $\\lim_{x\\to\\infty}\\frac5x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{5}{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "A constant divided by $x$ tends to $0$ as $x$ grows.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-H", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001713",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.1-H: Choose the correct rational-limit rule at infinity.",
      promptLatex: "\\frac{a_nx^n+\\cdots}{b_nx^n+\\cdots}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001713-a",
          label: "A",
          bodyMarkdown:
            "For a rational function with equal top and bottom degree, the limit is the ratio of leading coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000001713-b",
          label: "B",
          bodyMarkdown: "For equal degrees, the limit is always $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001713-c",
          label: "C",
          bodyMarkdown: "For equal degrees, add the leading coefficients."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001713-a"]
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "Divide top and bottom by $x^n$; lower powers vanish.",
      solutionLatex: "\\frac{a_n}{b_n}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-H", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001714",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.1-H: Fill the rationalisation steps for $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
      promptLatex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017291",
            promptMarkdown: "Expression after rationalising.",
            acceptedLatex: ["\\frac{x}{\\sqrt{x^2+x}+x}", "x/(\\sqrt{x^2+x}+x)"],
            hintMarkdown: "Multiply by the conjugate and simplify the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000017292",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac{1}{2}", "1/2"],
            hintMarkdown: "Divide numerator and denominator by $x$."
          }
        ]
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Rationalising gives $\\frac{x}{\\sqrt{x^2+x}+x}=\\frac{1}{\\sqrt{1+1/x}+1}$, whose limit is $\\frac12$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-H", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001715",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.1-H: If $-\\frac1x\\le f(x)\\le\\frac1x$ for sufficiently large $x$, find $\\lim_{x\\to\\infty}f(x)$.",
      promptLatex: "-\\frac1x\\le f(x)\\le\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Both bounding functions tend to $0$, so the pinching theorem gives the limit.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-H", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001721",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.1-C: Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The numerator and denominator have the same degree, so the limit is the ratio of leading coefficients.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001722",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.1-C: Evaluate $\\lim_{x\\to\\infty}\\frac5x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{5}{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "A constant divided by $x$ tends to $0$ as $x$ grows.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001723",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.1-C: Choose the correct rational-limit rule at infinity.",
      promptLatex: "\\frac{a_nx^n+\\cdots}{b_nx^n+\\cdots}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001723-a",
          label: "A",
          bodyMarkdown:
            "For a rational function with equal top and bottom degree, the limit is the ratio of leading coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000001723-b",
          label: "B",
          bodyMarkdown: "For equal degrees, the limit is always $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001723-c",
          label: "C",
          bodyMarkdown: "For equal degrees, add the leading coefficients."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001723-a"]
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "Divide top and bottom by $x^n$; lower powers vanish.",
      solutionLatex: "\\frac{a_n}{b_n}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001724",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.1-C: Fill the rationalisation steps for $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
      promptLatex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017391",
            promptMarkdown: "Expression after rationalising.",
            acceptedLatex: ["\\frac{x}{\\sqrt{x^2+x}+x}", "x/(\\sqrt{x^2+x}+x)"],
            hintMarkdown: "Multiply by the conjugate and simplify the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000017392",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac{1}{2}", "1/2"],
            hintMarkdown: "Divide numerator and denominator by $x$."
          }
        ]
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Rationalising gives $\\frac{x}{\\sqrt{x^2+x}+x}=\\frac{1}{\\sqrt{1+1/x}+1}$, whose limit is $\\frac12$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001725",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.1-C: If $-\\frac1x\\le f(x)\\le\\frac1x$ for sufficiently large $x$, find $\\lim_{x\\to\\infty}f(x)$.",
      promptLatex: "-\\frac1x\\le f(x)\\le\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.1 Limits at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Both bounding functions tend to $0$, so the pinching theorem gives the limit.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001731",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.2-D: In the epsilon-M definition, type the output condition that must hold after $x>M$.",
      promptLatex: "\\lim_{x\\to\\infty}f(x)=L",
      validation: {
        kind: "latex",
        acceptedLatex: ["|f(x)-L|<\\epsilon"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.2 Definition of limit at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The graph must lie inside the vertical $\\epsilon$-band around $L$.",
      solutionLatex: "|f(x)-L|<\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "definition",
        "C2.2-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000001732",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.2-D: Type the threshold condition on $x$ in the epsilon-M definition.",
      promptLatex: "\\forall\\epsilon>0\\ \\exists M",
      validation: {
        kind: "latex",
        acceptedLatex: ["x>M"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.2 Definition of limit at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The definition controls the tail of the graph to the right of $M$.",
      solutionLatex: "x>M",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "definition",
        "C2.2-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000001733",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.2-D: Choose the correct meaning of the formal definition.",
      promptLatex: "\\epsilon\\text{-}M",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001733-a",
          label: "A",
          bodyMarkdown:
            "For every epsilon greater than zero, there is an M such that $x>M$ forces $f(x)$ inside the epsilon band."
        },
        {
          id: "00000007-0000-4000-8000-000000001733-b",
          label: "B",
          bodyMarkdown: "There is one fixed epsilon that works for every limit."
        },
        {
          id: "00000007-0000-4000-8000-000000001733-c",
          label: "C",
          bodyMarkdown: "The value $M$ must be the same for all choices of epsilon."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001733-a"]
      },
      hints: [
        "Classify the limit in C2.2 Definition of limit at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The tolerance is chosen first; the threshold may depend on that tolerance.",
      solutionLatex:
        "\\forall\\epsilon>0\\ \\exists M\\ \\forall x>M:\\ |f(x)-L|<\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "definition",
        "C2.2-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001734",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.2-D: Fill the quantifier structure for the epsilon-M definition.",
      promptLatex: "\\lim_{x\\to\\infty}f(x)=L",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017491",
            promptMarkdown: "First chosen quantity.",
            acceptedLatex: ["\\epsilon>0"],
            hintMarkdown: "The tolerance is chosen before the threshold."
          },
          {
            id: "00000012-0000-4000-8000-000000017492",
            promptMarkdown: "Threshold quantity.",
            acceptedLatex: ["M"],
            hintMarkdown: "The threshold may depend on $\\epsilon$."
          }
        ]
      },
      hints: [
        "Classify the limit in C2.2 Definition of limit at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The order is tolerance first, threshold second, then every sufficiently large $x$.",
      solutionLatex:
        "\\forall\\epsilon>0\\ \\exists M\\ \\forall x>M:\\ |f(x)-L|<\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "definition",
        "C2.2-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001735",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C2.2-D: For $f(x)=1/x$ and $\\epsilon=0.1$, enter a suitable threshold $M$.",
      promptLatex: "\\frac1x<0.1",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.2 Definition of limit at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "The condition $1/x<0.1$ is guaranteed when $x>10$.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "definition",
        "C2.2-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001741",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.2-C: In the epsilon-M definition, type the output condition that must hold after $x>M$.",
      promptLatex: "\\lim_{x\\to\\infty}f(x)=L",
      validation: {
        kind: "latex",
        acceptedLatex: ["|f(x)-L|<\\epsilon"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.2 Definition of limit at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The graph must lie inside the vertical $\\epsilon$-band around $L$.",
      solutionLatex: "|f(x)-L|<\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "computation",
        "C2.2-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000001742",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.2-C: Type the threshold condition on $x$ in the epsilon-M definition.",
      promptLatex: "\\forall\\epsilon>0\\ \\exists M",
      validation: {
        kind: "latex",
        acceptedLatex: ["x>M"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.2 Definition of limit at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The definition controls the tail of the graph to the right of $M$.",
      solutionLatex: "x>M",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "computation",
        "C2.2-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000001743",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.2-C: Choose the correct meaning of the formal definition.",
      promptLatex: "\\epsilon\\text{-}M",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001743-a",
          label: "A",
          bodyMarkdown:
            "For every epsilon greater than zero, there is an M such that $x>M$ forces $f(x)$ inside the epsilon band."
        },
        {
          id: "00000007-0000-4000-8000-000000001743-b",
          label: "B",
          bodyMarkdown: "There is one fixed epsilon that works for every limit."
        },
        {
          id: "00000007-0000-4000-8000-000000001743-c",
          label: "C",
          bodyMarkdown: "The value $M$ must be the same for all choices of epsilon."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001743-a"]
      },
      hints: [
        "Classify the limit in C2.2 Definition of limit at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The tolerance is chosen first; the threshold may depend on that tolerance.",
      solutionLatex:
        "\\forall\\epsilon>0\\ \\exists M\\ \\forall x>M:\\ |f(x)-L|<\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "computation",
        "C2.2-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001744",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.2-C: Fill the quantifier structure for the epsilon-M definition.",
      promptLatex: "\\lim_{x\\to\\infty}f(x)=L",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017591",
            promptMarkdown: "First chosen quantity.",
            acceptedLatex: ["\\epsilon>0"],
            hintMarkdown: "The tolerance is chosen before the threshold."
          },
          {
            id: "00000012-0000-4000-8000-000000017592",
            promptMarkdown: "Threshold quantity.",
            acceptedLatex: ["M"],
            hintMarkdown: "The threshold may depend on $\\epsilon$."
          }
        ]
      },
      hints: [
        "Classify the limit in C2.2 Definition of limit at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The order is tolerance first, threshold second, then every sufficiently large $x$.",
      solutionLatex:
        "\\forall\\epsilon>0\\ \\exists M\\ \\forall x>M:\\ |f(x)-L|<\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "computation",
        "C2.2-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001745",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C2.2-C: For $f(x)=1/x$ and $\\epsilon=0.1$, enter a suitable threshold $M$.",
      promptLatex: "\\frac1x<0.1",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.2 Definition of limit at infinity: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "The condition $1/x<0.1$ is guaranteed when $x>10$.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "computation",
        "C2.2-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001751",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C2.3-P: For the proof of $\\lim_{x\\to\\infty}\\frac1x=0$, type a suitable condition on $M$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac1x=0",
      validation: {
        kind: "latex",
        acceptedLatex: ["M>\\frac{1}{\\epsilon}", "M=\\frac{1}{\\epsilon}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.3 Proving limits from the definition: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "If $x>M>1/\\epsilon$, then $1/x<\\epsilon$.",
      solutionLatex: "M>\\frac1\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ],
      tags: ["C2", "C2.3", "proof", "C2.3-P", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000001752",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C2.3-P: For $f(x)=1/x$ and $\\epsilon=0.01$, enter the standard threshold $M$.",
      promptLatex: "\\epsilon=0.01,\\quad f(x)=\\frac1x",
      validation: {
        kind: "numeric",
        expected: 100,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.3 Proving limits from the definition: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "Choose $M=1/\\epsilon=100$.",
      solutionLatex: "100",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ],
      tags: ["C2", "C2.3", "proof", "C2.3-P", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001753",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C2.3-P: Choose the reliable epsilon-M proof habit.",
      promptLatex: "|f(x)-L|<\\epsilon",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001753-a",
          label: "A",
          bodyMarkdown:
            "Work backwards from $|f(x)-L|<\\epsilon$, then present the proof forwards from 'let $\\epsilon>0$'."
        },
        {
          id: "00000007-0000-4000-8000-000000001753-b",
          label: "B",
          bodyMarkdown: "Start by choosing a numerical value for epsilon."
        },
        {
          id: "00000007-0000-4000-8000-000000001753-c",
          label: "C",
          bodyMarkdown: "Assume the limit is true and quote a graph."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001753-a"]
      },
      hints: [
        "Classify the limit in C2.3 Proving limits from the definition: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The scratch work finds a threshold; the final proof verifies it.",
      solutionLatex: "\\text{work backwards, write forwards}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ],
      tags: ["C2", "C2.3", "proof", "C2.3-P", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001761",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.3-C: For the proof of $\\lim_{x\\to\\infty}\\frac1x=0$, type a suitable condition on $M$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac1x=0",
      validation: {
        kind: "latex",
        acceptedLatex: ["M>\\frac{1}{\\epsilon}", "M=\\frac{1}{\\epsilon}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.3 Proving limits from the definition: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "If $x>M>1/\\epsilon$, then $1/x<\\epsilon$.",
      solutionLatex: "M>\\frac1\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      tags: [
        "C2",
        "C2.3",
        "computation",
        "C2.3-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000001762",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C2.3-C: For $f(x)=1/x$ and $\\epsilon=0.01$, enter the standard threshold $M$.",
      promptLatex: "\\epsilon=0.01,\\quad f(x)=\\frac1x",
      validation: {
        kind: "numeric",
        expected: 100,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.3 Proving limits from the definition: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "Choose $M=1/\\epsilon=100$.",
      solutionLatex: "100",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      tags: [
        "C2",
        "C2.3",
        "computation",
        "C2.3-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001763",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.3-C: Choose the reliable epsilon-M proof habit.",
      promptLatex: "|f(x)-L|<\\epsilon",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001763-a",
          label: "A",
          bodyMarkdown:
            "Work backwards from $|f(x)-L|<\\epsilon$, then present the proof forwards from 'let $\\epsilon>0$'."
        },
        {
          id: "00000007-0000-4000-8000-000000001763-b",
          label: "B",
          bodyMarkdown: "Start by choosing a numerical value for epsilon."
        },
        {
          id: "00000007-0000-4000-8000-000000001763-c",
          label: "C",
          bodyMarkdown: "Assume the limit is true and quote a graph."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001763-a"]
      },
      hints: [
        "Classify the limit in C2.3 Proving limits from the definition: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The scratch work finds a threshold; the final proof verifies it.",
      solutionLatex: "\\text{work backwards, write forwards}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      tags: [
        "C2",
        "C2.3",
        "computation",
        "C2.3-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001764",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C2.3-C: Fill the key inequalities in the proof that $1/x\\to0$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac1x=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017791",
            promptMarkdown: "Target inequality.",
            acceptedLatex: ["\\frac{1}{x}<\\epsilon", "1/x<\\epsilon"],
            hintMarkdown: "For $x>0$, the absolute value is just $1/x$."
          },
          {
            id: "00000012-0000-4000-8000-000000017792",
            promptMarkdown: "Sufficient condition on $x$.",
            acceptedLatex: ["x>\\frac{1}{\\epsilon}", "x>1/\\epsilon"],
            hintMarkdown: "Solve the target inequality for $x$."
          }
        ]
      },
      hints: [
        "Classify the limit in C2.3 Proving limits from the definition: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Let $\\epsilon>0$ and choose $M=1/\\epsilon$. Then $x>M$ implies $1/x<\\epsilon$.",
      solutionLatex: "M=\\frac1\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      tags: [
        "C2",
        "C2.3",
        "computation",
        "C2.3-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001765",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.3-C: Evaluate $\\lim_{x\\to\\infty}\\frac1{x^2}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac1{x^2}",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.3 Proving limits from the definition: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The reciprocal square tends to zero; an epsilon-M proof can use $M>1/\\sqrt{\\epsilon}$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      tags: [
        "C2",
        "C2.3",
        "computation",
        "C2.3-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001771",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown:
        "C2.4-P: Type the sum law conclusion when $f(x)\\to L$ and $g(x)\\to M$ as $x\\to\\infty$.",
      promptLatex: "f(x)\\to L,\\quad g(x)\\to M",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim_{x\\to\\infty}(f(x)+g(x))=L+M"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.4 Proofs of basic limit results: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The sum law follows by splitting the error into two small pieces.",
      solutionLatex: "\\lim_{x\\to\\infty}(f(x)+g(x))=L+M",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ],
      tags: ["C2", "C2.4", "proof", "C2.4-P", "exam-style", "authored-c2-practice"],
      isExtension: true,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001772",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      kind: "numeric",
      difficulty: 3,
      promptMarkdown:
        "C2.4-P: If $\\lim f(x)=2$ and $\\lim g(x)=3$, enter $\\lim(f(x)+g(x))$.",
      promptLatex: "\\lim f(x)=2,\\quad \\lim g(x)=3",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.4 Proofs of basic limit results: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "The sum limit is $2+3=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ],
      tags: ["C2", "C2.4", "proof", "C2.4-P", "exam-style", "authored-c2-practice"],
      isExtension: true,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001781",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C2.4-H: Type the sum law conclusion when $f(x)\\to L$ and $g(x)\\to M$ as $x\\to\\infty$.",
      promptLatex: "f(x)\\to L,\\quad g(x)\\to M",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim_{x\\to\\infty}(f(x)+g(x))=L+M"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.4 Proofs of basic limit results: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The sum law follows by splitting the error into two small pieces.",
      solutionLatex: "\\lim_{x\\to\\infty}(f(x)+g(x))=L+M",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ],
      tags: ["C2", "C2.4", "theorem", "C2.4-H", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001782",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C2.4-H: If $\\lim f(x)=2$ and $\\lim g(x)=3$, enter $\\lim(f(x)+g(x))$.",
      promptLatex: "\\lim f(x)=2,\\quad \\lim g(x)=3",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.4 Proofs of basic limit results: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "The sum limit is $2+3=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ],
      tags: ["C2", "C2.4", "theorem", "C2.4-H", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001783",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C2.4-H: Choose the standard proof move for the sum law.",
      promptLatex: "|f+g-(L+M)|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001783-a",
          label: "A",
          bodyMarkdown:
            "Use $\\epsilon/2$ for each term, then take the larger threshold."
        },
        {
          id: "00000007-0000-4000-8000-000000001783-b",
          label: "B",
          bodyMarkdown: "Use the same $M$ without checking both functions."
        },
        {
          id: "00000007-0000-4000-8000-000000001783-c",
          label: "C",
          bodyMarkdown:
            "Use $2\\epsilon$ for each term and hope the total is smaller than $\\epsilon$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001783-a"]
      },
      hints: [
        "Classify the limit in C2.4 Proofs of basic limit results: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The triangle inequality reduces the proof to two separate limit estimates.",
      solutionLatex: "\\frac\\epsilon2+\\frac\\epsilon2=\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ],
      tags: ["C2", "C2.4", "theorem", "C2.4-H", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001791",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.5-D: Type the one-sided equality condition required for a two-sided limit to exist.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
          "\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The two-sided limit exists only when left and right limiting values agree.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001792",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.5-D: Evaluate $\\lim_{x\\to1}(x^2+1)$.",
      promptLatex: "\\lim_{x\\to1}(x^2+1)",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "The polynomial is continuous, so substitute $x=1$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001793",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.5-D: Choose the correct two-sided limit condition.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001793-a",
          label: "A",
          bodyMarkdown:
            "A two-sided limit exists only when left and right limits exist and are equal."
        },
        {
          id: "00000007-0000-4000-8000-000000001793-b",
          label: "B",
          bodyMarkdown: "A two-sided limit exists whenever the function value exists."
        },
        {
          id: "00000007-0000-4000-8000-000000001793-c",
          label: "C",
          bodyMarkdown: "A two-sided limit only needs the right-hand limit."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001793-a"]
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The function value at $a$ is relevant to continuity, not to existence of the limit by itself.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001794",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.5-D: Fill the removable-discontinuity calculation for $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$.",
      promptLatex: "\\lim_{x\\to1}\\frac{x^2-1}{x-1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000018091",
            promptMarkdown: "Simplified nearby expression.",
            acceptedLatex: ["x+1"],
            hintMarkdown: "Factor $x^2-1$ and cancel for $x\\ne1$."
          },
          {
            id: "00000012-0000-4000-8000-000000018092",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Now take the limit of $x+1$ at $x=1$."
          }
        ]
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Although the original expression is undefined at $1$, the limit of the simplified nearby expression is $2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001795",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.5-D: Use pinching to evaluate $\\lim_{x\\to0}x\\sin(1/x)$.",
      promptLatex: "\\lim_{x\\to0}x\\sin\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Since $-|x|\\le x\\sin(1/x)\\le |x|$, both bounds tend to $0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001801",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.5-T: Type the one-sided equality condition required for a two-sided limit to exist.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
          "\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The two-sided limit exists only when left and right limiting values agree.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001802",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Evaluate $\\lim_{x\\to1}(x^2+1)$.",
      promptLatex: "\\lim_{x\\to1}(x^2+1)",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "The polynomial is continuous, so substitute $x=1$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001803",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Choose the correct two-sided limit condition.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001803-a",
          label: "A",
          bodyMarkdown:
            "A two-sided limit exists only when left and right limits exist and are equal."
        },
        {
          id: "00000007-0000-4000-8000-000000001803-b",
          label: "B",
          bodyMarkdown: "A two-sided limit exists whenever the function value exists."
        },
        {
          id: "00000007-0000-4000-8000-000000001803-c",
          label: "C",
          bodyMarkdown: "A two-sided limit only needs the right-hand limit."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001803-a"]
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The function value at $a$ is relevant to continuity, not to existence of the limit by itself.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001804",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.5-T: Fill the removable-discontinuity calculation for $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$.",
      promptLatex: "\\lim_{x\\to1}\\frac{x^2-1}{x-1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000018191",
            promptMarkdown: "Simplified nearby expression.",
            acceptedLatex: ["x+1"],
            hintMarkdown: "Factor $x^2-1$ and cancel for $x\\ne1$."
          },
          {
            id: "00000012-0000-4000-8000-000000018192",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Now take the limit of $x+1$ at $x=1$."
          }
        ]
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Although the original expression is undefined at $1$, the limit of the simplified nearby expression is $2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001805",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Use pinching to evaluate $\\lim_{x\\to0}x\\sin(1/x)$.",
      promptLatex: "\\lim_{x\\to0}x\\sin\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Since $-|x|\\le x\\sin(1/x)\\le |x|$, both bounds tend to $0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001811",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.5-T: Type the one-sided equality condition required for a two-sided limit to exist.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
          "\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The two-sided limit exists only when left and right limiting values agree.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001812",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Evaluate $\\lim_{x\\to1}(x^2+1)$.",
      promptLatex: "\\lim_{x\\to1}(x^2+1)",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "The polynomial is continuous, so substitute $x=1$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001813",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Choose the correct two-sided limit condition.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001813-a",
          label: "A",
          bodyMarkdown:
            "A two-sided limit exists only when left and right limits exist and are equal."
        },
        {
          id: "00000007-0000-4000-8000-000000001813-b",
          label: "B",
          bodyMarkdown: "A two-sided limit exists whenever the function value exists."
        },
        {
          id: "00000007-0000-4000-8000-000000001813-c",
          label: "C",
          bodyMarkdown: "A two-sided limit only needs the right-hand limit."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001813-a"]
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The function value at $a$ is relevant to continuity, not to existence of the limit by itself.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001814",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.5-T: Fill the removable-discontinuity calculation for $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$.",
      promptLatex: "\\lim_{x\\to1}\\frac{x^2-1}{x-1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000018291",
            promptMarkdown: "Simplified nearby expression.",
            acceptedLatex: ["x+1"],
            hintMarkdown: "Factor $x^2-1$ and cancel for $x\\ne1$."
          },
          {
            id: "00000012-0000-4000-8000-000000018292",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Now take the limit of $x+1$ at $x=1$."
          }
        ]
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Although the original expression is undefined at $1$, the limit of the simplified nearby expression is $2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001815",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Use pinching to evaluate $\\lim_{x\\to0}x\\sin(1/x)$.",
      promptLatex: "\\lim_{x\\to0}x\\sin\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Since $-|x|\\le x\\sin(1/x)\\le |x|$, both bounds tend to $0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001821",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.5-T: Type the one-sided equality condition required for a two-sided limit to exist.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
          "\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The two-sided limit exists only when left and right limiting values agree.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001822",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Evaluate $\\lim_{x\\to1}(x^2+1)$.",
      promptLatex: "\\lim_{x\\to1}(x^2+1)",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "The polynomial is continuous, so substitute $x=1$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001823",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Choose the correct two-sided limit condition.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001823-a",
          label: "A",
          bodyMarkdown:
            "A two-sided limit exists only when left and right limits exist and are equal."
        },
        {
          id: "00000007-0000-4000-8000-000000001823-b",
          label: "B",
          bodyMarkdown: "A two-sided limit exists whenever the function value exists."
        },
        {
          id: "00000007-0000-4000-8000-000000001823-c",
          label: "C",
          bodyMarkdown: "A two-sided limit only needs the right-hand limit."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001823-a"]
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The function value at $a$ is relevant to continuity, not to existence of the limit by itself.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001824",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.5-T: Fill the removable-discontinuity calculation for $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$.",
      promptLatex: "\\lim_{x\\to1}\\frac{x^2-1}{x-1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000018391",
            promptMarkdown: "Simplified nearby expression.",
            acceptedLatex: ["x+1"],
            hintMarkdown: "Factor $x^2-1$ and cancel for $x\\ne1$."
          },
          {
            id: "00000012-0000-4000-8000-000000018392",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Now take the limit of $x+1$ at $x=1$."
          }
        ]
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Although the original expression is undefined at $1$, the limit of the simplified nearby expression is $2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001825",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Use pinching to evaluate $\\lim_{x\\to0}x\\sin(1/x)$.",
      promptLatex: "\\lim_{x\\to0}x\\sin\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Since $-|x|\\le x\\sin(1/x)\\le |x|$, both bounds tend to $0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001831",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.5-H: Type the one-sided equality condition required for a two-sided limit to exist.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
          "\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The two-sided limit exists only when left and right limiting values agree.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-H", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001832",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.5-H: Evaluate $\\lim_{x\\to1}(x^2+1)$.",
      promptLatex: "\\lim_{x\\to1}(x^2+1)",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "The polynomial is continuous, so substitute $x=1$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-H", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001833",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.5-H: Choose the correct two-sided limit condition.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001833-a",
          label: "A",
          bodyMarkdown:
            "A two-sided limit exists only when left and right limits exist and are equal."
        },
        {
          id: "00000007-0000-4000-8000-000000001833-b",
          label: "B",
          bodyMarkdown: "A two-sided limit exists whenever the function value exists."
        },
        {
          id: "00000007-0000-4000-8000-000000001833-c",
          label: "C",
          bodyMarkdown: "A two-sided limit only needs the right-hand limit."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001833-a"]
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The function value at $a$ is relevant to continuity, not to existence of the limit by itself.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-H", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001834",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.5-H: Fill the removable-discontinuity calculation for $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$.",
      promptLatex: "\\lim_{x\\to1}\\frac{x^2-1}{x-1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000018491",
            promptMarkdown: "Simplified nearby expression.",
            acceptedLatex: ["x+1"],
            hintMarkdown: "Factor $x^2-1$ and cancel for $x\\ne1$."
          },
          {
            id: "00000012-0000-4000-8000-000000018492",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Now take the limit of $x+1$ at $x=1$."
          }
        ]
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Although the original expression is undefined at $1$, the limit of the simplified nearby expression is $2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-H", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001835",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.5-H: Use pinching to evaluate $\\lim_{x\\to0}x\\sin(1/x)$.",
      promptLatex: "\\lim_{x\\to0}x\\sin\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Since $-|x|\\le x\\sin(1/x)\\le |x|$, both bounds tend to $0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-H", "exam-style", "authored-c2-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001841",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.5-C: Type the one-sided equality condition required for a two-sided limit to exist.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
          "\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The two-sided limit exists only when left and right limiting values agree.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "computation",
        "C2.5-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001842",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.5-C: Evaluate $\\lim_{x\\to1}(x^2+1)$.",
      promptLatex: "\\lim_{x\\to1}(x^2+1)",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "The polynomial is continuous, so substitute $x=1$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "computation",
        "C2.5-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001843",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.5-C: Choose the correct two-sided limit condition.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001843-a",
          label: "A",
          bodyMarkdown:
            "A two-sided limit exists only when left and right limits exist and are equal."
        },
        {
          id: "00000007-0000-4000-8000-000000001843-b",
          label: "B",
          bodyMarkdown: "A two-sided limit exists whenever the function value exists."
        },
        {
          id: "00000007-0000-4000-8000-000000001843-c",
          label: "C",
          bodyMarkdown: "A two-sided limit only needs the right-hand limit."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001843-a"]
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "The function value at $a$ is relevant to continuity, not to existence of the limit by itself.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "computation",
        "C2.5-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001844",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.5-C: Fill the removable-discontinuity calculation for $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$.",
      promptLatex: "\\lim_{x\\to1}\\frac{x^2-1}{x-1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000018591",
            promptMarkdown: "Simplified nearby expression.",
            acceptedLatex: ["x+1"],
            hintMarkdown: "Factor $x^2-1$ and cancel for $x\\ne1$."
          },
          {
            id: "00000012-0000-4000-8000-000000018592",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Now take the limit of $x+1$ at $x=1$."
          }
        ]
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Although the original expression is undefined at $1$, the limit of the simplified nearby expression is $2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "computation",
        "C2.5-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001845",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.5-C: Use pinching to evaluate $\\lim_{x\\to0}x\\sin(1/x)$.",
      promptLatex: "\\lim_{x\\to0}x\\sin\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.5 Limits at a point: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Since $-|x|\\le x\\sin(1/x)\\le |x|$, both bounds tend to $0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "computation",
        "C2.5-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001851",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C2.6-A: Type a Maple-style command for $\\lim_{x\\to\\infty}\\frac1x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\texttt{limit}(1/x,x=\\texttt{infinity})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.6 Maple notes: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Use `infinity` for the direction $x\\to\\infty$ in this local Maple-style syntax.",
      solutionLatex: "\\texttt{limit}(1/x,x=\\texttt{infinity})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ],
      tags: [
        "C2",
        "C2.6",
        "application",
        "C2.6-A",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001852",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C2.6-A: Type a Maple-style command for a left-hand limit at $a$.",
      promptLatex: "\\lim_{x\\to a^-}f(x)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\texttt{limit}(f(x),x=a,\\texttt{left})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.6 Maple notes: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "One-sided commands must state the side of approach explicitly.",
      solutionLatex: "\\texttt{limit}(f(x),x=a,\\texttt{left})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ],
      tags: [
        "C2",
        "C2.6",
        "application",
        "C2.6-A",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001853",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C2.6-A: Choose the correct software-checking habit for C2.",
      promptLatex: "\\texttt{limit}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001853-a",
          label: "A",
          bodyMarkdown:
            "Maple output must still be interpreted with one-sided, domain, and graph checks."
        },
        {
          id: "00000007-0000-4000-8000-000000001853-b",
          label: "B",
          bodyMarkdown: "A Maple limit output automatically proves continuity."
        },
        {
          id: "00000007-0000-4000-8000-000000001853-c",
          label: "C",
          bodyMarkdown: "Graphing replaces the need to simplify an indeterminate form."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001853-a"]
      },
      hints: [
        "Classify the limit in C2.6 Maple notes: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Software is a check; the exam answer needs the mathematical reason.",
      solutionLatex: "\\text{check one-sided behaviour and domains}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ],
      tags: [
        "C2",
        "C2.6",
        "application",
        "C2.6-A",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001861",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C2.P-Q: Type the C2 practice checklist.",
      promptLatex: "C2\\text{ checklist}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\text{form}\\to\\text{method}\\to\\text{hypotheses}\\to\\text{answer}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the limit in C2.P Problems for Chapter 2: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Classifying the limit form first prevents invalid theorem use.",
      solutionLatex:
        "\\text{form}\\to\\text{method}\\to\\text{hypotheses}\\to\\text{answer}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ],
      tags: [
        "C2",
        "C2.P",
        "computation",
        "C2.P-Q",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001862",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown: "C2.P-Q: Evaluate $\\lim_{x\\to\\infty}\\frac1x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac1x",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Classify the limit in C2.P Problems for Chapter 2: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown: "The reciprocal tends to $0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ],
      tags: [
        "C2",
        "C2.P",
        "computation",
        "C2.P-Q",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001863",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C2.P-Q: Choose the safest C2 exam habit.",
      promptLatex: "\\infty-\\infty",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001863-a",
          label: "A",
          bodyMarkdown: "Identify the indeterminate form before applying limit laws."
        },
        {
          id: "00000007-0000-4000-8000-000000001863-b",
          label: "B",
          bodyMarkdown: "Apply quotient laws even when the denominator limit is zero."
        },
        {
          id: "00000007-0000-4000-8000-000000001863-c",
          label: "C",
          bodyMarkdown: "Treat $\\infty-\\infty$ as exactly $0$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001863-a"]
      },
      hints: [
        "Classify the limit in C2.P Problems for Chapter 2: a finite point, a one-sided approach, or x -> infinity, and whether it is an indeterminate form (0/0, inf-inf, inf/inf).",
        "If it is indeterminate, transform before evaluating: factor and cancel, divide by the dominant power, rationalise a root difference, or bound it for the pinching theorem.",
        "Apply the limit laws to the transformed expression and evaluate each piece to get L. Type limits in Maple-style input and show the approach direction for one-sided limits."
      ],
      solutionMarkdown:
        "Indeterminate forms are prompts to simplify, rationalise, factor, or pinch.",
      solutionLatex: "\\text{transform before evaluating}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ],
      tags: [
        "C2",
        "C2.P",
        "computation",
        "C2.P-Q",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000007",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C2",
      topicId: "00000002-0000-4000-8000-000000000007",
      title: "C2 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000001651",
        "00000007-0000-4000-8000-000000001652",
        "00000007-0000-4000-8000-000000001653",
        "00000007-0000-4000-8000-000000001654",
        "00000007-0000-4000-8000-000000001655",
        "00000007-0000-4000-8000-000000001661"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2",
          note: "C2"
        }
      ],
      tags: ["C2", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000060",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C2",
      topicId: "00000002-0000-4000-8000-000000000007",
      widgetKey: "limit-explorer",
      title: "C2: Limit Explorer",
      promptMarkdown:
        "Use the limit explorer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2",
          note: "C2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C2",
      topicId: "00000002-0000-4000-8000-000000000007",
      widgetKey: "c2-limit-infinity",
      title: "C2: c2 limit infinity",
      promptMarkdown:
        "Use the c2 limit infinity to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2",
          note: "C2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C2",
      topicId: "00000002-0000-4000-8000-000000000007",
      widgetKey: "c2-epsilon-m",
      title: "C2: c2 epsilon m",
      promptMarkdown:
        "Use the c2 epsilon m to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2",
          note: "C2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C2",
      topicId: "00000002-0000-4000-8000-000000000007",
      widgetKey: "c2-epsilon-delta",
      title: "C2: c2 epsilon delta",
      promptMarkdown:
        "Use the c2 epsilon delta to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2",
          note: "C2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C2",
      topicId: "00000002-0000-4000-8000-000000000007",
      widgetKey: "c2-limit-laws",
      title: "C2: c2 limit laws",
      promptMarkdown:
        "Use the c2 limit laws to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2",
          note: "C2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C2",
      topicId: "00000002-0000-4000-8000-000000000007",
      widgetKey: "c2-limit-point",
      title: "C2: c2 limit point",
      promptMarkdown:
        "Use the c2 limit point to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2",
          note: "C2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000066",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C2",
      topicId: "00000002-0000-4000-8000-000000000007",
      widgetKey: "maple-sandbox",
      title: "C2: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2",
          note: "C2"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000001651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001651",
      title: "C2.1-D C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001652",
      title: "C2.1-D C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001653",
      title: "C2.1-D C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001654",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001654",
      title: "C2.1-D C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001655",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001655",
      title: "C2.1-D C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001661",
      title: "C2.1-T C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001662",
      title: "C2.1-T C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001663",
      title: "C2.1-T C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001664",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001664",
      title: "C2.1-T C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001665",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001665",
      title: "C2.1-T C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001671",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001671",
      title: "C2.1-T C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001672",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001672",
      title: "C2.1-T C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001673",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001673",
      title: "C2.1-T C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001674",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001674",
      title: "C2.1-T C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001675",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001675",
      title: "C2.1-T C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001681",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001681",
      title: "C2.1-T C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001682",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001682",
      title: "C2.1-T C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001683",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001683",
      title: "C2.1-T C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001684",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001684",
      title: "C2.1-T C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001685",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001685",
      title: "C2.1-T C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001691",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001691",
      title: "C2.1-T C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001692",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001692",
      title: "C2.1-T C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001693",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001693",
      title: "C2.1-T C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001694",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001694",
      title: "C2.1-T C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001695",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001695",
      title: "C2.1-T C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001701",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001701",
      title: "C2.1-T C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001702",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001702",
      title: "C2.1-T C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001703",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001703",
      title: "C2.1-T C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001704",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001704",
      title: "C2.1-T C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001705",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001705",
      title: "C2.1-T C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001711",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001711",
      title: "C2.1-H C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001712",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001712",
      title: "C2.1-H C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001713",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001713",
      title: "C2.1-H C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001714",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001714",
      title: "C2.1-H C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001715",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001715",
      title: "C2.1-H C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001721",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001721",
      title: "C2.1-C C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001722",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001722",
      title: "C2.1-C C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001723",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001723",
      title: "C2.1-C C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001724",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001724",
      title: "C2.1-C C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001725",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001725",
      title: "C2.1-C C2 answer help",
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
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001731",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001731",
      title: "C2.2-D C2 answer help",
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
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001732",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001732",
      title: "C2.2-D C2 answer help",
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
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001733",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001733",
      title: "C2.2-D C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001734",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001734",
      title: "C2.2-D C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001735",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001735",
      title: "C2.2-D C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001741",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001741",
      title: "C2.2-C C2 answer help",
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
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001742",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001742",
      title: "C2.2-C C2 answer help",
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
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001743",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001743",
      title: "C2.2-C C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001744",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001744",
      title: "C2.2-C C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001745",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001745",
      title: "C2.2-C C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001751",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001751",
      title: "C2.3-P C2 answer help",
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
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001752",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001752",
      title: "C2.3-P C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001753",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001753",
      title: "C2.3-P C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001761",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001761",
      title: "C2.3-C C2 answer help",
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
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001762",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001762",
      title: "C2.3-C C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001763",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001763",
      title: "C2.3-C C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001764",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001764",
      title: "C2.3-C C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001765",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001765",
      title: "C2.3-C C2 answer help",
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
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001771",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001771",
      title: "C2.4-P C2 answer help",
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
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001772",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001772",
      title: "C2.4-P C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001781",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001781",
      title: "C2.4-H C2 answer help",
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
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001782",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001782",
      title: "C2.4-H C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001783",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001783",
      title: "C2.4-H C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001791",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001791",
      title: "C2.5-D C2 answer help",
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
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001792",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001792",
      title: "C2.5-D C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001793",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001793",
      title: "C2.5-D C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001794",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001794",
      title: "C2.5-D C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001795",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001795",
      title: "C2.5-D C2 answer help",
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
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001801",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001801",
      title: "C2.5-T C2 answer help",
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
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001802",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001802",
      title: "C2.5-T C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001803",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001803",
      title: "C2.5-T C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001804",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001804",
      title: "C2.5-T C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001805",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001805",
      title: "C2.5-T C2 answer help",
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
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001811",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001811",
      title: "C2.5-T C2 answer help",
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
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001812",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001812",
      title: "C2.5-T C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001813",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001813",
      title: "C2.5-T C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001814",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001814",
      title: "C2.5-T C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001815",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001815",
      title: "C2.5-T C2 answer help",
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
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001821",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001821",
      title: "C2.5-T C2 answer help",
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
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001822",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001822",
      title: "C2.5-T C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001823",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001823",
      title: "C2.5-T C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001824",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001824",
      title: "C2.5-T C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001825",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001825",
      title: "C2.5-T C2 answer help",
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
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001831",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001831",
      title: "C2.5-H C2 answer help",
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
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001832",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001832",
      title: "C2.5-H C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001833",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001833",
      title: "C2.5-H C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001834",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001834",
      title: "C2.5-H C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001835",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001835",
      title: "C2.5-H C2 answer help",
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
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001841",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001841",
      title: "C2.5-C C2 answer help",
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
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001842",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001842",
      title: "C2.5-C C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001843",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001843",
      title: "C2.5-C C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001844",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001844",
      title: "C2.5-C C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001845",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001845",
      title: "C2.5-C C2 answer help",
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
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001851",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001851",
      title: "C2.6-A C2 answer help",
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
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001852",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001852",
      title: "C2.6-A C2 answer help",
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
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001853",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001853",
      title: "C2.6-A C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001861",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001861",
      title: "C2.P-Q C2 answer help",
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
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001862",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001862",
      title: "C2.P-Q C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001863",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001863",
      title: "C2.P-Q C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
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
    id: "00000008-0000-4000-8000-000000000007",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c2-boss",
    title: "C2 Boss Fight: Limits",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000007",
    questionIds: [
      "00000007-0000-4000-8000-000000001651",
      "00000007-0000-4000-8000-000000001652",
      "00000007-0000-4000-8000-000000001653",
      "00000007-0000-4000-8000-000000001655",
      "00000007-0000-4000-8000-000000001661",
      "00000007-0000-4000-8000-000000001662",
      "00000007-0000-4000-8000-000000001663",
      "00000007-0000-4000-8000-000000001665",
      "00000007-0000-4000-8000-000000001671",
      "00000007-0000-4000-8000-000000001672"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000008"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C2",
        note: "C2"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C2.1-D#166",
      code: "C2.1-D",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001651",
        "00000007-0000-4000-8000-000000001652",
        "00000007-0000-4000-8000-000000001653",
        "00000007-0000-4000-8000-000000001654",
        "00000007-0000-4000-8000-000000001655"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c2-limit-infinity",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001651",
        "00000007-0000-4000-8000-000000001652",
        "00000007-0000-4000-8000-000000001653",
        "00000007-0000-4000-8000-000000001655"
      ]
    },
    {
      leafKey: "C2.1-T#167",
      code: "C2.1-T",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001661",
        "00000007-0000-4000-8000-000000001662",
        "00000007-0000-4000-8000-000000001663",
        "00000007-0000-4000-8000-000000001664",
        "00000007-0000-4000-8000-000000001665"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c2-limit-infinity",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001661",
        "00000007-0000-4000-8000-000000001662",
        "00000007-0000-4000-8000-000000001663",
        "00000007-0000-4000-8000-000000001665"
      ]
    },
    {
      leafKey: "C2.1-T#168",
      code: "C2.1-T",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001671",
        "00000007-0000-4000-8000-000000001672",
        "00000007-0000-4000-8000-000000001673",
        "00000007-0000-4000-8000-000000001674",
        "00000007-0000-4000-8000-000000001675"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c2-limit-infinity",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001671",
        "00000007-0000-4000-8000-000000001672",
        "00000007-0000-4000-8000-000000001673",
        "00000007-0000-4000-8000-000000001675"
      ]
    },
    {
      leafKey: "C2.1-T#169",
      code: "C2.1-T",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001681",
        "00000007-0000-4000-8000-000000001682",
        "00000007-0000-4000-8000-000000001683",
        "00000007-0000-4000-8000-000000001684",
        "00000007-0000-4000-8000-000000001685"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c2-limit-infinity",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001681",
        "00000007-0000-4000-8000-000000001682",
        "00000007-0000-4000-8000-000000001683",
        "00000007-0000-4000-8000-000000001685"
      ]
    },
    {
      leafKey: "C2.1-T#170",
      code: "C2.1-T",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001691",
        "00000007-0000-4000-8000-000000001692",
        "00000007-0000-4000-8000-000000001693",
        "00000007-0000-4000-8000-000000001694",
        "00000007-0000-4000-8000-000000001695"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c2-limit-infinity",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001691",
        "00000007-0000-4000-8000-000000001692",
        "00000007-0000-4000-8000-000000001693",
        "00000007-0000-4000-8000-000000001695"
      ]
    },
    {
      leafKey: "C2.1-T#171",
      code: "C2.1-T",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001701",
        "00000007-0000-4000-8000-000000001702",
        "00000007-0000-4000-8000-000000001703",
        "00000007-0000-4000-8000-000000001704",
        "00000007-0000-4000-8000-000000001705"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c2-limit-infinity",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001701",
        "00000007-0000-4000-8000-000000001702",
        "00000007-0000-4000-8000-000000001703",
        "00000007-0000-4000-8000-000000001705"
      ]
    },
    {
      leafKey: "C2.1-H#172",
      code: "C2.1-H",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001711",
        "00000007-0000-4000-8000-000000001712",
        "00000007-0000-4000-8000-000000001713",
        "00000007-0000-4000-8000-000000001714",
        "00000007-0000-4000-8000-000000001715"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c2-limit-infinity",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001711",
        "00000007-0000-4000-8000-000000001712",
        "00000007-0000-4000-8000-000000001713",
        "00000007-0000-4000-8000-000000001715"
      ]
    },
    {
      leafKey: "C2.1-C#173",
      code: "C2.1-C",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001721",
        "00000007-0000-4000-8000-000000001722",
        "00000007-0000-4000-8000-000000001723",
        "00000007-0000-4000-8000-000000001724",
        "00000007-0000-4000-8000-000000001725"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c2-limit-infinity",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001721",
        "00000007-0000-4000-8000-000000001722",
        "00000007-0000-4000-8000-000000001723",
        "00000007-0000-4000-8000-000000001725"
      ]
    },
    {
      leafKey: "C2.2-D#174",
      code: "C2.2-D",
      chapterCode: "C2",
      sectionCode: "C2.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001731",
        "00000007-0000-4000-8000-000000001732",
        "00000007-0000-4000-8000-000000001733",
        "00000007-0000-4000-8000-000000001734",
        "00000007-0000-4000-8000-000000001735"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "c2-epsilon-m",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001731",
        "00000007-0000-4000-8000-000000001732",
        "00000007-0000-4000-8000-000000001733",
        "00000007-0000-4000-8000-000000001735"
      ]
    },
    {
      leafKey: "C2.2-C#175",
      code: "C2.2-C",
      chapterCode: "C2",
      sectionCode: "C2.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001741",
        "00000007-0000-4000-8000-000000001742",
        "00000007-0000-4000-8000-000000001743",
        "00000007-0000-4000-8000-000000001744",
        "00000007-0000-4000-8000-000000001745"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "c2-epsilon-m",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001741",
        "00000007-0000-4000-8000-000000001742",
        "00000007-0000-4000-8000-000000001743",
        "00000007-0000-4000-8000-000000001745"
      ]
    },
    {
      leafKey: "C2.3-P#176",
      code: "C2.3-P",
      chapterCode: "C2",
      sectionCode: "C2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001751",
        "00000007-0000-4000-8000-000000001752",
        "00000007-0000-4000-8000-000000001753"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "c2-epsilon-delta",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001751",
        "00000007-0000-4000-8000-000000001752",
        "00000007-0000-4000-8000-000000001753"
      ]
    },
    {
      leafKey: "C2.3-C#177",
      code: "C2.3-C",
      chapterCode: "C2",
      sectionCode: "C2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001761",
        "00000007-0000-4000-8000-000000001762",
        "00000007-0000-4000-8000-000000001763",
        "00000007-0000-4000-8000-000000001764",
        "00000007-0000-4000-8000-000000001765"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c2-epsilon-delta",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001761",
        "00000007-0000-4000-8000-000000001762",
        "00000007-0000-4000-8000-000000001763",
        "00000007-0000-4000-8000-000000001765"
      ]
    },
    {
      leafKey: "C2.4-P#178",
      code: "C2.4-P",
      chapterCode: "C2",
      sectionCode: "C2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001771",
        "00000007-0000-4000-8000-000000001772"
      ],
      questionKinds: ["free-form-latex", "numeric"],
      questionCount: 2,
      widgetKey: "c2-limit-laws",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 2,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001771",
        "00000007-0000-4000-8000-000000001772"
      ]
    },
    {
      leafKey: "C2.4-H#179",
      code: "C2.4-H",
      chapterCode: "C2",
      sectionCode: "C2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001781",
        "00000007-0000-4000-8000-000000001782",
        "00000007-0000-4000-8000-000000001783"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "c2-limit-laws",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001781",
        "00000007-0000-4000-8000-000000001782",
        "00000007-0000-4000-8000-000000001783"
      ]
    },
    {
      leafKey: "C2.5-D#180",
      code: "C2.5-D",
      chapterCode: "C2",
      sectionCode: "C2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001791",
        "00000007-0000-4000-8000-000000001792",
        "00000007-0000-4000-8000-000000001793",
        "00000007-0000-4000-8000-000000001794",
        "00000007-0000-4000-8000-000000001795"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c2-limit-point",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001791",
        "00000007-0000-4000-8000-000000001792",
        "00000007-0000-4000-8000-000000001793",
        "00000007-0000-4000-8000-000000001795"
      ]
    },
    {
      leafKey: "C2.5-T#181",
      code: "C2.5-T",
      chapterCode: "C2",
      sectionCode: "C2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001801",
        "00000007-0000-4000-8000-000000001802",
        "00000007-0000-4000-8000-000000001803",
        "00000007-0000-4000-8000-000000001804",
        "00000007-0000-4000-8000-000000001805"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c2-limit-point",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001801",
        "00000007-0000-4000-8000-000000001802",
        "00000007-0000-4000-8000-000000001803",
        "00000007-0000-4000-8000-000000001805"
      ]
    },
    {
      leafKey: "C2.5-T#182",
      code: "C2.5-T",
      chapterCode: "C2",
      sectionCode: "C2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001811",
        "00000007-0000-4000-8000-000000001812",
        "00000007-0000-4000-8000-000000001813",
        "00000007-0000-4000-8000-000000001814",
        "00000007-0000-4000-8000-000000001815"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c2-limit-point",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001811",
        "00000007-0000-4000-8000-000000001812",
        "00000007-0000-4000-8000-000000001813",
        "00000007-0000-4000-8000-000000001815"
      ]
    },
    {
      leafKey: "C2.5-T#183",
      code: "C2.5-T",
      chapterCode: "C2",
      sectionCode: "C2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001821",
        "00000007-0000-4000-8000-000000001822",
        "00000007-0000-4000-8000-000000001823",
        "00000007-0000-4000-8000-000000001824",
        "00000007-0000-4000-8000-000000001825"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c2-limit-point",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001821",
        "00000007-0000-4000-8000-000000001822",
        "00000007-0000-4000-8000-000000001823",
        "00000007-0000-4000-8000-000000001825"
      ]
    },
    {
      leafKey: "C2.5-H#184",
      code: "C2.5-H",
      chapterCode: "C2",
      sectionCode: "C2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001831",
        "00000007-0000-4000-8000-000000001832",
        "00000007-0000-4000-8000-000000001833",
        "00000007-0000-4000-8000-000000001834",
        "00000007-0000-4000-8000-000000001835"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c2-limit-point",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001831",
        "00000007-0000-4000-8000-000000001832",
        "00000007-0000-4000-8000-000000001833",
        "00000007-0000-4000-8000-000000001835"
      ]
    },
    {
      leafKey: "C2.5-C#185",
      code: "C2.5-C",
      chapterCode: "C2",
      sectionCode: "C2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001841",
        "00000007-0000-4000-8000-000000001842",
        "00000007-0000-4000-8000-000000001843",
        "00000007-0000-4000-8000-000000001844",
        "00000007-0000-4000-8000-000000001845"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c2-limit-point",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001841",
        "00000007-0000-4000-8000-000000001842",
        "00000007-0000-4000-8000-000000001843",
        "00000007-0000-4000-8000-000000001845"
      ]
    },
    {
      leafKey: "C2.6-A#186",
      code: "C2.6-A",
      chapterCode: "C2",
      sectionCode: "C2.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001851",
        "00000007-0000-4000-8000-000000001852",
        "00000007-0000-4000-8000-000000001853"
      ],
      questionKinds: ["free-form-latex", "free-form-latex", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001851",
        "00000007-0000-4000-8000-000000001852",
        "00000007-0000-4000-8000-000000001853"
      ]
    },
    {
      leafKey: "C2.P-Q#187",
      code: "C2.P-Q",
      chapterCode: "C2",
      sectionCode: "C2.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001861",
        "00000007-0000-4000-8000-000000001862",
        "00000007-0000-4000-8000-000000001863"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001861",
        "00000007-0000-4000-8000-000000001862",
        "00000007-0000-4000-8000-000000001863"
      ]
    }
  ]
};
