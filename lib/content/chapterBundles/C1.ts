import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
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
  topic: {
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
  subLessons: [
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
    }
  ],
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.1-D",
      title: "Definitions: natural, integer, rational, real intervals and set notation",
      order: 145,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001441",
        "00000007-0000-4000-8000-000000001442",
        "00000007-0000-4000-8000-000000001443",
        "00000007-0000-4000-8000-000000001444",
        "00000007-0000-4000-8000-000000001445"
      ],
      lessonMarkdown:
        "What this means:\nA set is simply a collection of objects that meet a strict membership rule.\n\nThink of it as a security clearance group or a network membership roster.\n\nA union is an inclusive guest list — if you are on roster A OR roster B, you pass through the gate.\n\nAn intersection is a dual-factor authentication check — you must simultaneously exist on BOTH lists to clear security.\n\n$$A\\cup B\\ \\text{means OR},\\qquad A\\cap B\\ \\text{means AND}.$$\n\nIf the intersection is empty, the two sets have no elements in common.\n\nWhen you type a solution, write a union with a capital 'U', and keep interval brackets exact — parentheses exclude an endpoint and square brackets include it.\n\nA typed answer for two separated regions looks like `(-infinity, 0) U (1, infinity)`.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000146",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.1-C",
      title: "Worked examples: classify numbers",
      order: 146,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001451",
        "00000007-0000-4000-8000-000000001452",
        "00000007-0000-4000-8000-000000001453",
        "00000007-0000-4000-8000-000000001454",
        "00000007-0000-4000-8000-000000001455"
      ],
      lessonMarkdown:
        "What this means:\nA subset relation $A\\subseteq B$ means every element of $A$ is also an element of $B$. For interval and set-builder questions, translate both directions: from inequalities to intervals and from intervals back to inequalities.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000147",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.2-T",
      title:
        "Topic: algebraic inequalities, sign charts, rational inequalities, and interval solutions",
      order: 147,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001461",
        "00000007-0000-4000-8000-000000001462",
        "00000007-0000-4000-8000-000000001463",
        "00000007-0000-4000-8000-000000001464",
        "00000007-0000-4000-8000-000000001465"
      ],
      lessonMarkdown:
        "What this means:\nTo solve an inequality like $\\frac{x-3}{x+1}\\ge0$, you find where the expression is positive, negative, or zero. The key fact: a fraction is positive when the top and bottom share the same sign, and negative when their signs differ.\n\nA sign chart is an engineering sensor array.\n\nIt tracks exactly where your system crosses from a stable positive state into a negative failure zone.\n\n$$\\frac{x-3}{x+1}\\ge0.$$\n\nWhen you type the answer, write infinities with no spaces as `infinity` and `-infinity`.\n\nUse an open parenthesis at any denominator-zero boundary so the error point is excluded, like `(-infinity, -1) U [3, infinity)`.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000148",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.2-C",
      title: "Worked examples: solve polynomial and rational inequalities",
      order: 148,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001471",
        "00000007-0000-4000-8000-000000001472",
        "00000007-0000-4000-8000-000000001473",
        "00000007-0000-4000-8000-000000001474",
        "00000007-0000-4000-8000-000000001475"
      ],
      lessonMarkdown:
        "What this means:\nA rational inequality combines zeros and exclusions. The numerator controls where the expression is zero; the denominator controls where the expression is undefined. Use a sign chart and include a critical point only if the expression is defined there and the inequality allows equality.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000149",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.3-D",
      title: "Definitions: absolute value as distance and piecewise rule",
      order: 149,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001481",
        "00000007-0000-4000-8000-000000001482",
        "00000007-0000-4000-8000-000000001483",
        "00000007-0000-4000-8000-000000001484",
        "00000007-0000-4000-8000-000000001485"
      ],
      lessonMarkdown:
        "What this means:\nThe absolute value $|x|$ is the distance from $x$ to $0$ on the real line. Algebraically,\n\n$$|x|=\\begin{cases}x,&x\\geq0\\\\-x,&x<0.\\end{cases}$$\n\nFor $|x-a|$, read it as the distance from $x$ to $a$.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000150",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.3-H",
      title:
        "Theorem/proposition family: absolute-value algebra and inequality properties used to solve absolute-value pro...",
      order: 150,
      contentType: "theorem",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001491",
        "00000007-0000-4000-8000-000000001492",
        "00000007-0000-4000-8000-000000001493",
        "00000007-0000-4000-8000-000000001494",
        "00000007-0000-4000-8000-000000001495"
      ],
      lessonMarkdown:
        "What this means:\nUseful absolute-value facts include\n\n$$|xy|=|x||y|,\\qquad |x/y|=|x|/|y|\\ (y\\neq0),\\qquad |x|<a\\iff -a<x<a\\quad(a>0).$$\n\nFor $|x|>a$, the solution splits into two rays.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.3-C",
      title: "Worked examples: solve absolute-value inequalities and equations",
      order: 151,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001501",
        "00000007-0000-4000-8000-000000001502",
        "00000007-0000-4000-8000-000000001503",
        "00000007-0000-4000-8000-000000001504",
        "00000007-0000-4000-8000-000000001505"
      ],
      lessonMarkdown:
        "What this means:\nFor absolute-value equations, first check that the right side is non-negative. Then split $|f(x)|=a$ into $f(x)=a$ or $f(x)=-a$. For inequalities, decide whether the answer is an interval around the centre or two outer intervals.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.4-D",
      title:
        "Definitions: function, domain, codomain, range, real-valued function, composition",
      order: 152,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001511",
        "00000007-0000-4000-8000-000000001512",
        "00000007-0000-4000-8000-000000001513",
        "00000007-0000-4000-8000-000000001514",
        "00000007-0000-4000-8000-000000001515"
      ],
      lessonMarkdown:
        "What this means:\nA function is a hardcoded data-processing factory — a deterministic assembly line.\n\nThe domain is the complete set of raw materials the factory can safely ingest at the intake valve.\n\nSome inputs jam the machines — no negative numbers into a square-root line, no zeros into a division press.\n\nThe range is the catalog of completed products — the vertical coordinate heights that actually roll out of the exit gate.\n\n$$f:A\\to B,\\qquad \\text{domain }A,\\quad \\text{range}\\subseteq B.$$\n\nWhen you type a function, make every operator explicit — use `*` for multiplication and `^` for powers.\n\nWrite roots cleanly as `sqrt(...)` so the parser reads them correctly.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.4-C",
      title: "Worked examples: determine domains/ranges",
      order: 153,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001521",
        "00000007-0000-4000-8000-000000001522",
        "00000007-0000-4000-8000-000000001523",
        "00000007-0000-4000-8000-000000001524",
        "00000007-0000-4000-8000-000000001525"
      ],
      lessonMarkdown:
        "What this means:\nDomain questions ask where a formula makes real-valued sense. Denominators cannot be zero, even roots need non-negative radicands, logarithms need positive arguments, and compositions inherit restrictions from both functions.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.5-D",
      title: "Definitions: polynomial function",
      order: 154,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001531",
        "00000007-0000-4000-8000-000000001532",
        "00000007-0000-4000-8000-000000001533",
        "00000007-0000-4000-8000-000000001534",
        "00000007-0000-4000-8000-000000001535"
      ],
      lessonMarkdown:
        "What this means:\nA polynomial function is built from non-negative integer powers of $x$. A rational function is a quotient of polynomials,\n\n$$f(x)=\\frac{p(x)}{q(x)},$$\n\nwith domain restricted by $q(x)\\neq0$. Polynomial domains are usually all real numbers; rational-function domains must exclude denominator zeros.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.5-C",
      title:
        "Worked examples: identify domains, zeros, asymptotic restrictions, and basic graph features",
      order: 155,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001541",
        "00000007-0000-4000-8000-000000001542",
        "00000007-0000-4000-8000-000000001543",
        "00000007-0000-4000-8000-000000001544",
        "00000007-0000-4000-8000-000000001545"
      ],
      lessonMarkdown:
        "What this means:\nFor a rational function, zeros usually come from the numerator and restrictions come from the denominator. In this chapter the main goal is not full curve sketching; it is to identify the algebraic features that later affect limits, continuity, and graph behaviour.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000156",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.6-T",
      title:
        "Topic: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and e...",
      order: 156,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001551",
        "00000007-0000-4000-8000-000000001552",
        "00000007-0000-4000-8000-000000001553",
        "00000007-0000-4000-8000-000000001554",
        "00000007-0000-4000-8000-000000001555"
      ],
      lessonMarkdown:
        "What this means:\nCalculus uses radians. Sine and cosine are defined on all real numbers and have period $2\\pi$. Tangent has period $\\pi$ and is undefined where $\\cos x=0$. Core identities such as\n\n$$\\sin^2x+\\cos^2x=1$$\n\nare used constantly for simplification.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000157",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.6-H",
      title:
        "Theorem/formula family: standard trig identities and transformations, with angles measured in radians for...",
      order: 157,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001561",
        "00000007-0000-4000-8000-000000001562",
        "00000007-0000-4000-8000-000000001563",
        "00000007-0000-4000-8000-000000001564",
        "00000007-0000-4000-8000-000000001565"
      ],
      lessonMarkdown:
        "What this means:\nThe reciprocal and quotient identities connect the six trigonometric functions:\n\n$$\\tan x=\\frac{\\sin x}{\\cos x},\\qquad \\sec x=\\frac{1}{\\cos x},\\qquad \\csc x=\\frac{1}{\\sin x},\\qquad \\cot x=\\frac{1}{\\tan x}.$$\n\nAlways track domains when dividing by a trig function.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000158",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.6-C",
      title: "Worked examples: compute exact trig values",
      order: 158,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001571",
        "00000007-0000-4000-8000-000000001572",
        "00000007-0000-4000-8000-000000001573",
        "00000007-0000-4000-8000-000000001574",
        "00000007-0000-4000-8000-000000001575"
      ],
      lessonMarkdown:
        "What this means:\nTrig equation solving starts with exact values and period. On a bounded interval, list the angles in the interval only. On the real line, add the correct period family.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000159",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.7-T",
      title:
        "Topic: algebraic, trigonometric, exponential/logarithmic preview, and combinations of el...",
      order: 159,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001581",
        "00000007-0000-4000-8000-000000001582",
        "00000007-0000-4000-8000-000000001583",
        "00000007-0000-4000-8000-000000001584",
        "00000007-0000-4000-8000-000000001585"
      ],
      lessonMarkdown:
        "What this means:\nElementary functions are built from polynomials, rational functions, roots, trigonometric functions, exponential and logarithmic functions, inverse trigonometric functions, and finite combinations and compositions of these. This chapter treats them as the standard function library used throughout first-year calculus.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000160",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.8-D",
      title: "Definitions: implicit relation and implicitly defined function",
      order: 160,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001591",
        "00000007-0000-4000-8000-000000001592",
        "00000007-0000-4000-8000-000000001593",
        "00000007-0000-4000-8000-000000001594",
        "00000007-0000-4000-8000-000000001595"
      ],
      lessonMarkdown:
        "What this means:\nAn implicit relation is often written as $F(x,y)=0$. It may define $y$ as a function of $x$ on some parts of the curve, but not always globally. The vertical-line idea still matters: one $x$ value cannot correspond to two different $y$ values for a single-valued function.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.8-C",
      title: "Worked examples: interpret curves defined by equations",
      order: 161,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001601",
        "00000007-0000-4000-8000-000000001602",
        "00000007-0000-4000-8000-000000001603",
        "00000007-0000-4000-8000-000000001604",
        "00000007-0000-4000-8000-000000001605"
      ],
      lessonMarkdown:
        "What this means:\nTo understand an implicit curve, solve locally where possible and note branches. The circle $x^2+y^2=1$ splits into upper and lower branches\n\n$$y=\\sqrt{1-x^2}\\quad\\text{and}\\quad y=-\\sqrt{1-x^2}.$$\n\nEach branch can be a function on a suitable interval.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.9-D",
      title: "Definitions: intuitive and formal continuity at a point and on a domain",
      order: 162,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001611",
        "00000007-0000-4000-8000-000000001612",
        "00000007-0000-4000-8000-000000001613",
        "00000007-0000-4000-8000-000000001614",
        "00000007-0000-4000-8000-000000001615"
      ],
      lessonMarkdown:
        "What this means:\nA function is continuous at $a$ when the value exists, the limit exists, and they agree:\n\n$$\\lim_{x\\to a}f(x)=f(a).$$\n\nContinuity on a domain means continuity at each point of the domain, with the appropriate one-sided interpretation at endpoints.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.9-C",
      title:
        "Worked examples: determine continuity of elementary and piecewise functions",
      order: 163,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001621",
        "00000007-0000-4000-8000-000000001622",
        "00000007-0000-4000-8000-000000001623",
        "00000007-0000-4000-8000-000000001624",
        "00000007-0000-4000-8000-000000001625"
      ],
      lessonMarkdown:
        "What this means:\nElementary functions are continuous where their formulas are defined. Piecewise functions require checking the join points: left-hand value, right-hand value, and the actual function value must agree.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.10-A",
      title:
        "Application: Maple syntax for functions, inequalities, plotting, and symbolic manipulation",
      order: 164,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001631",
        "00000007-0000-4000-8000-000000001632",
        "00000007-0000-4000-8000-000000001633"
      ],
      lessonMarkdown:
        "What this means:\nMaple support in Chapter 1 focuses on functions, inequalities, plotting, and symbolic checks. The important student habit is to understand what the command is checking: a domain restriction, a sign chart, a graph, or a simplification. Maple output should confirm the mathematics, not replace it.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "C1.P-Q",
      title:
        "Practice categories: sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple",
      order: 165,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001641",
        "00000007-0000-4000-8000-000000001642",
        "00000007-0000-4000-8000-000000001643"
      ],
      lessonMarkdown:
        "What this means:\nChapter 1 practice prepares the rest of calculus. The checklist is\n\n$$\\text{domain}\\to\\text{algebra}\\to\\text{graph}\\to\\text{continuity}.$$\n\nBefore applying later limit or derivative rules, make sure the function is defined on the relevant inputs and that any algebraic transformation preserves the domain.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      inventoryCode: "C1.1-D",
      kind: "definition",
      title: "C1.1 Sets of Numbers, Intervals, and Subsets",
      bodyMarkdown:
        "What this means:\nA set is simply a collection of objects that meet a strict membership rule.\n\nThink of it as a security clearance group or a network membership roster.\n\nA union is an inclusive guest list — if you are on roster A OR roster B, you pass through the gate.\n\nAn intersection is a dual-factor authentication check — you must simultaneously exist on BOTH lists to clear security.\n\n$$A\\cup B\\ \\text{means OR},\\qquad A\\cap B\\ \\text{means AND}.$$\n\nIf the intersection is empty, the two sets have no elements in common.\n\nWhen you type a solution, write a union with a capital 'U', and keep interval brackets exact — parentheses exclude an endpoint and square brackets include it.\n\nA typed answer for two separated regions looks like `(-infinity, 0) U (1, infinity)`.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA set is just a collection of things that pass one membership rule, like a guest list. Two operations combine lists: a union $A\\cup B$ is 'on list A OR list B', and an intersection $A\\cap B$ is 'on BOTH lists'. The standard number sets nest inside each other, $\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}$ (counting numbers, then integers, then fractions, then all real numbers). When you write an answer as intervals, a square bracket includes the endpoint and a parenthesis excludes it, so a typed answer might be $(-\\infty,0)\\cup(1,\\infty)$.\n\nWhy this matters:\nThis is the precise language for describing exactly which numbers count as solutions, which you'll use to write down answers for inequalities and domains next.",
      bodyLatex: "\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}",
      visualDirective:
        "Manipulate the boundary rings of Set A and Set B on the interactive Venn deck. Watch how the overlapping region representing the intersection dynamically highlights or starves on your HUD as you separate the nodes.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-intervals",
      questionIds: [
        "00000007-0000-4000-8000-000000001441",
        "00000007-0000-4000-8000-000000001442",
        "00000007-0000-4000-8000-000000001443",
        "00000007-0000-4000-8000-000000001444",
        "00000007-0000-4000-8000-000000001445"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000146",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000146",
      inventoryCode: "C1.1-C",
      kind: "computation",
      title: "C1.1 Working with Set and Interval Notation",
      bodyMarkdown:
        "What this means:\nA subset relation $A\\subseteq B$ means every element of $A$ is also an element of $B$. For interval and set-builder questions, translate both directions: from inequalities to intervals and from intervals back to inequalities.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA set is just a collection of things that pass one membership rule, like a guest list. Two operations combine lists: a union $A\\cup B$ is 'on list A OR list B', and an intersection $A\\cap B$ is 'on BOTH lists'. The standard number sets nest inside each other, $\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}$ (counting numbers, then integers, then fractions, then all real numbers). When you write an answer as intervals, a square bracket includes the endpoint and a parenthesis excludes it, so a typed answer might be $(-\\infty,0)\\cup(1,\\infty)$.\n\nWhy this matters:\nThis is the precise language for describing exactly which numbers count as solutions, which you'll use to write down answers for inequalities and domains next.",
      bodyLatex: "A\\subseteq B",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-intervals",
      questionIds: [
        "00000007-0000-4000-8000-000000001451",
        "00000007-0000-4000-8000-000000001452",
        "00000007-0000-4000-8000-000000001453",
        "00000007-0000-4000-8000-000000001454",
        "00000007-0000-4000-8000-000000001455"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000147",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000147",
      inventoryCode: "C1.2-T",
      kind: "definition",
      title: "C1.2 Inequalities and Sign Charts",
      bodyMarkdown:
        "What this means:\nTo solve an inequality like $\\frac{x-3}{x+1}\\ge0$, you find where the expression is positive, negative, or zero. The key fact: a fraction is positive when the top and bottom share the same sign, and negative when their signs differ.\n\nA sign chart is an engineering sensor array.\n\nIt tracks exactly where your system crosses from a stable positive state into a negative failure zone.\n\n$$\\frac{x-3}{x+1}\\ge0.$$\n\nWhen you type the answer, write infinities with no spaces as `infinity` and `-infinity`.\n\nUse an open parenthesis at any denominator-zero boundary so the error point is excluded, like `(-infinity, -1) U [3, infinity)`.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nTo solve an inequality like $\\frac{x-3}{x+1}\\ge0$ you don't need a value; you need to know where the expression is positive, negative, or zero. The trick: a fraction is positive when top and bottom have the same sign, negative when their signs differ. Mark the spots where each part is zero ($x=3$ and $x=-1$) on a number line, then test the sign in each gap; here the answer is $(-\\infty,-1)\\cup[3,\\infty)$. Note $x=-1$ is excluded because the denominator can't be zero, so it gets a parenthesis, not a bracket.\n\nWhy this matters:\nIt tells you the full range of inputs that keep a quantity within a safe limit, which is exactly how you set conditions and constraints throughout calculus.",
      bodyLatex: "f(x)>0",
      visualDirective:
        "Hover your cursor over the interactive sign chart. Notice how the vertical asymptote at the denominator's zero (x = -1) acts like a physical barrier, throwing an error or cutting a permanent hole completely out of your continuous valid interval domain.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-inequalities",
      questionIds: [
        "00000007-0000-4000-8000-000000001461",
        "00000007-0000-4000-8000-000000001462",
        "00000007-0000-4000-8000-000000001463",
        "00000007-0000-4000-8000-000000001464",
        "00000007-0000-4000-8000-000000001465"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000148",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000148",
      inventoryCode: "C1.2-C",
      kind: "computation",
      title: "C1.2 Solving Rational Inequalities",
      bodyMarkdown:
        "What this means:\nA rational inequality combines zeros and exclusions. The numerator controls where the expression is zero; the denominator controls where the expression is undefined. Use a sign chart and include a critical point only if the expression is defined there and the inequality allows equality.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nTo solve an inequality like $\\frac{x-3}{x+1}\\ge0$ you don't need a value; you need to know where the expression is positive, negative, or zero. The trick: a fraction is positive when top and bottom have the same sign, negative when their signs differ. Mark the spots where each part is zero ($x=3$ and $x=-1$) on a number line, then test the sign in each gap; here the answer is $(-\\infty,-1)\\cup[3,\\infty)$. Note $x=-1$ is excluded because the denominator can't be zero, so it gets a parenthesis, not a bracket.\n\nWhy this matters:\nIt tells you the full range of inputs that keep a quantity within a safe limit, which is exactly how you set conditions and constraints throughout calculus.",
      bodyLatex: "\\frac{x-1}{x+2}\\geq0",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-inequalities",
      questionIds: [
        "00000007-0000-4000-8000-000000001471",
        "00000007-0000-4000-8000-000000001472",
        "00000007-0000-4000-8000-000000001473",
        "00000007-0000-4000-8000-000000001474",
        "00000007-0000-4000-8000-000000001475"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000149",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000149",
      inventoryCode: "C1.3-D",
      kind: "definition",
      title: "C1.3 Absolute Value as Distance and Piecewise Rule",
      bodyMarkdown:
        "What this means:\nThe absolute value $|x|$ is the distance from $x$ to $0$ on the real line. Algebraically,\n\n$$|x|=\\begin{cases}x,&x\\geq0\\\\-x,&x<0.\\end{cases}$$\n\nFor $|x-a|$, read it as the distance from $x$ to $a$.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nAbsolute value just means distance, and distance is never negative. So $|x|$ is how far $x$ sits from $0$ on the number line: $|{-2}|=2$ and $|7|=7$. The rule is $|x|=x$ when $x\\ge0$ and $|x|=-x$ when $x<0$ (the second case flips a negative into a positive). More usefully, read $|x-a|$ as 'the distance from $x$ to $a$', so $|x-3|=4$ means $x$ is $4$ steps away from $3$.\n\nWhy this matters:\nReading absolute value as distance turns messy equations and inequalities into simple 'how far apart' questions, which is the key to handling them and, later, defining limits.",
      bodyLatex: "|x|=\\begin{cases}x,&x\\geq0\\\\-x,&x<0\\end{cases}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-absolute-value",
      questionIds: [
        "00000007-0000-4000-8000-000000001481",
        "00000007-0000-4000-8000-000000001482",
        "00000007-0000-4000-8000-000000001483",
        "00000007-0000-4000-8000-000000001484",
        "00000007-0000-4000-8000-000000001485"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000150",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000150",
      inventoryCode: "C1.3-H",
      kind: "theorem",
      title: "C1.3 Absolute-Value Properties",
      bodyMarkdown:
        "What this means:\nUseful absolute-value facts include\n\n$$|xy|=|x||y|,\\qquad |x/y|=|x|/|y|\\ (y\\neq0),\\qquad |x|<a\\iff -a<x<a\\quad(a>0).$$\n\nFor $|x|>a$, the solution splits into two rays.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nAbsolute value just means distance, and distance is never negative. So $|x|$ is how far $x$ sits from $0$ on the number line: $|{-2}|=2$ and $|7|=7$. The rule is $|x|=x$ when $x\\ge0$ and $|x|=-x$ when $x<0$ (the second case flips a negative into a positive). More usefully, read $|x-a|$ as 'the distance from $x$ to $a$', so $|x-3|=4$ means $x$ is $4$ steps away from $3$.\n\nWhy this matters:\nReading absolute value as distance turns messy equations and inequalities into simple 'how far apart' questions, which is the key to handling them and, later, defining limits.",
      bodyLatex: "|xy|=|x||y|",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-absolute-value",
      questionIds: [
        "00000007-0000-4000-8000-000000001491",
        "00000007-0000-4000-8000-000000001492",
        "00000007-0000-4000-8000-000000001493",
        "00000007-0000-4000-8000-000000001494",
        "00000007-0000-4000-8000-000000001495"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000151",
      inventoryCode: "C1.3-C",
      kind: "computation",
      title: "C1.3 Absolute-Value Equations and Inequalities",
      bodyMarkdown:
        "What this means:\nFor absolute-value equations, first check that the right side is non-negative. Then split $|f(x)|=a$ into $f(x)=a$ or $f(x)=-a$. For inequalities, decide whether the answer is an interval around the centre or two outer intervals.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nAbsolute value just means distance, and distance is never negative. So $|x|$ is how far $x$ sits from $0$ on the number line: $|{-2}|=2$ and $|7|=7$. The rule is $|x|=x$ when $x\\ge0$ and $|x|=-x$ when $x<0$ (the second case flips a negative into a positive). More usefully, read $|x-a|$ as 'the distance from $x$ to $a$', so $|x-3|=4$ means $x$ is $4$ steps away from $3$.\n\nWhy this matters:\nReading absolute value as distance turns messy equations and inequalities into simple 'how far apart' questions, which is the key to handling them and, later, defining limits.",
      bodyLatex: "|f(x)|=a",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-absolute-value",
      questionIds: [
        "00000007-0000-4000-8000-000000001501",
        "00000007-0000-4000-8000-000000001502",
        "00000007-0000-4000-8000-000000001503",
        "00000007-0000-4000-8000-000000001504",
        "00000007-0000-4000-8000-000000001505"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      inventoryCode: "C1.4-D",
      kind: "definition",
      title: "C1.4 Functions, Domain, Codomain, Range, and Composition",
      bodyMarkdown:
        "What this means:\nA function is a hardcoded data-processing factory — a deterministic assembly line.\n\nThe domain is the complete set of raw materials the factory can safely ingest at the intake valve.\n\nSome inputs jam the machines — no negative numbers into a square-root line, no zeros into a division press.\n\nThe range is the catalog of completed products — the vertical coordinate heights that actually roll out of the exit gate.\n\n$$f:A\\to B,\\qquad \\text{domain }A,\\quad \\text{range}\\subseteq B.$$\n\nWhen you type a function, make every operator explicit — use `*` for multiplication and `^` for powers.\n\nWrite roots cleanly as `sqrt(...)` so the parser reads them correctly.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA function is a vending machine: you put one thing in, you get exactly one thing out, every time. We write $f:A\\to B$. The inputs it will accept are the domain (you can't feed a square-root machine a negative number, or a divide machine a zero), and the outputs that actually come out are the range. The one rule that matters: each input gives exactly one output, never two.\n\nWhy this matters:\nKnowing the domain tells you where a function is even allowed to live, which is the first check before doing any calculus on it.",
      bodyLatex: "f:A\\to B",
      visualDirective:
        "Fire test inputs into the processing engine slider. Watch the vertical range terminal on the right side of the screen illuminate. Notice how certain input thresholds are structurally blocked at the intake valve because they violate the machine's domain permissions.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-function-test",
      questionIds: [
        "00000007-0000-4000-8000-000000001511",
        "00000007-0000-4000-8000-000000001512",
        "00000007-0000-4000-8000-000000001513",
        "00000007-0000-4000-8000-000000001514",
        "00000007-0000-4000-8000-000000001515"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      inventoryCode: "C1.4-C",
      kind: "computation",
      title: "C1.4 Domains, Ranges, Composition, and Sketching",
      bodyMarkdown:
        "What this means:\nDomain questions ask where a formula makes real-valued sense. Denominators cannot be zero, even roots need non-negative radicands, logarithms need positive arguments, and compositions inherit restrictions from both functions.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA function is a vending machine: you put one thing in, you get exactly one thing out, every time. We write $f:A\\to B$. The inputs it will accept are the domain (you can't feed a square-root machine a negative number, or a divide machine a zero), and the outputs that actually come out are the range. The one rule that matters: each input gives exactly one output, never two.\n\nWhy this matters:\nKnowing the domain tells you where a function is even allowed to live, which is the first check before doing any calculus on it.",
      bodyLatex: "\\operatorname{Dom}(f)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-function-test",
      questionIds: [
        "00000007-0000-4000-8000-000000001521",
        "00000007-0000-4000-8000-000000001522",
        "00000007-0000-4000-8000-000000001523",
        "00000007-0000-4000-8000-000000001524",
        "00000007-0000-4000-8000-000000001525"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      inventoryCode: "C1.5-D",
      kind: "definition",
      title: "C1.5 Polynomial and Rational Functions",
      bodyMarkdown:
        "What this means:\nA polynomial function is built from non-negative integer powers of $x$. A rational function is a quotient of polynomials,\n\n$$f(x)=\\frac{p(x)}{q(x)},$$\n\nwith domain restricted by $q(x)\\neq0$. Polynomial domains are usually all real numbers; rational-function domains must exclude denominator zeros.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA polynomial is the friendly, well-behaved kind of function: just whole-number powers of $x$ added up, like $x^2-4x+1$, defined for every real number. A rational function is one polynomial divided by another, $f(x)=\\frac{p(x)}{q(x)}$, like a recipe where you divide by something. The catch is the same as in real life: you can never divide by zero, so you must throw out any $x$ that makes the bottom zero. For $\\frac{x+2}{x-3}$ you must exclude $x=3$.\n\nWhy this matters:\nSpotting where the denominator hits zero tells you exactly where the graph breaks or blows up, before you study its behaviour.",
      bodyLatex: "f(x)=\\frac{p(x)}{q(x)}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-rational",
      questionIds: [
        "00000007-0000-4000-8000-000000001531",
        "00000007-0000-4000-8000-000000001532",
        "00000007-0000-4000-8000-000000001533",
        "00000007-0000-4000-8000-000000001534",
        "00000007-0000-4000-8000-000000001535"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      inventoryCode: "C1.5-C",
      kind: "computation",
      title: "C1.5 Basic Graph Features of Rational Functions",
      bodyMarkdown:
        "What this means:\nFor a rational function, zeros usually come from the numerator and restrictions come from the denominator. In this chapter the main goal is not full curve sketching; it is to identify the algebraic features that later affect limits, continuity, and graph behaviour.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA polynomial is the friendly, well-behaved kind of function: just whole-number powers of $x$ added up, like $x^2-4x+1$, defined for every real number. A rational function is one polynomial divided by another, $f(x)=\\frac{p(x)}{q(x)}$, like a recipe where you divide by something. The catch is the same as in real life: you can never divide by zero, so you must throw out any $x$ that makes the bottom zero. For $\\frac{x+2}{x-3}$ you must exclude $x=3$.\n\nWhy this matters:\nSpotting where the denominator hits zero tells you exactly where the graph breaks or blows up, before you study its behaviour.",
      bodyLatex: "q(x)\\neq0",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-rational",
      questionIds: [
        "00000007-0000-4000-8000-000000001541",
        "00000007-0000-4000-8000-000000001542",
        "00000007-0000-4000-8000-000000001543",
        "00000007-0000-4000-8000-000000001544",
        "00000007-0000-4000-8000-000000001545"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000156",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      inventoryCode: "C1.6-T",
      kind: "definition",
      title: "C1.6 Trigonometric Functions and Radian Measure",
      bodyMarkdown:
        "What this means:\nCalculus uses radians. Sine and cosine are defined on all real numbers and have period $2\\pi$. Tangent has period $\\pi$ and is undefined where $\\cos x=0$. Core identities such as\n\n$$\\sin^2x+\\cos^2x=1$$\n\nare used constantly for simplification.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a dot riding around a circle forever: its height traces $\\sin x$ and its sideways position traces $\\cos x$, so both just repeat every full loop, a period of $2\\pi$. In calculus we always measure the angle in radians, not degrees. The one identity to keep in your pocket is $\\sin^2 x+\\cos^2 x=1$ (it's just Pythagoras on that circle). Tangent, $\\tan x=\\frac{\\sin x}{\\cos x}$, repeats twice as fast and breaks wherever $\\cos x=0$.\n\nWhy this matters:\nThese repeating waves model anything that cycles, and the identity lets you simplify messy expressions before differentiating or integrating them.",
      bodyLatex: "\\sin^2x+\\cos^2x=1",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-trig",
      questionIds: [
        "00000007-0000-4000-8000-000000001551",
        "00000007-0000-4000-8000-000000001552",
        "00000007-0000-4000-8000-000000001553",
        "00000007-0000-4000-8000-000000001554",
        "00000007-0000-4000-8000-000000001555"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000157",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      inventoryCode: "C1.6-H",
      kind: "theorem",
      title: "C1.6 Trigonometric Identities",
      bodyMarkdown:
        "What this means:\nThe reciprocal and quotient identities connect the six trigonometric functions:\n\n$$\\tan x=\\frac{\\sin x}{\\cos x},\\qquad \\sec x=\\frac{1}{\\cos x},\\qquad \\csc x=\\frac{1}{\\sin x},\\qquad \\cot x=\\frac{1}{\\tan x}.$$\n\nAlways track domains when dividing by a trig function.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a dot riding around a circle forever: its height traces $\\sin x$ and its sideways position traces $\\cos x$, so both just repeat every full loop, a period of $2\\pi$. In calculus we always measure the angle in radians, not degrees. The one identity to keep in your pocket is $\\sin^2 x+\\cos^2 x=1$ (it's just Pythagoras on that circle). Tangent, $\\tan x=\\frac{\\sin x}{\\cos x}$, repeats twice as fast and breaks wherever $\\cos x=0$.\n\nWhy this matters:\nThese repeating waves model anything that cycles, and the identity lets you simplify messy expressions before differentiating or integrating them.",
      bodyLatex: "\\tan x=\\frac{\\sin x}{\\cos x}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-trig",
      questionIds: [
        "00000007-0000-4000-8000-000000001561",
        "00000007-0000-4000-8000-000000001562",
        "00000007-0000-4000-8000-000000001563",
        "00000007-0000-4000-8000-000000001564",
        "00000007-0000-4000-8000-000000001565"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000158",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      inventoryCode: "C1.6-C",
      kind: "computation",
      title: "C1.6 Trigonometric Computation Practice",
      bodyMarkdown:
        "What this means:\nTrig equation solving starts with exact values and period. On a bounded interval, list the angles in the interval only. On the real line, add the correct period family.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a dot riding around a circle forever: its height traces $\\sin x$ and its sideways position traces $\\cos x$, so both just repeat every full loop, a period of $2\\pi$. In calculus we always measure the angle in radians, not degrees. The one identity to keep in your pocket is $\\sin^2 x+\\cos^2 x=1$ (it's just Pythagoras on that circle). Tangent, $\\tan x=\\frac{\\sin x}{\\cos x}$, repeats twice as fast and breaks wherever $\\cos x=0$.\n\nWhy this matters:\nThese repeating waves model anything that cycles, and the identity lets you simplify messy expressions before differentiating or integrating them.",
      bodyLatex: "\\sin x=\\frac{1}{2}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-trig",
      questionIds: [
        "00000007-0000-4000-8000-000000001571",
        "00000007-0000-4000-8000-000000001572",
        "00000007-0000-4000-8000-000000001573",
        "00000007-0000-4000-8000-000000001574",
        "00000007-0000-4000-8000-000000001575"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000159",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      inventoryCode: "C1.7-T",
      kind: "definition",
      title: "C1.7 Elementary Functions",
      bodyMarkdown:
        "What this means:\nElementary functions are built from polynomials, rational functions, roots, trigonometric functions, exponential and logarithmic functions, inverse trigonometric functions, and finite combinations and compositions of these. This chapter treats them as the standard function library used throughout first-year calculus.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of a toolbox of standard parts: polynomials, fractions of them, roots, the sine/cosine waves, exponentials $e^x$, logarithms, and inverse trig functions. Elementary functions are just these basic parts snapped together by adding, multiplying, dividing, or feeding one into another. Almost every function you meet in first-year calculus is built from this one toolbox.\n\nWhy this matters:\nOnce you recognise a function as a combination of familiar parts, you already know its rules and can differentiate or integrate it piece by piece.",
      bodyLatex: "\\text{elementary functions}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-transform",
      questionIds: [
        "00000007-0000-4000-8000-000000001581",
        "00000007-0000-4000-8000-000000001582",
        "00000007-0000-4000-8000-000000001583",
        "00000007-0000-4000-8000-000000001584",
        "00000007-0000-4000-8000-000000001585"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000160",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      inventoryCode: "C1.8-D",
      kind: "definition",
      title: "C1.8 Implicit Relations and Implicitly Defined Functions",
      bodyMarkdown:
        "What this means:\nAn implicit relation is often written as $F(x,y)=0$. It may define $y$ as a function of $x$ on some parts of the curve, but not always globally. The vertical-line idea still matters: one $x$ value cannot correspond to two different $y$ values for a single-valued function.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nUsually a function hands you $y$ directly, like a label that says 'I'm at this height'. An implicit relation instead just gives a rule both $x$ and $y$ must obey together, written $F(x,y)=0$ — for example a circle $x^2+y^2-1=0$. It draws a curve, but that curve isn't always a single function: at most $x$ values the circle has two heights, a top and a bottom. The vertical-line test still rules: for a true function, one $x$ can give only one $y$.\n\nWhy this matters:\nMany real curves can only be written this tangled way, and recognising when they do (or don't) define $y$ as a function sets up implicit differentiation later.",
      bodyLatex: "F(x,y)=0",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-implicit",
      questionIds: [
        "00000007-0000-4000-8000-000000001591",
        "00000007-0000-4000-8000-000000001592",
        "00000007-0000-4000-8000-000000001593",
        "00000007-0000-4000-8000-000000001594",
        "00000007-0000-4000-8000-000000001595"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      inventoryCode: "C1.8-C",
      kind: "computation",
      title: "C1.8 Interpreting Implicit Curves",
      bodyMarkdown:
        "What this means:\nTo understand an implicit curve, solve locally where possible and note branches. The circle $x^2+y^2=1$ splits into upper and lower branches\n\n$$y=\\sqrt{1-x^2}\\quad\\text{and}\\quad y=-\\sqrt{1-x^2}.$$\n\nEach branch can be a function on a suitable interval.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nUsually a function hands you $y$ directly, like a label that says 'I'm at this height'. An implicit relation instead just gives a rule both $x$ and $y$ must obey together, written $F(x,y)=0$ — for example a circle $x^2+y^2-1=0$. It draws a curve, but that curve isn't always a single function: at most $x$ values the circle has two heights, a top and a bottom. The vertical-line test still rules: for a true function, one $x$ can give only one $y$.\n\nWhy this matters:\nMany real curves can only be written this tangled way, and recognising when they do (or don't) define $y$ as a function sets up implicit differentiation later.",
      bodyLatex: "y=\\pm\\sqrt{1-x^2}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-implicit",
      questionIds: [
        "00000007-0000-4000-8000-000000001601",
        "00000007-0000-4000-8000-000000001602",
        "00000007-0000-4000-8000-000000001603",
        "00000007-0000-4000-8000-000000001604",
        "00000007-0000-4000-8000-000000001605"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      inventoryCode: "C1.9-D",
      kind: "definition",
      title: "C1.9 Continuity at a Point and on a Domain",
      bodyMarkdown:
        "What this means:\nA function is continuous at $a$ when the value exists, the limit exists, and they agree:\n\n$$\\lim_{x\\to a}f(x)=f(a).$$\n\nContinuity on a domain means continuity at each point of the domain, with the appropriate one-sided interpretation at endpoints.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nContinuous means you can draw the graph without lifting your pen — no holes, no jumps, no sudden teleports. Formally, at a point $a$ three things must all agree: the function actually has a value there, the graph is heading toward a single height as you approach, and that height is the value: $\\lim_{x\\to a}f(x)=f(a)$. If the spot you're walking toward matches the spot you land on, it's continuous there.\n\nWhy this matters:\nContinuity is the safety check that lets limits, the Intermediate Value Theorem, and later derivatives behave the way you expect.",
      bodyLatex: "\\lim_{x\\to a}f(x)=f(a)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-continuity",
      questionIds: [
        "00000007-0000-4000-8000-000000001611",
        "00000007-0000-4000-8000-000000001612",
        "00000007-0000-4000-8000-000000001613",
        "00000007-0000-4000-8000-000000001614",
        "00000007-0000-4000-8000-000000001615"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      inventoryCode: "C1.9-C",
      kind: "computation",
      title: "C1.9 Classifying Continuity of Elementary and Piecewise Functions",
      bodyMarkdown:
        "What this means:\nElementary functions are continuous where their formulas are defined. Piecewise functions require checking the join points: left-hand value, right-hand value, and the actual function value must agree.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nContinuous means you can draw the graph without lifting your pen — no holes, no jumps, no sudden teleports. Formally, at a point $a$ three things must all agree: the function actually has a value there, the graph is heading toward a single height as you approach, and that height is the value: $\\lim_{x\\to a}f(x)=f(a)$. If the spot you're walking toward matches the spot you land on, it's continuous there.\n\nWhy this matters:\nContinuity is the safety check that lets limits, the Intermediate Value Theorem, and later derivatives behave the way you expect.",
      bodyLatex: "f(a)=\\lim_{x\\to a}f(x)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c1-continuity",
      questionIds: [
        "00000007-0000-4000-8000-000000001621",
        "00000007-0000-4000-8000-000000001622",
        "00000007-0000-4000-8000-000000001623",
        "00000007-0000-4000-8000-000000001624",
        "00000007-0000-4000-8000-000000001625"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      inventoryCode: "C1.10-A",
      kind: "application",
      title: "C1.10 Maple Syntax for Chapter 1",
      bodyMarkdown:
        "What this means:\nMaple support in Chapter 1 focuses on functions, inequalities, plotting, and symbolic checks. The important student habit is to understand what the command is checking: a domain restriction, a sign chart, a graph, or a simplification. Maple output should confirm the mathematics, not replace it.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nMaple is a calculator on steroids — a computer that does algebra and draws graphs for you. In this chapter you'd use it to do the chapter's own jobs faster: type something like `solve(x-3 > 0)` to check an inequality, or `plot(f(x))` to see a graph. The key habit is knowing what you asked it: a domain, a sign chart, a picture, or a simplification. Maple confirms your maths; it doesn't think for you.\n\nWhy this matters:\nLetting the computer check your by-hand work catches arithmetic slips and builds confidence that your reasoning is right.",
      bodyLatex: "\\texttt{solve},\\quad\\texttt{plot}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000001631",
        "00000007-0000-4000-8000-000000001632",
        "00000007-0000-4000-8000-000000001633"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      inventoryCode: "C1.P-Q",
      kind: "computation",
      title: "C1.P Chapter 1 Practice Strategy",
      bodyMarkdown:
        "What this means:\nChapter 1 practice prepares the rest of calculus. The checklist is\n\n$$\\text{domain}\\to\\text{algebra}\\to\\text{graph}\\to\\text{continuity}.$$\n\nBefore applying later limit or derivative rules, make sure the function is defined on the relevant inputs and that any algebraic transformation preserves the domain.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is the mixed-bag practice set — exam-style questions pulled from across all of Chapter 1, with no label telling you which method to use. The trick is to run a checklist in order: first find the domain (where is the function even defined?), then do the algebra, then picture the graph, then check continuity. Asking 'what kind of thing is this?' before diving in tells you which tool to grab.\n\nWhy this matters:\nReal exams never announce the method, so practising the pick-the-right-tool decision is what makes the later calculus chapters click.",
      bodyLatex:
        "\\text{domain}\\to\\text{algebra}\\to\\text{graph}\\to\\text{continuity}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000001641",
        "00000007-0000-4000-8000-000000001642",
        "00000007-0000-4000-8000-000000001643"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      inventoryCode: "C1.1-D",
      title: "Translate an interval",
      promptMarkdown:
        "Write the set $\\{x\\in\\mathbb{R}: -2<x\\leq3\\}$ in interval notation.",
      stepsMarkdown: [
        "The lower endpoint $-2$ is excluded, so use a parenthesis.",
        "The upper endpoint $3$ is included, so use a bracket.",
        "The interval is $(-2,3]$."
      ],
      conclusionMarkdown:
        "The exam move is to match each inequality sign to the correct endpoint symbol.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000146",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000146",
      inventoryCode: "C1.1-C",
      title: "Use union notation",
      promptMarkdown: "Write $x<-1$ or $x\\geq2$ in interval notation.",
      stepsMarkdown: [
        "$x<-1$ becomes $(-\\infty,-1)$.",
        "$x\\geq2$ becomes $[2,\\infty)$.",
        "The word 'or' becomes a union."
      ],
      conclusionMarkdown: "The solution set is $(-\\infty,-1)\\cup[2,\\infty)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000147",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000147",
      inventoryCode: "C1.2-T",
      title: "Solve a quadratic inequality",
      promptMarkdown: "Solve $(x-1)(x+2)>0$.",
      stepsMarkdown: [
        "The critical points are $x=-2$ and $x=1$.",
        "The product is positive when both factors have the same sign.",
        "This occurs on $(-\\infty,-2)$ and $(1,\\infty)$."
      ],
      conclusionMarkdown: "The solution is $(-\\infty,-2)\\cup(1,\\infty)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000148",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000148",
      inventoryCode: "C1.2-C",
      title: "Solve a rational inequality",
      promptMarkdown: "Solve $\\frac{x-1}{x+2}\\geq0$.",
      stepsMarkdown: [
        "Critical points are $x=-2$ and $x=1$.",
        "$x=-2$ is excluded because the denominator is zero.",
        "Testing intervals gives positive signs on $(-\\infty,-2)$ and $[1,\\infty)$."
      ],
      conclusionMarkdown: "The solution is $(-\\infty,-2)\\cup[1,\\infty)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000149",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000149",
      inventoryCode: "C1.3-D",
      title: "Interpret an absolute-value inequality",
      promptMarkdown: "Solve $|x-3|<2$.",
      stepsMarkdown: [
        "$|x-3|<2$ means $x$ is within distance $2$ of $3$.",
        "Write $-2<x-3<2$.",
        "Add $3$ throughout."
      ],
      conclusionMarkdown: "The solution is $(1,5)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000150",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000150",
      inventoryCode: "C1.3-H",
      title: "Use the two-ray rule",
      promptMarkdown: "Solve $|2x-1|\\geq3$.",
      stepsMarkdown: [
        "Split into $2x-1\\geq3$ or $2x-1\\leq-3$.",
        "The first inequality gives $x\\geq2$.",
        "The second gives $x\\leq-1$."
      ],
      conclusionMarkdown: "The solution is $(-\\infty,-1]\\cup[2,\\infty)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000151",
      inventoryCode: "C1.3-C",
      title: "Solve an absolute-value equation",
      promptMarkdown: "Solve $|x+2|=5$.",
      stepsMarkdown: [
        "Split into $x+2=5$ or $x+2=-5$.",
        "The first gives $x=3$.",
        "The second gives $x=-7$."
      ],
      conclusionMarkdown: "The solutions are $x=-7$ and $x=3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      inventoryCode: "C1.4-D",
      title: "Compute a composition",
      promptMarkdown: "Let $f(x)=x^2$ and $g(x)=x+1$. Find $(f\\circ g)(x)$.",
      stepsMarkdown: [
        "Composition means substitute $g(x)$ into $f$.",
        "$(f\\circ g)(x)=f(x+1)$.",
        "Since $f(u)=u^2$, the result is $(x+1)^2$."
      ],
      conclusionMarkdown: "$(f\\circ g)(x)=(x+1)^2$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      inventoryCode: "C1.4-C",
      title: "Find a domain",
      promptMarkdown: "Find the domain of $f(x)=\\sqrt{x-1}/(x-3)$.",
      stepsMarkdown: [
        "The square root needs $x-1\\geq0$, so $x\\geq1$.",
        "The denominator needs $x-3\\neq0$.",
        "Combine these restrictions."
      ],
      conclusionMarkdown: "The domain is $[1,3)\\cup(3,\\infty)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      inventoryCode: "C1.5-D",
      title: "Find a rational-function domain",
      promptMarkdown: "Find the domain of $f(x)=\\frac{x+1}{x^2-4}$.",
      stepsMarkdown: [
        "Factor the denominator: $x^2-4=(x-2)(x+2)$.",
        "Exclude $x=2$ and $x=-2$.",
        "All other real numbers are allowed."
      ],
      conclusionMarkdown: "The domain is $\\mathbb{R}\\setminus\\{-2,2\\}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      inventoryCode: "C1.5-C",
      title: "Find zeros and excluded points",
      promptMarkdown:
        "For $f(x)=\\frac{x-1}{x+2}$, find the zero and the excluded point.",
      stepsMarkdown: [
        "The zero comes from $x-1=0$, so $x=1$.",
        "The excluded point comes from $x+2=0$, so $x=-2$.",
        "The function is not defined at $x=-2$."
      ],
      conclusionMarkdown: "The zero is $1$ and the excluded point is $-2$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000156",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      inventoryCode: "C1.6-T",
      title: "Use exact trig values",
      promptMarkdown: "Compute $\\sin(\\pi/6)$ and $\\cos(\\pi/3)$.",
      stepsMarkdown: [
        "Use the standard exact-value table.",
        "$\\sin(\\pi/6)=1/2$.",
        "$\\cos(\\pi/3)=1/2$."
      ],
      conclusionMarkdown: "Both values are $1/2$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000157",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      inventoryCode: "C1.6-H",
      title: "Simplify a trig expression",
      promptMarkdown: "Simplify $\\frac{1-\\cos^2x}{\\sin x}$ where $\\sin x\\neq0$.",
      stepsMarkdown: [
        "Use $1-\\cos^2x=\\sin^2x$.",
        "Then $\\frac{1-\\cos^2x}{\\sin x}=\\frac{\\sin^2x}{\\sin x}$.",
        "Since $\\sin x\\neq0$, cancel one factor."
      ],
      conclusionMarkdown: "The simplified expression is $\\sin x$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000158",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      inventoryCode: "C1.6-C",
      title: "Solve a basic trig equation",
      promptMarkdown: "Solve $\\sin x=\\frac12$ for $0\\leq x\\leq2\\pi$.",
      stepsMarkdown: [
        "The reference angle is $\\pi/6$.",
        "Sine is positive in quadrants I and II.",
        "The angles are $\\pi/6$ and $5\\pi/6$."
      ],
      conclusionMarkdown: "The solutions are $x=\\pi/6,5\\pi/6$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000159",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      inventoryCode: "C1.7-T",
      title: "Recognise an elementary function",
      promptMarkdown: "Decide whether $f(x)=\\sqrt{x^2+1}+\\sin x$ is elementary.",
      stepsMarkdown: [
        "$x^2+1$ is polynomial.",
        "The square root and sine functions are elementary.",
        "A finite sum of elementary functions is elementary."
      ],
      conclusionMarkdown: "The function is elementary.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000160",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      inventoryCode: "C1.8-D",
      title: "Check whether a relation is a function",
      promptMarkdown:
        "Does $x^2+y^2=1$ define $y$ as a single function of $x$ on $[-1,1]$?",
      stepsMarkdown: [
        "For many $x$ values, there are two possible $y$ values.",
        "For example, at $x=0$, $y=1$ or $y=-1$.",
        "This fails the single-output requirement."
      ],
      conclusionMarkdown: "The full circle does not define one function $y=f(x)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      inventoryCode: "C1.8-C",
      title: "Find branches of a circle",
      promptMarkdown: "Solve $x^2+y^2=1$ for $y$.",
      stepsMarkdown: [
        "Move $x^2$ to the right: $y^2=1-x^2$.",
        "Take square roots with both signs.",
        "Require $1-x^2\\geq0$, so $-1\\leq x\\leq1$."
      ],
      conclusionMarkdown: "The branches are $y=\\pm\\sqrt{1-x^2}$ for $x\\in[-1,1]$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      inventoryCode: "C1.9-D",
      title: "Identify a removable discontinuity",
      promptMarkdown: "Is $f(x)=\\frac{x^2-1}{x-1}$ continuous at $x=1$?",
      stepsMarkdown: [
        "The formula is undefined at $x=1$ because the denominator is zero.",
        "Even though it simplifies to $x+1$ for $x\\neq1$, $f(1)$ does not exist.",
        "Continuity requires the function value to exist."
      ],
      conclusionMarkdown: "The function is not continuous at $x=1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      inventoryCode: "C1.9-C",
      title: "Choose a parameter for continuity",
      promptMarkdown:
        "Find $k$ so that $f(x)=x^2$ for $x<1$ and $f(x)=kx$ for $x\\geq1$ is continuous at $x=1$.",
      stepsMarkdown: [
        "The left-hand limit at $1$ is $1^2=1$.",
        "The value from the right-hand formula is $k\\cdot1=k$.",
        "Set $k=1$."
      ],
      conclusionMarkdown: "Continuity at the join requires $k=1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      inventoryCode: "C1.10-A",
      title: "Choose a Maple command",
      promptMarkdown: "Which Maple-style command would you use to graph $y=x^2-1$?",
      stepsMarkdown: [
        "The task is graphing, not solving.",
        "Use the plotting command.",
        "A typical command is `plot(x^2-1,x=-3..3)`."
      ],
      conclusionMarkdown: "Use a plot command with an explicit $x$ range.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      inventoryCode: "C1.P-Q",
      title: "Run the C1 checklist",
      promptMarkdown:
        "What should you check before simplifying $\\frac{x^2-1}{x-1}$ to $x+1$?",
      stepsMarkdown: [
        "Factor the numerator: $(x-1)(x+1)$.",
        "The original expression excludes $x=1$.",
        "The simplified formula has the same values only for $x\\neq1$."
      ],
      conclusionMarkdown: "The domain restriction must be kept after simplification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      inventoryCode: "C1.1-D",
      title: "Practice set: C1.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001441",
        "00000007-0000-4000-8000-000000001442",
        "00000007-0000-4000-8000-000000001443",
        "00000007-0000-4000-8000-000000001444",
        "00000007-0000-4000-8000-000000001445"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000146",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000146",
      inventoryCode: "C1.1-C",
      title: "Practice set: C1.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001451",
        "00000007-0000-4000-8000-000000001452",
        "00000007-0000-4000-8000-000000001453",
        "00000007-0000-4000-8000-000000001454",
        "00000007-0000-4000-8000-000000001455"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000147",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000147",
      inventoryCode: "C1.2-T",
      title: "Practice set: C1.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001461",
        "00000007-0000-4000-8000-000000001462",
        "00000007-0000-4000-8000-000000001463",
        "00000007-0000-4000-8000-000000001464",
        "00000007-0000-4000-8000-000000001465"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000148",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000148",
      inventoryCode: "C1.2-C",
      title: "Practice set: C1.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001471",
        "00000007-0000-4000-8000-000000001472",
        "00000007-0000-4000-8000-000000001473",
        "00000007-0000-4000-8000-000000001474",
        "00000007-0000-4000-8000-000000001475"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000149",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000149",
      inventoryCode: "C1.3-D",
      title: "Practice set: C1.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001481",
        "00000007-0000-4000-8000-000000001482",
        "00000007-0000-4000-8000-000000001483",
        "00000007-0000-4000-8000-000000001484",
        "00000007-0000-4000-8000-000000001485"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000150",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000150",
      inventoryCode: "C1.3-H",
      title: "Practice set: C1.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001491",
        "00000007-0000-4000-8000-000000001492",
        "00000007-0000-4000-8000-000000001493",
        "00000007-0000-4000-8000-000000001494",
        "00000007-0000-4000-8000-000000001495"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000151",
      inventoryCode: "C1.3-C",
      title: "Practice set: C1.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001501",
        "00000007-0000-4000-8000-000000001502",
        "00000007-0000-4000-8000-000000001503",
        "00000007-0000-4000-8000-000000001504",
        "00000007-0000-4000-8000-000000001505"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      inventoryCode: "C1.4-D",
      title: "Practice set: C1.4-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001511",
        "00000007-0000-4000-8000-000000001512",
        "00000007-0000-4000-8000-000000001513",
        "00000007-0000-4000-8000-000000001514",
        "00000007-0000-4000-8000-000000001515"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      inventoryCode: "C1.4-C",
      title: "Practice set: C1.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001521",
        "00000007-0000-4000-8000-000000001522",
        "00000007-0000-4000-8000-000000001523",
        "00000007-0000-4000-8000-000000001524",
        "00000007-0000-4000-8000-000000001525"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      inventoryCode: "C1.5-D",
      title: "Practice set: C1.5-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001531",
        "00000007-0000-4000-8000-000000001532",
        "00000007-0000-4000-8000-000000001533",
        "00000007-0000-4000-8000-000000001534",
        "00000007-0000-4000-8000-000000001535"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      inventoryCode: "C1.5-C",
      title: "Practice set: C1.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001541",
        "00000007-0000-4000-8000-000000001542",
        "00000007-0000-4000-8000-000000001543",
        "00000007-0000-4000-8000-000000001544",
        "00000007-0000-4000-8000-000000001545"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000156",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      inventoryCode: "C1.6-T",
      title: "Practice set: C1.6-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001551",
        "00000007-0000-4000-8000-000000001552",
        "00000007-0000-4000-8000-000000001553",
        "00000007-0000-4000-8000-000000001554",
        "00000007-0000-4000-8000-000000001555"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000157",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      inventoryCode: "C1.6-H",
      title: "Practice set: C1.6-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001561",
        "00000007-0000-4000-8000-000000001562",
        "00000007-0000-4000-8000-000000001563",
        "00000007-0000-4000-8000-000000001564",
        "00000007-0000-4000-8000-000000001565"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000158",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      inventoryCode: "C1.6-C",
      title: "Practice set: C1.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001571",
        "00000007-0000-4000-8000-000000001572",
        "00000007-0000-4000-8000-000000001573",
        "00000007-0000-4000-8000-000000001574",
        "00000007-0000-4000-8000-000000001575"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000159",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      inventoryCode: "C1.7-T",
      title: "Practice set: C1.7-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001581",
        "00000007-0000-4000-8000-000000001582",
        "00000007-0000-4000-8000-000000001583",
        "00000007-0000-4000-8000-000000001584",
        "00000007-0000-4000-8000-000000001585"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000160",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      inventoryCode: "C1.8-D",
      title: "Practice set: C1.8-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001591",
        "00000007-0000-4000-8000-000000001592",
        "00000007-0000-4000-8000-000000001593",
        "00000007-0000-4000-8000-000000001594",
        "00000007-0000-4000-8000-000000001595"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      inventoryCode: "C1.8-C",
      title: "Practice set: C1.8-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001601",
        "00000007-0000-4000-8000-000000001602",
        "00000007-0000-4000-8000-000000001603",
        "00000007-0000-4000-8000-000000001604",
        "00000007-0000-4000-8000-000000001605"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      inventoryCode: "C1.9-D",
      title: "Practice set: C1.9-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001611",
        "00000007-0000-4000-8000-000000001612",
        "00000007-0000-4000-8000-000000001613",
        "00000007-0000-4000-8000-000000001614",
        "00000007-0000-4000-8000-000000001615"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      inventoryCode: "C1.9-C",
      title: "Practice set: C1.9-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001621",
        "00000007-0000-4000-8000-000000001622",
        "00000007-0000-4000-8000-000000001623",
        "00000007-0000-4000-8000-000000001624",
        "00000007-0000-4000-8000-000000001625"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      inventoryCode: "C1.10-A",
      title: "Practice set: C1.10-A",
      questionIds: [
        "00000007-0000-4000-8000-000000001631",
        "00000007-0000-4000-8000-000000001632",
        "00000007-0000-4000-8000-000000001633"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      inventoryCode: "C1.P-Q",
      title: "Practice set: C1.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000001641",
        "00000007-0000-4000-8000-000000001642",
        "00000007-0000-4000-8000-000000001643"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000001441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C1.1-D: Write $\\{x\\in\\mathbb{R}:-2<x\\leq3\\}$ in interval notation.",
      promptLatex: "\\{x\\in\\mathbb{R}:-2<x\\leq3\\}",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-2,3]"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.1 Sets of numbers is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The lower endpoint is excluded and the upper endpoint is included.",
      solutionLatex: "(-2,3]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ],
      tags: [
        "C1",
        "C1.1",
        "definition",
        "C1.1-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.1-D: Write $x<-1$ or $x\\geq2$ in interval notation.",
      promptLatex: "x<-1\\text{ or }x\\geq2",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-\\infty,-1)\\cup[2,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.1 Sets of numbers is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The word 'or' becomes union; $\\infty$ is never included.",
      solutionLatex: "(-\\infty,-1)\\cup[2,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ],
      tags: [
        "C1",
        "C1.1",
        "definition",
        "C1.1-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.1-D: Choose the correct interval-notation statement.",
      promptLatex: "[a,b]",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001443-a",
          label: "A",
          bodyMarkdown: "$[a,b]$ contains both endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000001443-b",
          label: "B",
          bodyMarkdown: "$(a,b)$ contains both endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000001443-c",
          label: "C",
          bodyMarkdown: "$[a,b)$ excludes $a$ and includes $b$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001443-a"]
      },
      hints: [
        "Identify what C1.1 Sets of numbers is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Square brackets mean the endpoint is included.",
      solutionLatex: "a\\leq x\\leq b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ],
      tags: [
        "C1",
        "C1.1",
        "definition",
        "C1.1-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C1.1-D: Enter 1 if $2\\in[1,3]$ is true and 0 if it is false.",
      promptLatex: "2\\in[1,3]",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Identify what C1.1 Sets of numbers is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$2$ lies between $1$ and $3$, inclusive.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ],
      tags: [
        "C1",
        "C1.1",
        "definition",
        "C1.1-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C1.1-D: Type the smallest usual number system among $\\mathbb{N},\\mathbb{Z},\\mathbb{Q},\\mathbb{R}$ containing $\\frac35$.",
      promptLatex: "\\frac{3}{5}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbb{Q}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.1 Sets of numbers is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$\\frac35$ is rational.",
      solutionLatex: "\\mathbb{Q}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ],
      tags: [
        "C1",
        "C1.1",
        "definition",
        "C1.1-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000146",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C1.1-C: Write $\\{x\\in\\mathbb{R}:-2<x\\leq3\\}$ in interval notation.",
      promptLatex: "\\{x\\in\\mathbb{R}:-2<x\\leq3\\}",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-2,3]"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.1 Sets of numbers is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The lower endpoint is excluded and the upper endpoint is included.",
      solutionLatex: "(-2,3]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ],
      tags: [
        "C1",
        "C1.1",
        "computation",
        "C1.1-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000146",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.1-C: Write $x<-1$ or $x\\geq2$ in interval notation.",
      promptLatex: "x<-1\\text{ or }x\\geq2",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-\\infty,-1)\\cup[2,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.1 Sets of numbers is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The word 'or' becomes union; $\\infty$ is never included.",
      solutionLatex: "(-\\infty,-1)\\cup[2,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ],
      tags: [
        "C1",
        "C1.1",
        "computation",
        "C1.1-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000146",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.1-C: Choose the correct interval-notation statement.",
      promptLatex: "[a,b]",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001453-a",
          label: "A",
          bodyMarkdown: "$[a,b]$ contains both endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000001453-b",
          label: "B",
          bodyMarkdown: "$(a,b)$ contains both endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000001453-c",
          label: "C",
          bodyMarkdown: "$[a,b)$ excludes $a$ and includes $b$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001453-a"]
      },
      hints: [
        "Identify what C1.1 Sets of numbers is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Square brackets mean the endpoint is included.",
      solutionLatex: "a\\leq x\\leq b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ],
      tags: [
        "C1",
        "C1.1",
        "computation",
        "C1.1-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000146",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C1.1-C: Enter 1 if $2\\in[1,3]$ is true and 0 if it is false.",
      promptLatex: "2\\in[1,3]",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Identify what C1.1 Sets of numbers is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$2$ lies between $1$ and $3$, inclusive.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ],
      tags: [
        "C1",
        "C1.1",
        "computation",
        "C1.1-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000146",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C1.1-C: Type the smallest usual number system among $\\mathbb{N},\\mathbb{Z},\\mathbb{Q},\\mathbb{R}$ containing $\\frac35$.",
      promptLatex: "\\frac{3}{5}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbb{Q}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.1 Sets of numbers is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$\\frac35$ is rational.",
      solutionLatex: "\\mathbb{Q}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ],
      tags: [
        "C1",
        "C1.1",
        "computation",
        "C1.1-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000147",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.2-T: Solve $(x-1)(x+2)>0$.",
      promptLatex: "(x-1)(x+2)>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-\\infty,-2)\\cup(1,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.2 Solving inequalities is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The factors have the same sign outside the roots $-2$ and $1$.",
      solutionLatex: "(-\\infty,-2)\\cup(1,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ],
      tags: [
        "C1",
        "C1.2",
        "definition",
        "C1.2-T",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000147",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.2-T: Solve $\\frac{x-1}{x+2}\\geq0$.",
      promptLatex: "\\frac{x-1}{x+2}\\geq0",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-\\infty,-2)\\cup[1,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.2 Solving inequalities is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "$x=-2$ is excluded and $x=1$ is included because equality is allowed.",
      solutionLatex: "(-\\infty,-2)\\cup[1,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ],
      tags: [
        "C1",
        "C1.2",
        "definition",
        "C1.2-T",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000147",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.2-T: Choose the correct rational-inequality rule.",
      promptLatex: "\\frac{p(x)}{q(x)}\\geq0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001463-a",
          label: "A",
          bodyMarkdown:
            "Zeros of the denominator are sign-chart break points but cannot be included."
        },
        {
          id: "00000007-0000-4000-8000-000000001463-b",
          label: "B",
          bodyMarkdown:
            "Zeros of the denominator are included whenever the inequality has $\\geq$."
        },
        {
          id: "00000007-0000-4000-8000-000000001463-c",
          label: "C",
          bodyMarkdown: "Only numerator zeros matter in rational inequalities."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001463-a"]
      },
      hints: [
        "Identify what C1.2 Solving inequalities is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The denominator controls where the expression is undefined.",
      solutionLatex: "q(x)\\neq0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ],
      tags: [
        "C1",
        "C1.2",
        "definition",
        "C1.2-T",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000147",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C1.2-T: Fill the sign-chart setup for $(x-1)(x+2)>0$.",
      promptLatex: "(x-1)(x+2)>0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000014791",
            promptMarkdown: "Critical points.",
            acceptedLatex: ["-2,1", "1,-2"],
            hintMarkdown: "Set each factor equal to zero."
          },
          {
            id: "00000012-0000-4000-8000-000000014792",
            promptMarkdown: "Solution interval.",
            acceptedLatex: ["(-\\infty,-2)\\cup(1,\\infty)"],
            hintMarkdown: "The product is positive outside the two simple roots."
          }
        ]
      },
      hints: [
        "Identify what C1.2 Solving inequalities is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "A sign chart separates the real line at the critical points.",
      solutionLatex: "(-\\infty,-2)\\cup(1,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ],
      tags: [
        "C1",
        "C1.2",
        "definition",
        "C1.2-T",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000147",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.2-T: Solve $x^2\\leq9$.",
      promptLatex: "x^2\\leq9",
      validation: {
        kind: "latex",
        acceptedLatex: ["[-3,3]"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.2 Solving inequalities is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$x^2\\leq9$ is equivalent to $-3\\leq x\\leq3$.",
      solutionLatex: "[-3,3]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ],
      tags: [
        "C1",
        "C1.2",
        "definition",
        "C1.2-T",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000148",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.2-C: Solve $(x-1)(x+2)>0$.",
      promptLatex: "(x-1)(x+2)>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-\\infty,-2)\\cup(1,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.2 Solving inequalities is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The factors have the same sign outside the roots $-2$ and $1$.",
      solutionLatex: "(-\\infty,-2)\\cup(1,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ],
      tags: [
        "C1",
        "C1.2",
        "computation",
        "C1.2-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000148",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.2-C: Solve $\\frac{x-1}{x+2}\\geq0$.",
      promptLatex: "\\frac{x-1}{x+2}\\geq0",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-\\infty,-2)\\cup[1,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.2 Solving inequalities is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "$x=-2$ is excluded and $x=1$ is included because equality is allowed.",
      solutionLatex: "(-\\infty,-2)\\cup[1,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ],
      tags: [
        "C1",
        "C1.2",
        "computation",
        "C1.2-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000148",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.2-C: Choose the correct rational-inequality rule.",
      promptLatex: "\\frac{p(x)}{q(x)}\\geq0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001473-a",
          label: "A",
          bodyMarkdown:
            "Zeros of the denominator are sign-chart break points but cannot be included."
        },
        {
          id: "00000007-0000-4000-8000-000000001473-b",
          label: "B",
          bodyMarkdown:
            "Zeros of the denominator are included whenever the inequality has $\\geq$."
        },
        {
          id: "00000007-0000-4000-8000-000000001473-c",
          label: "C",
          bodyMarkdown: "Only numerator zeros matter in rational inequalities."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001473-a"]
      },
      hints: [
        "Identify what C1.2 Solving inequalities is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The denominator controls where the expression is undefined.",
      solutionLatex: "q(x)\\neq0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ],
      tags: [
        "C1",
        "C1.2",
        "computation",
        "C1.2-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001474",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000148",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C1.2-C: Fill the sign-chart setup for $(x-1)(x+2)>0$.",
      promptLatex: "(x-1)(x+2)>0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000014891",
            promptMarkdown: "Critical points.",
            acceptedLatex: ["-2,1", "1,-2"],
            hintMarkdown: "Set each factor equal to zero."
          },
          {
            id: "00000012-0000-4000-8000-000000014892",
            promptMarkdown: "Solution interval.",
            acceptedLatex: ["(-\\infty,-2)\\cup(1,\\infty)"],
            hintMarkdown: "The product is positive outside the two simple roots."
          }
        ]
      },
      hints: [
        "Identify what C1.2 Solving inequalities is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "A sign chart separates the real line at the critical points.",
      solutionLatex: "(-\\infty,-2)\\cup(1,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ],
      tags: [
        "C1",
        "C1.2",
        "computation",
        "C1.2-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001475",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000148",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.2-C: Solve $x^2\\leq9$.",
      promptLatex: "x^2\\leq9",
      validation: {
        kind: "latex",
        acceptedLatex: ["[-3,3]"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.2 Solving inequalities is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$x^2\\leq9$ is equivalent to $-3\\leq x\\leq3$.",
      solutionLatex: "[-3,3]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ],
      tags: [
        "C1",
        "C1.2",
        "computation",
        "C1.2-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000149",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.3-D: Solve $|x-3|<2$.",
      promptLatex: "|x-3|<2",
      validation: {
        kind: "latex",
        acceptedLatex: ["(1,5)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.3 Absolute values is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The expression means $x$ is within distance $2$ of $3$.",
      solutionLatex: "(1,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ],
      tags: [
        "C1",
        "C1.3",
        "definition",
        "C1.3-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000149",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.3-D: Solve $|2x-1|\\geq3$.",
      promptLatex: "|2x-1|\\geq3",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-\\infty,-1]\\cup[2,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.3 Absolute values is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Split into $2x-1\\leq-3$ or $2x-1\\geq3$.",
      solutionLatex: "(-\\infty,-1]\\cup[2,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ],
      tags: [
        "C1",
        "C1.3",
        "definition",
        "C1.3-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000149",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.3-D: Choose the correct absolute-value interpretation.",
      promptLatex: "|x-a|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001483-a",
          label: "A",
          bodyMarkdown: "$|x-a|$ is the distance between $x$ and $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001483-b",
          label: "B",
          bodyMarkdown: "$|x-a|$ is always equal to $x-a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001483-c",
          label: "C",
          bodyMarkdown: "$|x|<a$ with $a>0$ gives two outer rays."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001483-a"]
      },
      hints: [
        "Identify what C1.3 Absolute values is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Distance is the safest interpretation for absolute-value inequalities.",
      solutionLatex: "\\text{distance from }a",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ],
      tags: [
        "C1",
        "C1.3",
        "definition",
        "C1.3-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000149",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C1.3-D: Fill the split for $|2x-1|\\geq3$.",
      promptLatex: "|2x-1|\\geq3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000014991",
            promptMarkdown: "First branch.",
            acceptedLatex: ["2x-1\\geq3"],
            hintMarkdown: "Use the right-hand outer inequality."
          },
          {
            id: "00000012-0000-4000-8000-000000014992",
            promptMarkdown: "Second branch.",
            acceptedLatex: ["2x-1\\leq-3"],
            hintMarkdown: "Use the left-hand outer inequality."
          }
        ]
      },
      hints: [
        "Identify what C1.3 Absolute values is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Greater-than absolute-value inequalities split into two outer cases.",
      solutionLatex: "x\\geq2\\text{ or }x\\leq-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ],
      tags: [
        "C1",
        "C1.3",
        "definition",
        "C1.3-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000149",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C1.3-D: Solve $|x+2|=5$ and type the two solutions separated by a comma.",
      promptLatex: "|x+2|=5",
      validation: {
        kind: "latex",
        acceptedLatex: ["-7,3", "3,-7"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.3 Absolute values is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Split into $x+2=5$ and $x+2=-5$.",
      solutionLatex: "-7,3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ],
      tags: [
        "C1",
        "C1.3",
        "definition",
        "C1.3-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000150",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.3-H: Solve $|x-3|<2$.",
      promptLatex: "|x-3|<2",
      validation: {
        kind: "latex",
        acceptedLatex: ["(1,5)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.3 Absolute values is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The expression means $x$ is within distance $2$ of $3$.",
      solutionLatex: "(1,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ],
      tags: ["C1", "C1.3", "theorem", "C1.3-H", "exam-style", "authored-c1-practice"],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000150",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.3-H: Solve $|2x-1|\\geq3$.",
      promptLatex: "|2x-1|\\geq3",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-\\infty,-1]\\cup[2,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.3 Absolute values is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Split into $2x-1\\leq-3$ or $2x-1\\geq3$.",
      solutionLatex: "(-\\infty,-1]\\cup[2,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ],
      tags: ["C1", "C1.3", "theorem", "C1.3-H", "exam-style", "authored-c1-practice"],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000150",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.3-H: Choose the correct absolute-value interpretation.",
      promptLatex: "|x-a|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001493-a",
          label: "A",
          bodyMarkdown: "$|x-a|$ is the distance between $x$ and $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001493-b",
          label: "B",
          bodyMarkdown: "$|x-a|$ is always equal to $x-a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001493-c",
          label: "C",
          bodyMarkdown: "$|x|<a$ with $a>0$ gives two outer rays."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001493-a"]
      },
      hints: [
        "Identify what C1.3 Absolute values is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Distance is the safest interpretation for absolute-value inequalities.",
      solutionLatex: "\\text{distance from }a",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ],
      tags: ["C1", "C1.3", "theorem", "C1.3-H", "exam-style", "authored-c1-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001494",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000150",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C1.3-H: Fill the split for $|2x-1|\\geq3$.",
      promptLatex: "|2x-1|\\geq3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015091",
            promptMarkdown: "First branch.",
            acceptedLatex: ["2x-1\\geq3"],
            hintMarkdown: "Use the right-hand outer inequality."
          },
          {
            id: "00000012-0000-4000-8000-000000015092",
            promptMarkdown: "Second branch.",
            acceptedLatex: ["2x-1\\leq-3"],
            hintMarkdown: "Use the left-hand outer inequality."
          }
        ]
      },
      hints: [
        "Identify what C1.3 Absolute values is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Greater-than absolute-value inequalities split into two outer cases.",
      solutionLatex: "x\\geq2\\text{ or }x\\leq-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ],
      tags: ["C1", "C1.3", "theorem", "C1.3-H", "exam-style", "authored-c1-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001495",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000150",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C1.3-H: Solve $|x+2|=5$ and type the two solutions separated by a comma.",
      promptLatex: "|x+2|=5",
      validation: {
        kind: "latex",
        acceptedLatex: ["-7,3", "3,-7"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.3 Absolute values is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Split into $x+2=5$ and $x+2=-5$.",
      solutionLatex: "-7,3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ],
      tags: ["C1", "C1.3", "theorem", "C1.3-H", "exam-style", "authored-c1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000151",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.3-C: Solve $|x-3|<2$.",
      promptLatex: "|x-3|<2",
      validation: {
        kind: "latex",
        acceptedLatex: ["(1,5)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.3 Absolute values is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The expression means $x$ is within distance $2$ of $3$.",
      solutionLatex: "(1,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ],
      tags: [
        "C1",
        "C1.3",
        "computation",
        "C1.3-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000151",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.3-C: Solve $|2x-1|\\geq3$.",
      promptLatex: "|2x-1|\\geq3",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-\\infty,-1]\\cup[2,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.3 Absolute values is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Split into $2x-1\\leq-3$ or $2x-1\\geq3$.",
      solutionLatex: "(-\\infty,-1]\\cup[2,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ],
      tags: [
        "C1",
        "C1.3",
        "computation",
        "C1.3-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000151",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.3-C: Choose the correct absolute-value interpretation.",
      promptLatex: "|x-a|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001503-a",
          label: "A",
          bodyMarkdown: "$|x-a|$ is the distance between $x$ and $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001503-b",
          label: "B",
          bodyMarkdown: "$|x-a|$ is always equal to $x-a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001503-c",
          label: "C",
          bodyMarkdown: "$|x|<a$ with $a>0$ gives two outer rays."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001503-a"]
      },
      hints: [
        "Identify what C1.3 Absolute values is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Distance is the safest interpretation for absolute-value inequalities.",
      solutionLatex: "\\text{distance from }a",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ],
      tags: [
        "C1",
        "C1.3",
        "computation",
        "C1.3-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001504",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000151",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C1.3-C: Fill the split for $|2x-1|\\geq3$.",
      promptLatex: "|2x-1|\\geq3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015191",
            promptMarkdown: "First branch.",
            acceptedLatex: ["2x-1\\geq3"],
            hintMarkdown: "Use the right-hand outer inequality."
          },
          {
            id: "00000012-0000-4000-8000-000000015192",
            promptMarkdown: "Second branch.",
            acceptedLatex: ["2x-1\\leq-3"],
            hintMarkdown: "Use the left-hand outer inequality."
          }
        ]
      },
      hints: [
        "Identify what C1.3 Absolute values is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Greater-than absolute-value inequalities split into two outer cases.",
      solutionLatex: "x\\geq2\\text{ or }x\\leq-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ],
      tags: [
        "C1",
        "C1.3",
        "computation",
        "C1.3-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001505",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000151",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C1.3-C: Solve $|x+2|=5$ and type the two solutions separated by a comma.",
      promptLatex: "|x+2|=5",
      validation: {
        kind: "latex",
        acceptedLatex: ["-7,3", "3,-7"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.3 Absolute values is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Split into $x+2=5$ and $x+2=-5$.",
      solutionLatex: "-7,3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ],
      tags: [
        "C1",
        "C1.3",
        "computation",
        "C1.3-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.4-D: Find $(f\\circ g)(x)$.",
      promptLatex: "f(x)=x^2,\\quad g(x)=x+1",
      validation: {
        kind: "latex",
        acceptedLatex: ["(x+1)^2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.4 Functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Substitute $g(x)$ into $f$.",
      solutionLatex: "(x+1)^2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ],
      tags: [
        "C1",
        "C1.4",
        "definition",
        "C1.4-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.4-D: Find the domain of $f(x)=\\frac{\\sqrt{x-1}}{x-3}$.",
      promptLatex: "f(x)=\\frac{\\sqrt{x-1}}{x-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["[1,3)\\cup(3,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.4 Functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Require $x\\geq1$ and exclude $x=3$.",
      solutionLatex: "[1,3)\\cup(3,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ],
      tags: [
        "C1",
        "C1.4",
        "definition",
        "C1.4-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.4-D: Choose the correct definition of a function.",
      promptLatex: "f:A\\to B",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001513-a",
          label: "A",
          bodyMarkdown:
            "A function assigns exactly one output to each input in its domain."
        },
        {
          id: "00000007-0000-4000-8000-000000001513-b",
          label: "B",
          bodyMarkdown:
            "A function can assign two outputs to one input if both outputs are real."
        },
        {
          id: "00000007-0000-4000-8000-000000001513-c",
          label: "C",
          bodyMarkdown: "The codomain must equal the range."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001513-a"]
      },
      hints: [
        "Identify what C1.4 Functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Single-valuedness is part of the definition.",
      solutionLatex: "x\\mapsto f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ],
      tags: [
        "C1",
        "C1.4",
        "definition",
        "C1.4-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C1.4-D: Compute $(f\\circ g)(4)$.",
      promptLatex: "f(x)=x^2,\\quad g(x)=x+1",
      validation: {
        kind: "numeric",
        expected: 25,
        tolerance: 0.001
      },
      hints: [
        "Identify what C1.4 Functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$g(4)=5$ and $f(5)=25$.",
      solutionLatex: "25",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ],
      tags: [
        "C1",
        "C1.4",
        "definition",
        "C1.4-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C1.4-D: Find the range of $f:\\mathbb{R}\\to\\mathbb{R}$, $f(x)=x^2$.",
      promptLatex: "f(x)=x^2,\\quad x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["[0,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.4 Functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Squares are non-negative and every non-negative value is attained.",
      solutionLatex: "[0,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ],
      tags: [
        "C1",
        "C1.4",
        "definition",
        "C1.4-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.4-C: Find $(f\\circ g)(x)$.",
      promptLatex: "f(x)=x^2,\\quad g(x)=x+1",
      validation: {
        kind: "latex",
        acceptedLatex: ["(x+1)^2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.4 Functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Substitute $g(x)$ into $f$.",
      solutionLatex: "(x+1)^2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ],
      tags: [
        "C1",
        "C1.4",
        "computation",
        "C1.4-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.4-C: Find the domain of $f(x)=\\frac{\\sqrt{x-1}}{x-3}$.",
      promptLatex: "f(x)=\\frac{\\sqrt{x-1}}{x-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["[1,3)\\cup(3,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.4 Functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Require $x\\geq1$ and exclude $x=3$.",
      solutionLatex: "[1,3)\\cup(3,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ],
      tags: [
        "C1",
        "C1.4",
        "computation",
        "C1.4-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.4-C: Choose the correct definition of a function.",
      promptLatex: "f:A\\to B",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001523-a",
          label: "A",
          bodyMarkdown:
            "A function assigns exactly one output to each input in its domain."
        },
        {
          id: "00000007-0000-4000-8000-000000001523-b",
          label: "B",
          bodyMarkdown:
            "A function can assign two outputs to one input if both outputs are real."
        },
        {
          id: "00000007-0000-4000-8000-000000001523-c",
          label: "C",
          bodyMarkdown: "The codomain must equal the range."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001523-a"]
      },
      hints: [
        "Identify what C1.4 Functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Single-valuedness is part of the definition.",
      solutionLatex: "x\\mapsto f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ],
      tags: [
        "C1",
        "C1.4",
        "computation",
        "C1.4-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C1.4-C: Compute $(f\\circ g)(4)$.",
      promptLatex: "f(x)=x^2,\\quad g(x)=x+1",
      validation: {
        kind: "numeric",
        expected: 25,
        tolerance: 0.001
      },
      hints: [
        "Identify what C1.4 Functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$g(4)=5$ and $f(5)=25$.",
      solutionLatex: "25",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ],
      tags: [
        "C1",
        "C1.4",
        "computation",
        "C1.4-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C1.4-C: Find the range of $f:\\mathbb{R}\\to\\mathbb{R}$, $f(x)=x^2$.",
      promptLatex: "f(x)=x^2,\\quad x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["[0,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.4 Functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Squares are non-negative and every non-negative value is attained.",
      solutionLatex: "[0,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ],
      tags: [
        "C1",
        "C1.4",
        "computation",
        "C1.4-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.5-D: Find the domain of $f(x)=\\frac{x+1}{x^2-4}$.",
      promptLatex: "f(x)=\\frac{x+1}{x^2-4}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbb{R}\\setminus\\{-2,2\\}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.5 Polynomials and rational functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Exclude the zeros of $x^2-4=(x-2)(x+2)$.",
      solutionLatex: "\\mathbb{R}\\setminus\\{-2,2\\}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ],
      tags: [
        "C1",
        "C1.5",
        "definition",
        "C1.5-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C1.5-D: Enter the zero of $f(x)=\\frac{x-1}{x+2}$.",
      promptLatex: "f(x)=\\frac{x-1}{x+2}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Identify what C1.5 Polynomials and rational functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The zero comes from the numerator equation $x-1=0$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ],
      tags: [
        "C1",
        "C1.5",
        "definition",
        "C1.5-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.5-D: Choose the correct rational-function statement.",
      promptLatex: "\\frac{p(x)}{q(x)}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001533-a",
          label: "A",
          bodyMarkdown:
            "A rational function has the form $p(x)/q(x)$ with $q(x)\\neq0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001533-b",
          label: "B",
          bodyMarkdown:
            "A rational function allows the denominator to be zero at isolated points."
        },
        {
          id: "00000007-0000-4000-8000-000000001533-c",
          label: "C",
          bodyMarkdown: "Every function involving a square root is rational."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001533-a"]
      },
      hints: [
        "Identify what C1.5 Polynomials and rational functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Denominator restrictions are part of the domain.",
      solutionLatex: "q(x)\\neq0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ],
      tags: [
        "C1",
        "C1.5",
        "definition",
        "C1.5-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001534",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C1.5-D: Type the excluded $x$ value for $f(x)=\\frac{x-1}{x+2}$.",
      promptLatex: "f(x)=\\frac{x-1}{x+2}",
      validation: {
        kind: "latex",
        acceptedLatex: ["-2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.5 Polynomials and rational functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The denominator is zero at $x=-2$.",
      solutionLatex: "-2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ],
      tags: [
        "C1",
        "C1.5",
        "definition",
        "C1.5-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001535",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C1.5-D: Enter the degree of $p(x)=2x^3-x+1$.",
      promptLatex: "p(x)=2x^3-x+1",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Identify what C1.5 Polynomials and rational functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The highest power of $x$ with non-zero coefficient is $3$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ],
      tags: [
        "C1",
        "C1.5",
        "definition",
        "C1.5-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.5-C: Find the domain of $f(x)=\\frac{x+1}{x^2-4}$.",
      promptLatex: "f(x)=\\frac{x+1}{x^2-4}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbb{R}\\setminus\\{-2,2\\}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.5 Polynomials and rational functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Exclude the zeros of $x^2-4=(x-2)(x+2)$.",
      solutionLatex: "\\mathbb{R}\\setminus\\{-2,2\\}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ],
      tags: [
        "C1",
        "C1.5",
        "computation",
        "C1.5-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C1.5-C: Enter the zero of $f(x)=\\frac{x-1}{x+2}$.",
      promptLatex: "f(x)=\\frac{x-1}{x+2}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Identify what C1.5 Polynomials and rational functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The zero comes from the numerator equation $x-1=0$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ],
      tags: [
        "C1",
        "C1.5",
        "computation",
        "C1.5-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.5-C: Choose the correct rational-function statement.",
      promptLatex: "\\frac{p(x)}{q(x)}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001543-a",
          label: "A",
          bodyMarkdown:
            "A rational function has the form $p(x)/q(x)$ with $q(x)\\neq0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001543-b",
          label: "B",
          bodyMarkdown:
            "A rational function allows the denominator to be zero at isolated points."
        },
        {
          id: "00000007-0000-4000-8000-000000001543-c",
          label: "C",
          bodyMarkdown: "Every function involving a square root is rational."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001543-a"]
      },
      hints: [
        "Identify what C1.5 Polynomials and rational functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Denominator restrictions are part of the domain.",
      solutionLatex: "q(x)\\neq0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ],
      tags: [
        "C1",
        "C1.5",
        "computation",
        "C1.5-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C1.5-C: Type the excluded $x$ value for $f(x)=\\frac{x-1}{x+2}$.",
      promptLatex: "f(x)=\\frac{x-1}{x+2}",
      validation: {
        kind: "latex",
        acceptedLatex: ["-2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.5 Polynomials and rational functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The denominator is zero at $x=-2$.",
      solutionLatex: "-2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ],
      tags: [
        "C1",
        "C1.5",
        "computation",
        "C1.5-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C1.5-C: Enter the degree of $p(x)=2x^3-x+1$.",
      promptLatex: "p(x)=2x^3-x+1",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Identify what C1.5 Polynomials and rational functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The highest power of $x$ with non-zero coefficient is $3$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ],
      tags: [
        "C1",
        "C1.5",
        "computation",
        "C1.5-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.6-T: Compute $\\sin(\\pi/6)$.",
      promptLatex: "\\sin\\frac{\\pi}{6}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{1}{2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.6 Trigonometric functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is a standard exact trig value.",
      solutionLatex: "\\frac{1}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ],
      tags: [
        "C1",
        "C1.6",
        "definition",
        "C1.6-T",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.6-T: Solve $\\sin x=\\frac12$ on $0\\leq x\\leq2\\pi$.",
      promptLatex: "\\sin x=\\frac12,\\quad 0\\leq x\\leq2\\pi",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{\\pi}{6},\\frac{5\\pi}{6}",
          "\\frac{5\\pi}{6},\\frac{\\pi}{6}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.6 Trigonometric functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Sine is positive in quadrants I and II.",
      solutionLatex: "\\frac{\\pi}{6},\\frac{5\\pi}{6}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ],
      tags: [
        "C1",
        "C1.6",
        "definition",
        "C1.6-T",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.6-T: Choose the correct period statement.",
      promptLatex: "\\sin x,\\cos x,\\tan x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001553-a",
          label: "A",
          bodyMarkdown:
            "Sine and cosine have period $2\\pi$; tangent has period $\\pi$."
        },
        {
          id: "00000007-0000-4000-8000-000000001553-b",
          label: "B",
          bodyMarkdown: "Sine, cosine, and tangent all have period $2\\pi$."
        },
        {
          id: "00000007-0000-4000-8000-000000001553-c",
          label: "C",
          bodyMarkdown: "Tangent has period $2\\pi$ and cosine has period $\\pi$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001553-a"]
      },
      hints: [
        "Identify what C1.6 Trigonometric functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This period distinction matters when solving trig equations.",
      solutionLatex: "2\\pi,2\\pi,\\pi",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ],
      tags: [
        "C1",
        "C1.6",
        "definition",
        "C1.6-T",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C1.6-T: Fill the identity simplification for $\\frac{1-\\cos^2x}{\\sin x}$.",
      promptLatex: "\\frac{1-\\cos^2x}{\\sin x}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015691",
            promptMarkdown: "Replacement for $1-\\cos^2x$.",
            acceptedLatex: ["\\sin^2x"],
            hintMarkdown: "Use $\\sin^2x+\\cos^2x=1$."
          },
          {
            id: "00000012-0000-4000-8000-000000015692",
            promptMarkdown: "Simplified expression.",
            acceptedLatex: ["\\sin x"],
            hintMarkdown: "Cancel one factor of $\\sin x$ when $\\sin x\\neq0$."
          }
        ]
      },
      hints: [
        "Identify what C1.6 Trigonometric functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The identity reduces the expression before cancellation.",
      solutionLatex: "\\sin x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ],
      tags: [
        "C1",
        "C1.6",
        "definition",
        "C1.6-T",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.6-T: Type $\\tan x$ in terms of sine and cosine.",
      promptLatex: "\\tan x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{\\sin x}{\\cos x}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.6 Trigonometric functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The quotient identity is $\\tan x=\\sin x/\\cos x$.",
      solutionLatex: "\\frac{\\sin x}{\\cos x}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ],
      tags: [
        "C1",
        "C1.6",
        "definition",
        "C1.6-T",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.6-H: Compute $\\sin(\\pi/6)$.",
      promptLatex: "\\sin\\frac{\\pi}{6}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{1}{2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.6 Trigonometric functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is a standard exact trig value.",
      solutionLatex: "\\frac{1}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ],
      tags: ["C1", "C1.6", "theorem", "C1.6-H", "exam-style", "authored-c1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.6-H: Solve $\\sin x=\\frac12$ on $0\\leq x\\leq2\\pi$.",
      promptLatex: "\\sin x=\\frac12,\\quad 0\\leq x\\leq2\\pi",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{\\pi}{6},\\frac{5\\pi}{6}",
          "\\frac{5\\pi}{6},\\frac{\\pi}{6}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.6 Trigonometric functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Sine is positive in quadrants I and II.",
      solutionLatex: "\\frac{\\pi}{6},\\frac{5\\pi}{6}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ],
      tags: ["C1", "C1.6", "theorem", "C1.6-H", "exam-style", "authored-c1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.6-H: Choose the correct period statement.",
      promptLatex: "\\sin x,\\cos x,\\tan x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001563-a",
          label: "A",
          bodyMarkdown:
            "Sine and cosine have period $2\\pi$; tangent has period $\\pi$."
        },
        {
          id: "00000007-0000-4000-8000-000000001563-b",
          label: "B",
          bodyMarkdown: "Sine, cosine, and tangent all have period $2\\pi$."
        },
        {
          id: "00000007-0000-4000-8000-000000001563-c",
          label: "C",
          bodyMarkdown: "Tangent has period $2\\pi$ and cosine has period $\\pi$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001563-a"]
      },
      hints: [
        "Identify what C1.6 Trigonometric functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This period distinction matters when solving trig equations.",
      solutionLatex: "2\\pi,2\\pi,\\pi",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ],
      tags: ["C1", "C1.6", "theorem", "C1.6-H", "exam-style", "authored-c1-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C1.6-H: Fill the identity simplification for $\\frac{1-\\cos^2x}{\\sin x}$.",
      promptLatex: "\\frac{1-\\cos^2x}{\\sin x}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015791",
            promptMarkdown: "Replacement for $1-\\cos^2x$.",
            acceptedLatex: ["\\sin^2x"],
            hintMarkdown: "Use $\\sin^2x+\\cos^2x=1$."
          },
          {
            id: "00000012-0000-4000-8000-000000015792",
            promptMarkdown: "Simplified expression.",
            acceptedLatex: ["\\sin x"],
            hintMarkdown: "Cancel one factor of $\\sin x$ when $\\sin x\\neq0$."
          }
        ]
      },
      hints: [
        "Identify what C1.6 Trigonometric functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The identity reduces the expression before cancellation.",
      solutionLatex: "\\sin x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ],
      tags: ["C1", "C1.6", "theorem", "C1.6-H", "exam-style", "authored-c1-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.6-H: Type $\\tan x$ in terms of sine and cosine.",
      promptLatex: "\\tan x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{\\sin x}{\\cos x}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.6 Trigonometric functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The quotient identity is $\\tan x=\\sin x/\\cos x$.",
      solutionLatex: "\\frac{\\sin x}{\\cos x}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ],
      tags: ["C1", "C1.6", "theorem", "C1.6-H", "exam-style", "authored-c1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.6-C: Compute $\\sin(\\pi/6)$.",
      promptLatex: "\\sin\\frac{\\pi}{6}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{1}{2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.6 Trigonometric functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is a standard exact trig value.",
      solutionLatex: "\\frac{1}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ],
      tags: [
        "C1",
        "C1.6",
        "computation",
        "C1.6-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.6-C: Solve $\\sin x=\\frac12$ on $0\\leq x\\leq2\\pi$.",
      promptLatex: "\\sin x=\\frac12,\\quad 0\\leq x\\leq2\\pi",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{\\pi}{6},\\frac{5\\pi}{6}",
          "\\frac{5\\pi}{6},\\frac{\\pi}{6}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.6 Trigonometric functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Sine is positive in quadrants I and II.",
      solutionLatex: "\\frac{\\pi}{6},\\frac{5\\pi}{6}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ],
      tags: [
        "C1",
        "C1.6",
        "computation",
        "C1.6-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.6-C: Choose the correct period statement.",
      promptLatex: "\\sin x,\\cos x,\\tan x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001573-a",
          label: "A",
          bodyMarkdown:
            "Sine and cosine have period $2\\pi$; tangent has period $\\pi$."
        },
        {
          id: "00000007-0000-4000-8000-000000001573-b",
          label: "B",
          bodyMarkdown: "Sine, cosine, and tangent all have period $2\\pi$."
        },
        {
          id: "00000007-0000-4000-8000-000000001573-c",
          label: "C",
          bodyMarkdown: "Tangent has period $2\\pi$ and cosine has period $\\pi$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001573-a"]
      },
      hints: [
        "Identify what C1.6 Trigonometric functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This period distinction matters when solving trig equations.",
      solutionLatex: "2\\pi,2\\pi,\\pi",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ],
      tags: [
        "C1",
        "C1.6",
        "computation",
        "C1.6-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C1.6-C: Fill the identity simplification for $\\frac{1-\\cos^2x}{\\sin x}$.",
      promptLatex: "\\frac{1-\\cos^2x}{\\sin x}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015891",
            promptMarkdown: "Replacement for $1-\\cos^2x$.",
            acceptedLatex: ["\\sin^2x"],
            hintMarkdown: "Use $\\sin^2x+\\cos^2x=1$."
          },
          {
            id: "00000012-0000-4000-8000-000000015892",
            promptMarkdown: "Simplified expression.",
            acceptedLatex: ["\\sin x"],
            hintMarkdown: "Cancel one factor of $\\sin x$ when $\\sin x\\neq0$."
          }
        ]
      },
      hints: [
        "Identify what C1.6 Trigonometric functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The identity reduces the expression before cancellation.",
      solutionLatex: "\\sin x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ],
      tags: [
        "C1",
        "C1.6",
        "computation",
        "C1.6-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.6-C: Type $\\tan x$ in terms of sine and cosine.",
      promptLatex: "\\tan x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{\\sin x}{\\cos x}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.6 Trigonometric functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The quotient identity is $\\tan x=\\sin x/\\cos x$.",
      solutionLatex: "\\frac{\\sin x}{\\cos x}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ],
      tags: [
        "C1",
        "C1.6",
        "computation",
        "C1.6-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C1.7-T: Type whether $\\sqrt{x^2+1}+\\sin x$ is elementary or non-elementary.",
      promptLatex: "\\sqrt{x^2+1}+\\sin x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{elementary}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.7 Elementary functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "It is built from polynomials, roots, trig functions, and addition.",
      solutionLatex: "\\text{elementary}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ],
      tags: [
        "C1",
        "C1.7",
        "definition",
        "C1.7-T",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.7-T: Type $x^{1/2}$ using root notation.",
      promptLatex: "x^{1/2}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sqrt{x}", "x^{1/2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.7 Elementary functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The square-root function is an elementary function.",
      solutionLatex: "\\sqrt{x}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ],
      tags: [
        "C1",
        "C1.7",
        "definition",
        "C1.7-T",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using explicit calculator operators: use * for multiplication and sqrt() for roots, e.g., sqrt(25 - x^2)"
    },
    {
      id: "00000007-0000-4000-8000-000000001583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.7-T: Choose the correct elementary-function description.",
      promptLatex: "\\text{elementary functions}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001583-a",
          label: "A",
          bodyMarkdown:
            "Elementary functions are built by finite combinations and compositions of the standard function library."
        },
        {
          id: "00000007-0000-4000-8000-000000001583-b",
          label: "B",
          bodyMarkdown: "Only polynomial functions are elementary."
        },
        {
          id: "00000007-0000-4000-8000-000000001583-c",
          label: "C",
          bodyMarkdown: "A quotient of polynomials is not elementary."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001583-a"]
      },
      hints: [
        "Identify what C1.7 Elementary functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Rational, trig, exponential, logarithmic, root, and inverse trig functions are in the standard library.",
      solutionLatex: "\\text{finite combinations and compositions}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ],
      tags: [
        "C1",
        "C1.7",
        "definition",
        "C1.7-T",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001584",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C1.7-T: Enter 1 if $f(x)=|x^2-1|$ is elementary and 0 if it is not.",
      promptLatex: "f(x)=|x^2-1|",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Identify what C1.7 Elementary functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Absolute value composed with a polynomial is elementary.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ],
      tags: [
        "C1",
        "C1.7",
        "definition",
        "C1.7-T",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001585",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.7-T: Type $\\exp x$ in standard exponential notation.",
      promptLatex: "\\exp x",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.7 Elementary functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The exponential function is studied in detail later but belongs to the elementary family.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ],
      tags: [
        "C1",
        "C1.7",
        "definition",
        "C1.7-T",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.8-D: Solve $x^2+y^2=1$ for $y$.",
      promptLatex: "x^2+y^2=1",
      validation: {
        kind: "latex",
        acceptedLatex: ["y=\\pm\\sqrt{1-x^2}", "\\pm\\sqrt{1-x^2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.8 Implicitly defined functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Move $x^2$ to the right and take both square-root branches.",
      solutionLatex: "y=\\pm\\sqrt{1-x^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ],
      tags: [
        "C1",
        "C1.8",
        "definition",
        "C1.8-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using explicit calculator operators: use * for multiplication and sqrt() for roots, e.g., sqrt(25 - x^2)"
    },
    {
      id: "00000007-0000-4000-8000-000000001592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C1.8-D: Enter 1 if the full circle defines one function $y=f(x)$ on $[-1,1]$, and 0 if it does not.",
      promptLatex: "x^2+y^2=1",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Identify what C1.8 Implicitly defined functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "For many $x$ values there are two possible $y$ values.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ],
      tags: [
        "C1",
        "C1.8",
        "definition",
        "C1.8-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.8-D: Choose the correct implicit-function statement.",
      promptLatex: "F(x,y)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001593-a",
          label: "A",
          bodyMarkdown:
            "An implicit relation may define local branches even when it is not one global function."
        },
        {
          id: "00000007-0000-4000-8000-000000001593-b",
          label: "B",
          bodyMarkdown: "Every equation $F(x,y)=0$ defines a single function $y=f(x)$."
        },
        {
          id: "00000007-0000-4000-8000-000000001593-c",
          label: "C",
          bodyMarkdown: "Implicit relations cannot be graphed."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001593-a"]
      },
      hints: [
        "Identify what C1.8 Implicitly defined functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The circle is the standard example: upper and lower branches are separate functions.",
      solutionLatex: "\\text{local branches may exist}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ],
      tags: [
        "C1",
        "C1.8",
        "definition",
        "C1.8-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001594",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.8-D: Type the upper branch of the unit circle.",
      promptLatex: "x^2+y^2=1,\\quad y\\geq0",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sqrt{1-x^2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.8 Implicitly defined functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The upper branch uses the positive square root.",
      solutionLatex: "\\sqrt{1-x^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ],
      tags: [
        "C1",
        "C1.8",
        "definition",
        "C1.8-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using explicit calculator operators: use * for multiplication and sqrt() for roots, e.g., sqrt(25 - x^2)"
    },
    {
      id: "00000007-0000-4000-8000-000000001595",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.8-D: Type the domain of the upper unit-circle branch.",
      promptLatex: "y=\\sqrt{1-x^2}",
      validation: {
        kind: "latex",
        acceptedLatex: ["[-1,1]"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.8 Implicitly defined functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Require $1-x^2\\geq0$.",
      solutionLatex: "[-1,1]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ],
      tags: [
        "C1",
        "C1.8",
        "definition",
        "C1.8-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.8-C: Solve $x^2+y^2=1$ for $y$.",
      promptLatex: "x^2+y^2=1",
      validation: {
        kind: "latex",
        acceptedLatex: ["y=\\pm\\sqrt{1-x^2}", "\\pm\\sqrt{1-x^2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.8 Implicitly defined functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Move $x^2$ to the right and take both square-root branches.",
      solutionLatex: "y=\\pm\\sqrt{1-x^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ],
      tags: [
        "C1",
        "C1.8",
        "computation",
        "C1.8-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using explicit calculator operators: use * for multiplication and sqrt() for roots, e.g., sqrt(25 - x^2)"
    },
    {
      id: "00000007-0000-4000-8000-000000001602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C1.8-C: Enter 1 if the full circle defines one function $y=f(x)$ on $[-1,1]$, and 0 if it does not.",
      promptLatex: "x^2+y^2=1",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Identify what C1.8 Implicitly defined functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "For many $x$ values there are two possible $y$ values.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ],
      tags: [
        "C1",
        "C1.8",
        "computation",
        "C1.8-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.8-C: Choose the correct implicit-function statement.",
      promptLatex: "F(x,y)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001603-a",
          label: "A",
          bodyMarkdown:
            "An implicit relation may define local branches even when it is not one global function."
        },
        {
          id: "00000007-0000-4000-8000-000000001603-b",
          label: "B",
          bodyMarkdown: "Every equation $F(x,y)=0$ defines a single function $y=f(x)$."
        },
        {
          id: "00000007-0000-4000-8000-000000001603-c",
          label: "C",
          bodyMarkdown: "Implicit relations cannot be graphed."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001603-a"]
      },
      hints: [
        "Identify what C1.8 Implicitly defined functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The circle is the standard example: upper and lower branches are separate functions.",
      solutionLatex: "\\text{local branches may exist}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ],
      tags: [
        "C1",
        "C1.8",
        "computation",
        "C1.8-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001604",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.8-C: Type the upper branch of the unit circle.",
      promptLatex: "x^2+y^2=1,\\quad y\\geq0",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sqrt{1-x^2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.8 Implicitly defined functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The upper branch uses the positive square root.",
      solutionLatex: "\\sqrt{1-x^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ],
      tags: [
        "C1",
        "C1.8",
        "computation",
        "C1.8-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using explicit calculator operators: use * for multiplication and sqrt() for roots, e.g., sqrt(25 - x^2)"
    },
    {
      id: "00000007-0000-4000-8000-000000001605",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.8-C: Type the domain of the upper unit-circle branch.",
      promptLatex: "y=\\sqrt{1-x^2}",
      validation: {
        kind: "latex",
        acceptedLatex: ["[-1,1]"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.8 Implicitly defined functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Require $1-x^2\\geq0$.",
      solutionLatex: "[-1,1]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ],
      tags: [
        "C1",
        "C1.8",
        "computation",
        "C1.8-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.9-D: Type the equality required for continuity at $a$.",
      promptLatex: "\\text{continuity at }a",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim_{x\\to a}f(x)=f(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.9 Continuous functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The value and the limiting value must both exist and agree.",
      solutionLatex: "\\lim_{x\\to a}f(x)=f(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ],
      tags: [
        "C1",
        "C1.9",
        "definition",
        "C1.9-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C1.9-D: Enter 1 if $f(x)=\\frac{x^2-1}{x-1}$ is continuous at $x=1$, and 0 if it is not.",
      promptLatex: "f(x)=\\frac{x^2-1}{x-1},\\quad x=1",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Identify what C1.9 Continuous functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The formula is undefined at $x=1$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ],
      tags: [
        "C1",
        "C1.9",
        "definition",
        "C1.9-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.9-D: Choose the correct piecewise-continuity check.",
      promptLatex: "x=a",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001613-a",
          label: "A",
          bodyMarkdown:
            "A piecewise function is continuous at a join when the left limit, right limit, and function value agree."
        },
        {
          id: "00000007-0000-4000-8000-000000001613-b",
          label: "B",
          bodyMarkdown:
            "A piecewise function is continuous at every join automatically."
        },
        {
          id: "00000007-0000-4000-8000-000000001613-c",
          label: "C",
          bodyMarkdown: "Continuity requires only that the function value exists."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001613-a"]
      },
      hints: [
        "Identify what C1.9 Continuous functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Both one-sided behaviours and the actual value matter.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=f(a)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ],
      tags: [
        "C1",
        "C1.9",
        "definition",
        "C1.9-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001614",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C1.9-D: Fill the continuity condition at $x=1$ for the displayed piecewise function.",
      promptLatex: "f(x)=x^2\\ (x<1),\\quad f(x)=kx\\ (x\\geq1)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000016291",
            promptMarkdown: "Left-hand limit.",
            acceptedLatex: ["1"],
            hintMarkdown: "Evaluate the left rule $x^2$ at $1$."
          },
          {
            id: "00000012-0000-4000-8000-000000016292",
            promptMarkdown: "Condition on $k$.",
            acceptedLatex: ["k=1", "1"],
            hintMarkdown: "Set the right-hand value $k$ equal to the left limit."
          }
        ]
      },
      hints: [
        "Identify what C1.9 Continuous functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The two pieces meet continuously only when $k=1$.",
      solutionLatex: "k=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ],
      tags: [
        "C1",
        "C1.9",
        "definition",
        "C1.9-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001615",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C1.9-D: Type the set where $f(x)=\\frac{x^2-1}{x-1}$ is continuous.",
      promptLatex: "f(x)=\\frac{x^2-1}{x-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbb{R}\\setminus\\{1\\}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.9 Continuous functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "A rational function is continuous where its denominator is non-zero.",
      solutionLatex: "\\mathbb{R}\\setminus\\{1\\}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ],
      tags: [
        "C1",
        "C1.9",
        "definition",
        "C1.9-D",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C1.9-C: Type the equality required for continuity at $a$.",
      promptLatex: "\\text{continuity at }a",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim_{x\\to a}f(x)=f(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.9 Continuous functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The value and the limiting value must both exist and agree.",
      solutionLatex: "\\lim_{x\\to a}f(x)=f(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ],
      tags: [
        "C1",
        "C1.9",
        "computation",
        "C1.9-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C1.9-C: Enter 1 if $f(x)=\\frac{x^2-1}{x-1}$ is continuous at $x=1$, and 0 if it is not.",
      promptLatex: "f(x)=\\frac{x^2-1}{x-1},\\quad x=1",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Identify what C1.9 Continuous functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The formula is undefined at $x=1$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ],
      tags: [
        "C1",
        "C1.9",
        "computation",
        "C1.9-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.9-C: Choose the correct piecewise-continuity check.",
      promptLatex: "x=a",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001623-a",
          label: "A",
          bodyMarkdown:
            "A piecewise function is continuous at a join when the left limit, right limit, and function value agree."
        },
        {
          id: "00000007-0000-4000-8000-000000001623-b",
          label: "B",
          bodyMarkdown:
            "A piecewise function is continuous at every join automatically."
        },
        {
          id: "00000007-0000-4000-8000-000000001623-c",
          label: "C",
          bodyMarkdown: "Continuity requires only that the function value exists."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001623-a"]
      },
      hints: [
        "Identify what C1.9 Continuous functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Both one-sided behaviours and the actual value matter.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=f(a)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ],
      tags: [
        "C1",
        "C1.9",
        "computation",
        "C1.9-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001624",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C1.9-C: Fill the continuity condition at $x=1$ for the displayed piecewise function.",
      promptLatex: "f(x)=x^2\\ (x<1),\\quad f(x)=kx\\ (x\\geq1)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000016391",
            promptMarkdown: "Left-hand limit.",
            acceptedLatex: ["1"],
            hintMarkdown: "Evaluate the left rule $x^2$ at $1$."
          },
          {
            id: "00000012-0000-4000-8000-000000016392",
            promptMarkdown: "Condition on $k$.",
            acceptedLatex: ["k=1", "1"],
            hintMarkdown: "Set the right-hand value $k$ equal to the left limit."
          }
        ]
      },
      hints: [
        "Identify what C1.9 Continuous functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The two pieces meet continuously only when $k=1$.",
      solutionLatex: "k=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ],
      tags: [
        "C1",
        "C1.9",
        "computation",
        "C1.9-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001625",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C1.9-C: Type the set where $f(x)=\\frac{x^2-1}{x-1}$ is continuous.",
      promptLatex: "f(x)=\\frac{x^2-1}{x-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbb{R}\\setminus\\{1\\}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.9 Continuous functions is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "A rational function is continuous where its denominator is non-zero.",
      solutionLatex: "\\mathbb{R}\\setminus\\{1\\}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ],
      tags: [
        "C1",
        "C1.9",
        "computation",
        "C1.9-C",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C1.10-A: Type a Maple-style command to plot $y=x^2-1$ on $-3\\leq x\\leq3$.",
      promptLatex: "y=x^2-1",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\texttt{plot}(x^2-1,x=-3..3)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.10 Maple notes is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "A plot command should include the expression and an $x$ range.",
      solutionLatex: "\\texttt{plot}(x^2-1,x=-3..3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ],
      tags: [
        "C1",
        "C1.10",
        "application",
        "C1.10-A",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C1.10-A: Type a Maple-style command to solve $x^2-1=0$ for $x$.",
      promptLatex: "x^2-1=0",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\texttt{solve}(x^2-1=0,x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.10 Maple notes is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use `solve` for algebraic equations.",
      solutionLatex: "\\texttt{solve}(x^2-1=0,x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ],
      tags: [
        "C1",
        "C1.10",
        "application",
        "C1.10-A",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C1.10-A: Choose the correct Maple habit for C1.",
      promptLatex: "\\texttt{solve},\\ \\texttt{plot}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001633-a",
          label: "A",
          bodyMarkdown:
            "Maple output should be checked against domains, restrictions, and graph behaviour."
        },
        {
          id: "00000007-0000-4000-8000-000000001633-b",
          label: "B",
          bodyMarkdown: "Maple output replaces the need to state domain restrictions."
        },
        {
          id: "00000007-0000-4000-8000-000000001633-c",
          label: "C",
          bodyMarkdown: "Plotting is only useful after derivatives are introduced."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001633-a"]
      },
      hints: [
        "Identify what C1.10 Maple notes is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "C1 Maple work supports, but does not replace, domain and inequality reasoning.",
      solutionLatex: "\\text{check restrictions}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ],
      tags: [
        "C1",
        "C1.10",
        "application",
        "C1.10-A",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C1.P-Q: Type the C1 practice checklist.",
      promptLatex: "C1\\text{ checklist}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\text{domain}\\to\\text{algebra}\\to\\text{graph}\\to\\text{continuity}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify what C1.P Problems for Chapter 1 is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is the order that prevents hidden domain mistakes.",
      solutionLatex:
        "\\text{domain}\\to\\text{algebra}\\to\\text{graph}\\to\\text{continuity}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ],
      tags: [
        "C1",
        "C1.P",
        "computation",
        "C1.P-Q",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C1.P-Q: Enter 1 if the restriction $x\\neq1$ must be kept after cancellation, and 0 otherwise.",
      promptLatex: "\\frac{x^2-1}{x-1}=x+1\\quad(x\\neq1)",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Identify what C1.P Problems for Chapter 1 is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Cancelling factors does not restore excluded inputs.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ],
      tags: [
        "C1",
        "C1.P",
        "computation",
        "C1.P-Q",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C1.P-Q: Choose the safest C1 exam habit.",
      promptLatex: "\\operatorname{Dom}(f)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001643-a",
          label: "A",
          bodyMarkdown:
            "Before using a formula in calculus, check the domain and any excluded points."
        },
        {
          id: "00000007-0000-4000-8000-000000001643-b",
          label: "B",
          bodyMarkdown:
            "After simplifying an expression, old domain restrictions can always be discarded."
        },
        {
          id: "00000007-0000-4000-8000-000000001643-c",
          label: "C",
          bodyMarkdown:
            "Continuity can be checked without knowing where a function is defined."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001643-a"]
      },
      hints: [
        "Identify what C1.P Problems for Chapter 1 is testing: set/interval notation, an inequality, or a function's domain and range.",
        "Translate the statement precisely - inequality signs map to bracket types, and domain restrictions come from roots, denominators, and logs.",
        "Solve and write the result in the requested form (interval, set-builder, or formula). Type the answer in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Domain awareness carries into limits, derivatives, and integrals.",
      solutionLatex: "\\text{check the domain first}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ],
      tags: [
        "C1",
        "C1.P",
        "computation",
        "C1.P-Q",
        "exam-style",
        "authored-c1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000006",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000006",
      title: "C1 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000001441",
        "00000007-0000-4000-8000-000000001442",
        "00000007-0000-4000-8000-000000001443",
        "00000007-0000-4000-8000-000000001444",
        "00000007-0000-4000-8000-000000001445",
        "00000007-0000-4000-8000-000000001451"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1",
          note: "C1"
        }
      ],
      tags: ["C1", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000049",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000006",
      widgetKey: "function-inequality-refresher",
      title: "C1: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1",
          note: "C1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000050",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000006",
      widgetKey: "c1-intervals",
      title: "C1: c1 intervals",
      promptMarkdown:
        "Use the c1 intervals to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1",
          note: "C1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000006",
      widgetKey: "c1-inequalities",
      title: "C1: c1 inequalities",
      promptMarkdown:
        "Use the c1 inequalities to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1",
          note: "C1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000006",
      widgetKey: "c1-absolute-value",
      title: "C1: c1 absolute value",
      promptMarkdown:
        "Use the c1 absolute value to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1",
          note: "C1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000006",
      widgetKey: "c1-function-test",
      title: "C1: c1 function test",
      promptMarkdown:
        "Use the c1 function test to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1",
          note: "C1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000006",
      widgetKey: "c1-rational",
      title: "C1: c1 rational",
      promptMarkdown:
        "Use the c1 rational to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1",
          note: "C1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000006",
      widgetKey: "c1-trig",
      title: "C1: c1 trig",
      promptMarkdown:
        "Use the c1 trig to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1",
          note: "C1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000056",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000006",
      widgetKey: "c1-transform",
      title: "C1: c1 transform",
      promptMarkdown:
        "Use the c1 transform to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1",
          note: "C1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000057",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000006",
      widgetKey: "c1-implicit",
      title: "C1: c1 implicit",
      promptMarkdown:
        "Use the c1 implicit to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1",
          note: "C1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000058",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000006",
      widgetKey: "c1-continuity",
      title: "C1: c1 continuity",
      promptMarkdown:
        "Use the c1 continuity to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1",
          note: "C1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000059",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000006",
      widgetKey: "maple-sandbox",
      title: "C1: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1",
          note: "C1"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000001441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001441",
      title: "C1.1-D C1 answer help",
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
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001442",
      title: "C1.1-D C1 answer help",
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
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001443",
      title: "C1.1-D C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001444",
      title: "C1.1-D C1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001445",
      title: "C1.1-D C1 answer help",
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
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001451",
      title: "C1.1-C C1 answer help",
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
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001452",
      title: "C1.1-C C1 answer help",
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
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001453",
      title: "C1.1-C C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001454",
      title: "C1.1-C C1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001455",
      title: "C1.1-C C1 answer help",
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
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001461",
      title: "C1.2-T C1 answer help",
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
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001462",
      title: "C1.2-T C1 answer help",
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
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001463",
      title: "C1.2-T C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001464",
      title: "C1.2-T C1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001465",
      title: "C1.2-T C1 answer help",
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
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001471",
      title: "C1.2-C C1 answer help",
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
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001472",
      title: "C1.2-C C1 answer help",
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
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001473",
      title: "C1.2-C C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001474",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001474",
      title: "C1.2-C C1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001475",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001475",
      title: "C1.2-C C1 answer help",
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
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001481",
      title: "C1.3-D C1 answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001482",
      title: "C1.3-D C1 answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001483",
      title: "C1.3-D C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001484",
      title: "C1.3-D C1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001485",
      title: "C1.3-D C1 answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001491",
      title: "C1.3-H C1 answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001492",
      title: "C1.3-H C1 answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001493",
      title: "C1.3-H C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001494",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001494",
      title: "C1.3-H C1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001495",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001495",
      title: "C1.3-H C1 answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001501",
      title: "C1.3-C C1 answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001502",
      title: "C1.3-C C1 answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001503",
      title: "C1.3-C C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001504",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001504",
      title: "C1.3-C C1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001505",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001505",
      title: "C1.3-C C1 answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001511",
      title: "C1.4-D C1 answer help",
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
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001512",
      title: "C1.4-D C1 answer help",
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
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001513",
      title: "C1.4-D C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001514",
      title: "C1.4-D C1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001515",
      title: "C1.4-D C1 answer help",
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
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001521",
      title: "C1.4-C C1 answer help",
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
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001522",
      title: "C1.4-C C1 answer help",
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
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001523",
      title: "C1.4-C C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001524",
      title: "C1.4-C C1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001525",
      title: "C1.4-C C1 answer help",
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
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001531",
      title: "C1.5-D C1 answer help",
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
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001532",
      title: "C1.5-D C1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001533",
      title: "C1.5-D C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001534",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001534",
      title: "C1.5-D C1 answer help",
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
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001535",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001535",
      title: "C1.5-D C1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001541",
      title: "C1.5-C C1 answer help",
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
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001542",
      title: "C1.5-C C1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001543",
      title: "C1.5-C C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001544",
      title: "C1.5-C C1 answer help",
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
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001545",
      title: "C1.5-C C1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001551",
      title: "C1.6-T C1 answer help",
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
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001552",
      title: "C1.6-T C1 answer help",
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
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001553",
      title: "C1.6-T C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001554",
      title: "C1.6-T C1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001555",
      title: "C1.6-T C1 answer help",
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
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001561",
      title: "C1.6-H C1 answer help",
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
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001562",
      title: "C1.6-H C1 answer help",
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
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001563",
      title: "C1.6-H C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001564",
      title: "C1.6-H C1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001565",
      title: "C1.6-H C1 answer help",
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
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001571",
      title: "C1.6-C C1 answer help",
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
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001572",
      title: "C1.6-C C1 answer help",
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
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001573",
      title: "C1.6-C C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001574",
      title: "C1.6-C C1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001575",
      title: "C1.6-C C1 answer help",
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
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001581",
      title: "C1.7-T C1 answer help",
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
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001582",
      title: "C1.7-T C1 answer help",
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
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001583",
      title: "C1.7-T C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001584",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001584",
      title: "C1.7-T C1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001585",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001585",
      title: "C1.7-T C1 answer help",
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
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001591",
      title: "C1.8-D C1 answer help",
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
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001592",
      title: "C1.8-D C1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001593",
      title: "C1.8-D C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001594",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001594",
      title: "C1.8-D C1 answer help",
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
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001595",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001595",
      title: "C1.8-D C1 answer help",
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
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001601",
      title: "C1.8-C C1 answer help",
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
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001602",
      title: "C1.8-C C1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001603",
      title: "C1.8-C C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001604",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001604",
      title: "C1.8-C C1 answer help",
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
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001605",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001605",
      title: "C1.8-C C1 answer help",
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
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001611",
      title: "C1.9-D C1 answer help",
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
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001612",
      title: "C1.9-D C1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001613",
      title: "C1.9-D C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001614",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001614",
      title: "C1.9-D C1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001615",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001615",
      title: "C1.9-D C1 answer help",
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
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001621",
      title: "C1.9-C C1 answer help",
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
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001622",
      title: "C1.9-C C1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001623",
      title: "C1.9-C C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001624",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001624",
      title: "C1.9-C C1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001625",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001625",
      title: "C1.9-C C1 answer help",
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
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001631",
      title: "C1.10-A C1 answer help",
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
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001632",
      title: "C1.10-A C1 answer help",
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
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001633",
      title: "C1.10-A C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001641",
      title: "C1.P-Q C1 answer help",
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
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001642",
      title: "C1.P-Q C1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001643",
      title: "C1.P-Q C1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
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
    id: "00000008-0000-4000-8000-000000000006",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c1-boss",
    title: "C1 Boss Fight: Sets, Inequalities and Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000006",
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
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000007"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C1",
        note: "C1"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C1.1-D#145",
      code: "C1.1-D",
      chapterCode: "C1",
      sectionCode: "C1.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001441",
        "00000007-0000-4000-8000-000000001442",
        "00000007-0000-4000-8000-000000001443",
        "00000007-0000-4000-8000-000000001444",
        "00000007-0000-4000-8000-000000001445"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c1-intervals",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001441",
        "00000007-0000-4000-8000-000000001442",
        "00000007-0000-4000-8000-000000001443",
        "00000007-0000-4000-8000-000000001444",
        "00000007-0000-4000-8000-000000001445"
      ]
    },
    {
      leafKey: "C1.1-C#146",
      code: "C1.1-C",
      chapterCode: "C1",
      sectionCode: "C1.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001451",
        "00000007-0000-4000-8000-000000001452",
        "00000007-0000-4000-8000-000000001453",
        "00000007-0000-4000-8000-000000001454",
        "00000007-0000-4000-8000-000000001455"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c1-intervals",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001451",
        "00000007-0000-4000-8000-000000001452",
        "00000007-0000-4000-8000-000000001453",
        "00000007-0000-4000-8000-000000001454",
        "00000007-0000-4000-8000-000000001455"
      ]
    },
    {
      leafKey: "C1.2-T#147",
      code: "C1.2-T",
      chapterCode: "C1",
      sectionCode: "C1.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001461",
        "00000007-0000-4000-8000-000000001462",
        "00000007-0000-4000-8000-000000001463",
        "00000007-0000-4000-8000-000000001464",
        "00000007-0000-4000-8000-000000001465"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c1-inequalities",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001461",
        "00000007-0000-4000-8000-000000001462",
        "00000007-0000-4000-8000-000000001463",
        "00000007-0000-4000-8000-000000001465"
      ]
    },
    {
      leafKey: "C1.2-C#148",
      code: "C1.2-C",
      chapterCode: "C1",
      sectionCode: "C1.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001471",
        "00000007-0000-4000-8000-000000001472",
        "00000007-0000-4000-8000-000000001473",
        "00000007-0000-4000-8000-000000001474",
        "00000007-0000-4000-8000-000000001475"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c1-inequalities",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001471",
        "00000007-0000-4000-8000-000000001472",
        "00000007-0000-4000-8000-000000001473",
        "00000007-0000-4000-8000-000000001475"
      ]
    },
    {
      leafKey: "C1.3-D#149",
      code: "C1.3-D",
      chapterCode: "C1",
      sectionCode: "C1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001481",
        "00000007-0000-4000-8000-000000001482",
        "00000007-0000-4000-8000-000000001483",
        "00000007-0000-4000-8000-000000001484",
        "00000007-0000-4000-8000-000000001485"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c1-absolute-value",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001481",
        "00000007-0000-4000-8000-000000001482",
        "00000007-0000-4000-8000-000000001483",
        "00000007-0000-4000-8000-000000001485"
      ]
    },
    {
      leafKey: "C1.3-H#150",
      code: "C1.3-H",
      chapterCode: "C1",
      sectionCode: "C1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001491",
        "00000007-0000-4000-8000-000000001492",
        "00000007-0000-4000-8000-000000001493",
        "00000007-0000-4000-8000-000000001494",
        "00000007-0000-4000-8000-000000001495"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c1-absolute-value",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001491",
        "00000007-0000-4000-8000-000000001492",
        "00000007-0000-4000-8000-000000001493",
        "00000007-0000-4000-8000-000000001495"
      ]
    },
    {
      leafKey: "C1.3-C#151",
      code: "C1.3-C",
      chapterCode: "C1",
      sectionCode: "C1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001501",
        "00000007-0000-4000-8000-000000001502",
        "00000007-0000-4000-8000-000000001503",
        "00000007-0000-4000-8000-000000001504",
        "00000007-0000-4000-8000-000000001505"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c1-absolute-value",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001501",
        "00000007-0000-4000-8000-000000001502",
        "00000007-0000-4000-8000-000000001503",
        "00000007-0000-4000-8000-000000001505"
      ]
    },
    {
      leafKey: "C1.4-D#152",
      code: "C1.4-D",
      chapterCode: "C1",
      sectionCode: "C1.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001511",
        "00000007-0000-4000-8000-000000001512",
        "00000007-0000-4000-8000-000000001513",
        "00000007-0000-4000-8000-000000001514",
        "00000007-0000-4000-8000-000000001515"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c1-function-test",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001511",
        "00000007-0000-4000-8000-000000001512",
        "00000007-0000-4000-8000-000000001513",
        "00000007-0000-4000-8000-000000001514",
        "00000007-0000-4000-8000-000000001515"
      ]
    },
    {
      leafKey: "C1.4-C#153",
      code: "C1.4-C",
      chapterCode: "C1",
      sectionCode: "C1.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001521",
        "00000007-0000-4000-8000-000000001522",
        "00000007-0000-4000-8000-000000001523",
        "00000007-0000-4000-8000-000000001524",
        "00000007-0000-4000-8000-000000001525"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c1-function-test",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001521",
        "00000007-0000-4000-8000-000000001522",
        "00000007-0000-4000-8000-000000001523",
        "00000007-0000-4000-8000-000000001524",
        "00000007-0000-4000-8000-000000001525"
      ]
    },
    {
      leafKey: "C1.5-D#154",
      code: "C1.5-D",
      chapterCode: "C1",
      sectionCode: "C1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001531",
        "00000007-0000-4000-8000-000000001532",
        "00000007-0000-4000-8000-000000001533",
        "00000007-0000-4000-8000-000000001534",
        "00000007-0000-4000-8000-000000001535"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "c1-rational",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001531",
        "00000007-0000-4000-8000-000000001532",
        "00000007-0000-4000-8000-000000001533",
        "00000007-0000-4000-8000-000000001534",
        "00000007-0000-4000-8000-000000001535"
      ]
    },
    {
      leafKey: "C1.5-C#155",
      code: "C1.5-C",
      chapterCode: "C1",
      sectionCode: "C1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001541",
        "00000007-0000-4000-8000-000000001542",
        "00000007-0000-4000-8000-000000001543",
        "00000007-0000-4000-8000-000000001544",
        "00000007-0000-4000-8000-000000001545"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "c1-rational",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001541",
        "00000007-0000-4000-8000-000000001542",
        "00000007-0000-4000-8000-000000001543",
        "00000007-0000-4000-8000-000000001544",
        "00000007-0000-4000-8000-000000001545"
      ]
    },
    {
      leafKey: "C1.6-T#156",
      code: "C1.6-T",
      chapterCode: "C1",
      sectionCode: "C1.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001551",
        "00000007-0000-4000-8000-000000001552",
        "00000007-0000-4000-8000-000000001553",
        "00000007-0000-4000-8000-000000001554",
        "00000007-0000-4000-8000-000000001555"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c1-trig",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001551",
        "00000007-0000-4000-8000-000000001552",
        "00000007-0000-4000-8000-000000001553",
        "00000007-0000-4000-8000-000000001555"
      ]
    },
    {
      leafKey: "C1.6-H#157",
      code: "C1.6-H",
      chapterCode: "C1",
      sectionCode: "C1.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001561",
        "00000007-0000-4000-8000-000000001562",
        "00000007-0000-4000-8000-000000001563",
        "00000007-0000-4000-8000-000000001564",
        "00000007-0000-4000-8000-000000001565"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c1-trig",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001561",
        "00000007-0000-4000-8000-000000001562",
        "00000007-0000-4000-8000-000000001563",
        "00000007-0000-4000-8000-000000001565"
      ]
    },
    {
      leafKey: "C1.6-C#158",
      code: "C1.6-C",
      chapterCode: "C1",
      sectionCode: "C1.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001571",
        "00000007-0000-4000-8000-000000001572",
        "00000007-0000-4000-8000-000000001573",
        "00000007-0000-4000-8000-000000001574",
        "00000007-0000-4000-8000-000000001575"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c1-trig",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001571",
        "00000007-0000-4000-8000-000000001572",
        "00000007-0000-4000-8000-000000001573",
        "00000007-0000-4000-8000-000000001575"
      ]
    },
    {
      leafKey: "C1.7-T#159",
      code: "C1.7-T",
      chapterCode: "C1",
      sectionCode: "C1.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001581",
        "00000007-0000-4000-8000-000000001582",
        "00000007-0000-4000-8000-000000001583",
        "00000007-0000-4000-8000-000000001584",
        "00000007-0000-4000-8000-000000001585"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c1-transform",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001581",
        "00000007-0000-4000-8000-000000001582",
        "00000007-0000-4000-8000-000000001583",
        "00000007-0000-4000-8000-000000001584",
        "00000007-0000-4000-8000-000000001585"
      ]
    },
    {
      leafKey: "C1.8-D#160",
      code: "C1.8-D",
      chapterCode: "C1",
      sectionCode: "C1.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001591",
        "00000007-0000-4000-8000-000000001592",
        "00000007-0000-4000-8000-000000001593",
        "00000007-0000-4000-8000-000000001594",
        "00000007-0000-4000-8000-000000001595"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c1-implicit",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001591",
        "00000007-0000-4000-8000-000000001592",
        "00000007-0000-4000-8000-000000001593",
        "00000007-0000-4000-8000-000000001594",
        "00000007-0000-4000-8000-000000001595"
      ]
    },
    {
      leafKey: "C1.8-C#161",
      code: "C1.8-C",
      chapterCode: "C1",
      sectionCode: "C1.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001601",
        "00000007-0000-4000-8000-000000001602",
        "00000007-0000-4000-8000-000000001603",
        "00000007-0000-4000-8000-000000001604",
        "00000007-0000-4000-8000-000000001605"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c1-implicit",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001601",
        "00000007-0000-4000-8000-000000001602",
        "00000007-0000-4000-8000-000000001603",
        "00000007-0000-4000-8000-000000001604",
        "00000007-0000-4000-8000-000000001605"
      ]
    },
    {
      leafKey: "C1.9-D#162",
      code: "C1.9-D",
      chapterCode: "C1",
      sectionCode: "C1.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001611",
        "00000007-0000-4000-8000-000000001612",
        "00000007-0000-4000-8000-000000001613",
        "00000007-0000-4000-8000-000000001614",
        "00000007-0000-4000-8000-000000001615"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c1-continuity",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001611",
        "00000007-0000-4000-8000-000000001612",
        "00000007-0000-4000-8000-000000001613",
        "00000007-0000-4000-8000-000000001615"
      ]
    },
    {
      leafKey: "C1.9-C#163",
      code: "C1.9-C",
      chapterCode: "C1",
      sectionCode: "C1.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001621",
        "00000007-0000-4000-8000-000000001622",
        "00000007-0000-4000-8000-000000001623",
        "00000007-0000-4000-8000-000000001624",
        "00000007-0000-4000-8000-000000001625"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c1-continuity",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001621",
        "00000007-0000-4000-8000-000000001622",
        "00000007-0000-4000-8000-000000001623",
        "00000007-0000-4000-8000-000000001625"
      ]
    },
    {
      leafKey: "C1.10-A#164",
      code: "C1.10-A",
      chapterCode: "C1",
      sectionCode: "C1.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001631",
        "00000007-0000-4000-8000-000000001632",
        "00000007-0000-4000-8000-000000001633"
      ],
      questionKinds: ["free-form-latex", "free-form-latex", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001631",
        "00000007-0000-4000-8000-000000001632",
        "00000007-0000-4000-8000-000000001633"
      ]
    },
    {
      leafKey: "C1.P-Q#165",
      code: "C1.P-Q",
      chapterCode: "C1",
      sectionCode: "C1.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001641",
        "00000007-0000-4000-8000-000000001642",
        "00000007-0000-4000-8000-000000001643"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001641",
        "00000007-0000-4000-8000-000000001642",
        "00000007-0000-4000-8000-000000001643"
      ]
    }
  ]
};
