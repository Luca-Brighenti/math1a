import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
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
  topic: {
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
  subLessons: [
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
      summary:
        "Maple syntax for hyperbolic functions and inverse hyperbolic functions.",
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
    }
  ],
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000319",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.1-D",
      title:
        "Definitions: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials",
      order: 319,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003181",
        "00000007-0000-4000-8000-000000003182",
        "00000007-0000-4000-8000-000000003183",
        "00000007-0000-4000-8000-000000003184",
        "00000007-0000-4000-8000-000000003185"
      ],
      lessonMarkdown:
        "What this means:\nForget circles and triangles. Hyperbolic functions are not fake trigonometry. They map structural tension.\n\nString a heavy physical cable between two anchor points and let it hang under its own weight. The shape it settles into is not a parabola. It is a perfect hyperbolic cosine curve, $\\cosh x$. The math is just bookkeeping on the balance between gravity pulling the cable down and tension pulling it sideways.\n\nUnderneath, $\\sinh$ and $\\cosh$ are pure exponential combinations:\n\n$$\\sinh x=\\frac{e^x-e^{-x}}2,\\qquad \\cosh x=\\frac{e^x+e^{-x}}2.$$\n\nNothing periodic, nothing oscillating. The name comes from the identity $\\cosh^2x-\\sinh^2x=1$, which traces a hyperbola exactly as $\\cos^2t+\\sin^2t=1$ traces a circle. In the Maple terminal you call the cable shape directly: `sinh(x)`, `cosh(x)`, and the ratio `tanh(x)`.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000320",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.1-H",
      title:
        "Theorem/proposition family: basic cosh/sinh properties and graph behaviour",
      order: 320,
      contentType: "theorem",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003191",
        "00000007-0000-4000-8000-000000003192",
        "00000007-0000-4000-8000-000000003193",
        "00000007-0000-4000-8000-000000003194",
        "00000007-0000-4000-8000-000000003195"
      ],
      lessonMarkdown:
        "What this means:\nDifferentiating the definitions gives\n\n$$\\frac{d}{dx}\\sinh x=\\cosh x,\\qquad \\frac{d}{dx}\\cosh x=\\sinh x.$$\n\nThe function $\\sinh$ is odd and increasing. The function $\\cosh$ is even, satisfies $\\cosh0=1$, has minimum value $1$, and decreases on $(-\\infty,0)$ then increases on $(0,\\infty)$. The key identity is $\\cosh^2x-\\sinh^2x=1$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.1-C",
      title: "Worked examples: evaluate and graph sinh/cosh",
      order: 321,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003201",
        "00000007-0000-4000-8000-000000003202",
        "00000007-0000-4000-8000-000000003203",
        "00000007-0000-4000-8000-000000003204",
        "00000007-0000-4000-8000-000000003205"
      ],
      lessonMarkdown:
        "What this means:\nThe graph of $\\sinh x$ is odd, increasing, and behaves like $e^x/2$ for large positive $x$. The graph of $\\cosh x$ is even, has vertex $(0,1)$, and also behaves like $e^x/2$ for large positive $x$. The parametric curve $x=\\cosh t$, $y=\\sinh t$ lies on $x^2-y^2=1$, the right branch of a hyperbola.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.2-D",
      title: "Definitions: tanh, coth, sech, csch",
      order: 322,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003211",
        "00000007-0000-4000-8000-000000003212",
        "00000007-0000-4000-8000-000000003213",
        "00000007-0000-4000-8000-000000003214",
        "00000007-0000-4000-8000-000000003215"
      ],
      lessonMarkdown:
        "What this means:\nOnce you have the hanging cable, the other hyperbolic functions are just useful ratios read off it. The headline one is $\\tanh x$: it is the slope of the cable at a point.\n\nThe four ratios are defined by analogy with trig:\n\n$$\\tanh x=\\frac{\\sinh x}{\\cosh x},\\qquad \\coth x=\\frac{\\cosh x}{\\sinh x},$$\n\n$$\\operatorname{sech}x=\\frac1{\\cosh x},\\qquad \\operatorname{csch}x=\\frac1{\\sinh x}.$$\n\nWatch the denominators. Since $\\sinh 0=0$, both $\\coth x$ and $\\operatorname{csch}x$ blow up and are undefined at $x=0$, the bottom of the sag. The $\\tanh$ slope is the well-behaved one: it stays trapped between $-1$ and $1$ because a hanging cable never goes vertical. In the Maple terminal it is `tanh(x)`.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.2-C",
      title: "Worked examples: manipulate and evaluate hyperbolic functions",
      order: 323,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003221",
        "00000007-0000-4000-8000-000000003222",
        "00000007-0000-4000-8000-000000003223",
        "00000007-0000-4000-8000-000000003224",
        "00000007-0000-4000-8000-000000003225"
      ],
      lessonMarkdown:
        "What this means:\nBecause $\\tanh x=\\sinh x/\\cosh x$, the quotient rule and $\\cosh^2x-\\sinh^2x=1$ give\n\n$$\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x.$$\n\nThe graph of $\\tanh x$ is odd, increasing, has slope $1$ at the origin, and approaches horizontal asymptotes $y=1$ and $y=-1$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.3-H",
      title:
        "Theorem/formula family: hyperbolic identities and analogies/differences from trig identities",
      order: 324,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003231",
        "00000007-0000-4000-8000-000000003232",
        "00000007-0000-4000-8000-000000003233",
        "00000007-0000-4000-8000-000000003234",
        "00000007-0000-4000-8000-000000003235"
      ],
      lessonMarkdown:
        "What this means:\nHyperbolic identities are the structural constraints of the cable. They are not arbitrary trig facts to memorise. Each one is a rule that the tension geometry can never violate.\n\nThe master constraint is $\\cosh^2x-\\sinh^2x=1$. Read it as: no matter how you drag the anchors, this combination of vertical tension and horizontal tension always balances out to a fixed unit. Divide that one rule by $\\cosh^2x$ and the slope version drops out:\n\n$$\\cosh^2x-\\sinh^2x=1,$$\n\n$$1-\\tanh^2x=\\operatorname{sech}^2x,$$\n\n$$\\coth^2x-1=\\operatorname{csch}^2x.$$\n\nThe addition formulas, $\\sinh(x\\pm y)=\\sinh x\\cosh y\\pm\\cosh x\\sinh y$ and $\\cosh(x\\pm y)=\\cosh x\\cosh y\\pm\\sinh x\\sinh y$, mirror the trig ones but watch the signs: there is no sign flip on the $\\cosh$ addition. In the Maple terminal you can verify any of them with `simplify(cosh(x)^2 - sinh(x)^2)`.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.3-C",
      title: "Worked examples: prove and use hyperbolic identities",
      order: 325,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003241",
        "00000007-0000-4000-8000-000000003242",
        "00000007-0000-4000-8000-000000003243",
        "00000007-0000-4000-8000-000000003244",
        "00000007-0000-4000-8000-000000003245"
      ],
      lessonMarkdown:
        "What this means:\nHyperbolic identities can be proved directly from the exponential definitions or by adapting trig identities with the sign changes noted in the course. The common double-angle identities are\n\n$$\\sinh(2x)=2\\sinh x\\cosh x,$$\n\n$$\\cosh(2x)=\\cosh^2x+\\sinh^2x,$$\n\n$$\\tanh(2x)=\\frac{2\\tanh x}{1+\\tanh^2x}.$$\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000326",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.4-H",
      title:
        "Theorem/formula family: hyperbolic derivatives and integrals table for hyperbolic functions",
      order: 326,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003251",
        "00000007-0000-4000-8000-000000003252",
        "00000007-0000-4000-8000-000000003253",
        "00000007-0000-4000-8000-000000003254",
        "00000007-0000-4000-8000-000000003255"
      ],
      lessonMarkdown:
        "What this means:\nHyperbolic calculus is cleaner than circular trigonometry because the cable does not loop or oscillate. There is no cycle to chase, so the sign bookkeeping is simpler.\n\nDifferentiating the cable curve gives its slope at each point: how steeply the cable rises there. Here is the rule that trips people up: unlike $\\cos$, whose derivative goes negative, the derivative of $\\cosh x$ is positive $\\sinh x$. No minus sign appears. The slope is steepest near the anchors and exactly zero at the lowest point of the sag.\n\n$$\\frac{d}{dx}\\sinh x=\\cosh x,\\qquad \\frac{d}{dx}\\cosh x=\\sinh x,\\qquad \\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x.$$\n\nThe reciprocal functions do carry minus signs: $\\coth' x=-\\operatorname{csch}^2x$, $\\operatorname{sech}'x=-\\operatorname{sech}x\\tanh x$, $\\operatorname{csch}'x=-\\operatorname{csch}x\\coth x$. Integration just reverses these, accumulating the total cable load between the towers. In the Maple terminal run `diff(cosh(x), x)` and trust the positive `sinh(x)` it returns.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000327",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.4-C",
      title: "Worked examples: differentiate and integrate hyperbolic expressions",
      order: 327,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003261",
        "00000007-0000-4000-8000-000000003262",
        "00000007-0000-4000-8000-000000003263",
        "00000007-0000-4000-8000-000000003264",
        "00000007-0000-4000-8000-000000003265"
      ],
      lessonMarkdown:
        "What this means:\nHyperbolic integration usually reverses a derivative and then accounts for the chain rule. For example,\n\n$$\\int\\sinh(5x)\\,dx=\\frac15\\cosh(5x)+C.$$\n\nFor products such as $\\int x\\cosh x\\,dx$, use integration by parts. For mixed exponential-hyperbolic expressions, expand $\\sinh x$ or $\\cosh x$ into exponentials.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000328",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.5-D",
      title: "Definitions: inverse hyperbolic functions and logarithmic forms",
      order: 328,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003271",
        "00000007-0000-4000-8000-000000003272",
        "00000007-0000-4000-8000-000000003273",
        "00000007-0000-4000-8000-000000003274",
        "00000007-0000-4000-8000-000000003275"
      ],
      lessonMarkdown:
        "What this means:\nThe forward functions calculate the sag of the cable from the anchor towers. The inverse functions reverse-engineer the towers.\n\nIf all you know is the maximum tension your cable can survive and the depth of clearance you need, an inverse hyperbolic function back-solves the question: exactly how far apart must the physical anchor points be built? It runs the structural geometry backward.\n\nThe domains follow which forwards are reversible. Since $\\sinh$ is increasing across all of $\\mathbb R$, its inverse $\\sinh^{-1}$ accepts every real number. Since $\\tanh$ only ever lands in $(-1,1)$, its inverse $\\tanh^{-1}$ is defined only on $(-1,1)$. And $\\cosh$ is not one-to-one, so $\\cosh^{-1}$ uses the restricted branch $\\cosh:[0,\\infty)\\to[1,\\infty)$ and always returns the non-negative anchor coordinate.\n\nCritical Maple rule: never type `sinh^(-1)(x)`. The terminal reads that as a reciprocal power and corrupts the calculation. You must use the explicit functional commands `arcsinh(x)`, `arccosh(x)`, and `arctanh(x)`.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000329",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.5-H",
      title:
        "Theorem/proposition family: logarithmic identities for inverse hyperbolic functions and derivatives of invers...",
      order: 329,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003281",
        "00000007-0000-4000-8000-000000003282",
        "00000007-0000-4000-8000-000000003283",
        "00000007-0000-4000-8000-000000003284",
        "00000007-0000-4000-8000-000000003285"
      ],
      lessonMarkdown:
        "What this means:\nThe inverse hyperbolic functions have logarithmic forms:\n\n$$\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1}),$$\n\n$$\\cosh^{-1}x=\\ln(x+\\sqrt{x^2-1}),$$\n\n$$\\tanh^{-1}x=\\frac12\\ln\\left(\\frac{1+x}{1-x}\\right).$$\n\nTheir derivatives are $1/\\sqrt{1+x^2}$, $1/\\sqrt{x^2-1}$, and $1/(1-x^2)$ respectively, on the appropriate domains.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000330",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.5-C",
      title:
        "Worked examples: evaluate, rewrite, and differentiate inverse hyperbolic functions",
      order: 330,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003291",
        "00000007-0000-4000-8000-000000003292",
        "00000007-0000-4000-8000-000000003293",
        "00000007-0000-4000-8000-000000003294",
        "00000007-0000-4000-8000-000000003295"
      ],
      lessonMarkdown:
        "What this means:\nInverse-hyperbolic simplification uses identities plus domain signs. For $\\sinh(\\cosh^{-1}(4/3))$, set $t=\\cosh^{-1}(4/3)$. Then $t\\ge0$ and $\\cosh t=4/3$. From $\\cosh^2t-\\sinh^2t=1$, we get $\\sinh^2t=7/9$, and the positive sign gives $\\sqrt7/3$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.6-C",
      title:
        "Worked examples: recognize integrals that produce inverse hyperbolic functions",
      order: 331,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003301",
        "00000007-0000-4000-8000-000000003302",
        "00000007-0000-4000-8000-000000003303",
        "00000007-0000-4000-8000-000000003304",
        "00000007-0000-4000-8000-000000003305"
      ],
      lessonMarkdown:
        "What this means:\nWhenever an integral hides a $\\sqrt{x^2+a^2}$ or $\\sqrt{x^2-a^2}$ in its denominator, that is the structural fingerprint of a cable problem running backward. The accumulation resolves straight into an inverse hyperbolic function.\n\nThe three standard results come from reversing the inverse-hyperbolic derivative table:\n\n$$\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\sinh^{-1}\\left(\\frac xa\\right)+C,$$\n\n$$\\int\\frac{dx}{\\sqrt{x^2-a^2}}=\\cosh^{-1}\\left(\\frac xa\\right)+C,$$\n\nand, for $|x|<a$,\n\n$$\\int\\frac{dx}{a^2-x^2}=\\frac1a\\tanh^{-1}\\left(\\frac xa\\right)+C.$$\n\nIf the quadratic is messy, complete the square first to expose the $a^2$. In the Maple terminal you write the answer with the functional name, never the reciprocal-power form: `arcsinh(x/a)`, not `sinh^(-1)`.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.7-T",
      title:
        "Topic: consolidated identity, derivative, integral, and inverse formula reference",
      order: 332,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003311",
        "00000007-0000-4000-8000-000000003312",
        "00000007-0000-4000-8000-000000003313",
        "00000007-0000-4000-8000-000000003314",
        "00000007-0000-4000-8000-000000003315"
      ],
      lessonMarkdown:
        "What this means:\nYou do not memorise a wall of hyperbolic formulas. You memorise the cable, and the rest is recovered from it.\n\nThe core card is short. Hold the definitions of $\\sinh$ and $\\cosh$ in terms of $e^x$, since every other fact unpacks from there. Hold their derivatives, $\\sinh'x=\\cosh x$ and $\\cosh'x=\\sinh x$, with no minus signs. Hold the master constraint $\\cosh^2x-\\sinh^2x=1$. Then add $\\tanh x=\\sinh x/\\cosh x$ with $d(\\tanh x)/dx=\\operatorname{sech}^2x$, and the anchor-reversing derivative $d(\\sinh^{-1}x)/dx=1/\\sqrt{1+x^2}$.\n\nEverything less central, the double-angle identities and the standard integrals, can be regenerated from those few facts or read off the table. In the Maple terminal the same short list maps to `sinh`, `cosh`, `tanh`, and the `arc`-prefixed inverses.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.8-A",
      title: "Application: catenary as a hyperbolic-cosine model",
      order: 333,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003321",
        "00000007-0000-4000-8000-000000003322",
        "00000007-0000-4000-8000-000000003323"
      ],
      lessonMarkdown:
        "What this means:\nThis is the payoff of the whole chapter: the real cable problem, written out in full. A suspended chain is modelled exactly by a hyperbolic cosine, and now you see precisely why.\n\nTwo physical numbers set the shape. The horizontal tension $H$ is how hard the anchors pull sideways. The weight per unit length $w$ is how heavy the cable is. With a sensible coordinate choice the cable settles into\n\n$$y=\\frac Hw\\cosh\\left(\\frac{wx}{H}\\right).$$\n\nRead the structure. The vertical scale is $H/w$, so more tension lifts a flatter, shallower cable. The argument $wx/H$ sets how fast it curves. This same equation describes ship mooring lines and the main cables of a suspension bridge. In the Maple terminal you map and probe it with `cosh(w*x/H)`.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.8-H",
      title:
        "Theorem/lemma family: catenary equation theorem and supporting arc-length/differential-equation lemmas",
      order: 334,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 3,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003331",
        "00000007-0000-4000-8000-000000003332"
      ],
      lessonMarkdown:
        "What this means:\nThe catenary proof uses two supporting facts. The arc-length function satisfies\n\n$$\\ell'(x)=\\sqrt{1+(f'(x))^2}.$$\n\nForce balance gives $f'(x)=w\\ell(x)/H$, and differentiating this gives\n\n$$f''(x)=\\frac wH\\sqrt{1+(f'(x))^2}.$$\n\nSolving this differential equation produces the hyperbolic-cosine curve.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.9-A",
      title:
        "Application: Maple syntax for hyperbolic functions and inverse hyperbolic functions",
      order: 335,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003341",
        "00000007-0000-4000-8000-000000003342",
        "00000007-0000-4000-8000-000000003343"
      ],
      lessonMarkdown:
        "What this means:\nMaple is unforgiving with hyperbolic syntax. Two habits keep you from getting silently wrong answers.\n\nFirst, the forward functions are plain names: `sinh`, `cosh`, `tanh`, and the reciprocals `csch`, `sech`, `coth`. Second, and this is the one that breaks calculations, the inverses take the `arc` prefix: `arcsinh`, `arccosh`, `arctanh`, `arccsch`, `arcsech`, `arccoth`. Never write `sinh^(-1)`. The engine reads the $-1$ as a reciprocal power and silently corrupts the result.\n\nThe local sandbox teaches these names as course syntax, so nothing external is needed; the names match real Maple exactly.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000336",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C10.P-Q",
      title:
        "Practice categories: hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic fu...",
      order: 336,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "C10.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003351",
        "00000007-0000-4000-8000-000000003352",
        "00000007-0000-4000-8000-000000003353"
      ],
      lessonMarkdown:
        "What this means:\nThis is the full chapter review. The Chapter 10 problem set ties everything together: definitions, identities, graphs, derivatives, integrals, inverse hyperbolic functions, the catenary, and Maple syntax.\n\nThree habits get you through cleanly. Map the catenary explicitly with `cosh`, never guessing the curve. Differentiate localised shear forces and trust the positive `sinh(x)` that `diff(cosh(x), x)` returns, with no phantom minus sign. And reverse-engineer anchor points with the `arc`-prefixed inverses, never the corrupting `sinh^(-1)` form.\n\nThe exam reflex underneath all of it is one reduction: collapse any question back to the $e^x$ definitions, the master constraint $\\cosh^2x-\\sinh^2x=1$, or the inverse-hyperbolic derivative table. Once a problem is in those terms it becomes a standard structural calculation.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000319",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      inventoryCode: "C10.1-D",
      kind: "definition",
      title: "C10.1 Hyperbolic Sine And Cosine Definitions",
      bodyMarkdown:
        "What this means:\nForget circles and triangles. Hyperbolic functions are not fake trigonometry. They map structural tension.\n\nString a heavy physical cable between two anchor points and let it hang under its own weight. The shape it settles into is not a parabola. It is a perfect hyperbolic cosine curve, $\\cosh x$. The math is just bookkeeping on the balance between gravity pulling the cable down and tension pulling it sideways.\n\nUnderneath, $\\sinh$ and $\\cosh$ are pure exponential combinations:\n\n$$\\sinh x=\\frac{e^x-e^{-x}}2,\\qquad \\cosh x=\\frac{e^x+e^{-x}}2.$$\n\nNothing periodic, nothing oscillating. The name comes from the identity $\\cosh^2x-\\sinh^2x=1$, which traces a hyperbola exactly as $\\cos^2t+\\sin^2t=1$ traces a circle. In the Maple terminal you call the cable shape directly: `sinh(x)`, `cosh(x)`, and the ratio `tanh(x)`.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nHang a heavy chain or power line between two poles and let it droop. The exact shape it settles into is the curve $\\cosh x$ (not a parabola). It comes purely from exponentials, not from circles or angles: $$\\cosh x=\\frac{e^x+e^{-x}}2,\\qquad \\sinh x=\\frac{e^x-e^{-x}}2.$$ They are called 'hyperbolic' because $\\cosh^2 x-\\sinh^2 x=1$ traces a hyperbola, just as $\\cos^2 t+\\sin^2 t=1$ traces a circle.\n\nWhy this matters:\nThese two functions are the building blocks for the whole chapter, and they describe the real shape of any hanging cable or chain.",
      bodyLatex: "\\sinh x=\\frac{e^x-e^{-x}}2,\\qquad \\cosh x=\\frac{e^x+e^{-x}}2",
      visualDirective:
        "Drag the two physical anchor points apart on the HUD. Watch how the heavy catenary cable dynamically sags and stretches, automatically calculating the exact $\\cosh(x)$ tension curve required to prevent the line from snapping.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c10-sinh-cosh",
      questionIds: [
        "00000007-0000-4000-8000-000000003181",
        "00000007-0000-4000-8000-000000003182",
        "00000007-0000-4000-8000-000000003183",
        "00000007-0000-4000-8000-000000003184",
        "00000007-0000-4000-8000-000000003185"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000320",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      inventoryCode: "C10.1-H",
      kind: "theorem",
      title: "C10.1 Basic Properties Of $\\sinh$ And $\\cosh$",
      bodyMarkdown:
        "What this means:\nDifferentiating the definitions gives\n\n$$\\frac{d}{dx}\\sinh x=\\cosh x,\\qquad \\frac{d}{dx}\\cosh x=\\sinh x.$$\n\nThe function $\\sinh$ is odd and increasing. The function $\\cosh$ is even, satisfies $\\cosh0=1$, has minimum value $1$, and decreases on $(-\\infty,0)$ then increases on $(0,\\infty)$. The key identity is $\\cosh^2x-\\sinh^2x=1$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nHang a heavy chain or power line between two poles and let it droop. The exact shape it settles into is the curve $\\cosh x$ (not a parabola). It comes purely from exponentials, not from circles or angles: $$\\cosh x=\\frac{e^x+e^{-x}}2,\\qquad \\sinh x=\\frac{e^x-e^{-x}}2.$$ They are called 'hyperbolic' because $\\cosh^2 x-\\sinh^2 x=1$ traces a hyperbola, just as $\\cos^2 t+\\sin^2 t=1$ traces a circle.\n\nWhy this matters:\nThese two functions are the building blocks for the whole chapter, and they describe the real shape of any hanging cable or chain.",
      bodyLatex:
        "\\frac{d}{dx}\\sinh x=\\cosh x,\\qquad \\frac{d}{dx}\\cosh x=\\sinh x",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c10-sinh-cosh",
      questionIds: [
        "00000007-0000-4000-8000-000000003191",
        "00000007-0000-4000-8000-000000003192",
        "00000007-0000-4000-8000-000000003193",
        "00000007-0000-4000-8000-000000003194",
        "00000007-0000-4000-8000-000000003195"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      inventoryCode: "C10.1-C",
      kind: "computation",
      title: "C10.1 Evaluating And Graphing $\\sinh$ And $\\cosh$",
      bodyMarkdown:
        "What this means:\nThe graph of $\\sinh x$ is odd, increasing, and behaves like $e^x/2$ for large positive $x$. The graph of $\\cosh x$ is even, has vertex $(0,1)$, and also behaves like $e^x/2$ for large positive $x$. The parametric curve $x=\\cosh t$, $y=\\sinh t$ lies on $x^2-y^2=1$, the right branch of a hyperbola.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nHang a heavy chain or power line between two poles and let it droop. The exact shape it settles into is the curve $\\cosh x$ (not a parabola). It comes purely from exponentials, not from circles or angles: $$\\cosh x=\\frac{e^x+e^{-x}}2,\\qquad \\sinh x=\\frac{e^x-e^{-x}}2.$$ They are called 'hyperbolic' because $\\cosh^2 x-\\sinh^2 x=1$ traces a hyperbola, just as $\\cos^2 t+\\sin^2 t=1$ traces a circle.\n\nWhy this matters:\nThese two functions are the building blocks for the whole chapter, and they describe the real shape of any hanging cable or chain.",
      bodyLatex:
        "x(t)=\\cosh t,\\qquad y(t)=\\sinh t\\quad\\Rightarrow\\quad x^2-y^2=1",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c10-sinh-cosh",
      questionIds: [
        "00000007-0000-4000-8000-000000003201",
        "00000007-0000-4000-8000-000000003202",
        "00000007-0000-4000-8000-000000003203",
        "00000007-0000-4000-8000-000000003204",
        "00000007-0000-4000-8000-000000003205"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      inventoryCode: "C10.2-D",
      kind: "definition",
      title: "C10.2 Other Hyperbolic Function Definitions",
      bodyMarkdown:
        "What this means:\nOnce you have the hanging cable, the other hyperbolic functions are just useful ratios read off it. The headline one is $\\tanh x$: it is the slope of the cable at a point.\n\nThe four ratios are defined by analogy with trig:\n\n$$\\tanh x=\\frac{\\sinh x}{\\cosh x},\\qquad \\coth x=\\frac{\\cosh x}{\\sinh x},$$\n\n$$\\operatorname{sech}x=\\frac1{\\cosh x},\\qquad \\operatorname{csch}x=\\frac1{\\sinh x}.$$\n\nWatch the denominators. Since $\\sinh 0=0$, both $\\coth x$ and $\\operatorname{csch}x$ blow up and are undefined at $x=0$, the bottom of the sag. The $\\tanh$ slope is the well-behaved one: it stays trapped between $-1$ and $1$ because a hanging cable never goes vertical. In the Maple terminal it is `tanh(x)`.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nOnce you have the drooping cable, the other four hyperbolic functions are just ratios you read off it. The star one is $\\tanh x=\\sinh x/\\cosh x$, the slope of the cable at a point. The rest are reciprocals: $\\operatorname{sech}x=1/\\cosh x$, plus $\\coth x$ and $\\operatorname{csch}x$. Watch the bottom of the sag: since $\\sinh 0=0$, both $\\coth x$ and $\\operatorname{csch}x$ blow up at $x=0$, while $\\tanh x$ stays politely trapped between $-1$ and $1$.\n\nWhy this matters:\nIt gives you the slope and the reciprocal tools you need before differentiating, and shows you exactly where each one is undefined.",
      bodyLatex:
        "\\tanh x=\\frac{\\sinh x}{\\cosh x},\\quad \\operatorname{sech}x=\\frac1{\\cosh x}",
      visualDirective:
        "Slide a marker along the catenary cable. Watch the $\\tanh$ readout report the local slope, climbing toward but never reaching the asymptote of $1$ near the anchors and sitting at exactly $0$ at the lowest point of the sag.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c10-other",
      questionIds: [
        "00000007-0000-4000-8000-000000003211",
        "00000007-0000-4000-8000-000000003212",
        "00000007-0000-4000-8000-000000003213",
        "00000007-0000-4000-8000-000000003214",
        "00000007-0000-4000-8000-000000003215"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      inventoryCode: "C10.2-C",
      kind: "computation",
      title: "C10.2 Manipulating Hyperbolic Ratios",
      bodyMarkdown:
        "What this means:\nBecause $\\tanh x=\\sinh x/\\cosh x$, the quotient rule and $\\cosh^2x-\\sinh^2x=1$ give\n\n$$\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x.$$\n\nThe graph of $\\tanh x$ is odd, increasing, has slope $1$ at the origin, and approaches horizontal asymptotes $y=1$ and $y=-1$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nOnce you have the drooping cable, the other four hyperbolic functions are just ratios you read off it. The star one is $\\tanh x=\\sinh x/\\cosh x$, the slope of the cable at a point. The rest are reciprocals: $\\operatorname{sech}x=1/\\cosh x$, plus $\\coth x$ and $\\operatorname{csch}x$. Watch the bottom of the sag: since $\\sinh 0=0$, both $\\coth x$ and $\\operatorname{csch}x$ blow up at $x=0$, while $\\tanh x$ stays politely trapped between $-1$ and $1$.\n\nWhy this matters:\nIt gives you the slope and the reciprocal tools you need before differentiating, and shows you exactly where each one is undefined.",
      bodyLatex: "\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c10-other",
      questionIds: [
        "00000007-0000-4000-8000-000000003221",
        "00000007-0000-4000-8000-000000003222",
        "00000007-0000-4000-8000-000000003223",
        "00000007-0000-4000-8000-000000003224",
        "00000007-0000-4000-8000-000000003225"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      inventoryCode: "C10.3-H",
      kind: "theorem",
      title: "C10.3 Hyperbolic Identities",
      bodyMarkdown:
        "What this means:\nHyperbolic identities are the structural constraints of the cable. They are not arbitrary trig facts to memorise. Each one is a rule that the tension geometry can never violate.\n\nThe master constraint is $\\cosh^2x-\\sinh^2x=1$. Read it as: no matter how you drag the anchors, this combination of vertical tension and horizontal tension always balances out to a fixed unit. Divide that one rule by $\\cosh^2x$ and the slope version drops out:\n\n$$\\cosh^2x-\\sinh^2x=1,$$\n\n$$1-\\tanh^2x=\\operatorname{sech}^2x,$$\n\n$$\\coth^2x-1=\\operatorname{csch}^2x.$$\n\nThe addition formulas, $\\sinh(x\\pm y)=\\sinh x\\cosh y\\pm\\cosh x\\sinh y$ and $\\cosh(x\\pm y)=\\cosh x\\cosh y\\pm\\sinh x\\sinh y$, mirror the trig ones but watch the signs: there is no sign flip on the $\\cosh$ addition. In the Maple terminal you can verify any of them with `simplify(cosh(x)^2 - sinh(x)^2)`.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of these identities as rules the cable's tension can never break, not random facts to cram. The master rule is $\\cosh^2 x-\\sinh^2 x=1$. Divide it by $\\cosh^2 x$ and you instantly get $$1-\\tanh^2 x=\\operatorname{sech}^2 x.$$ The addition formulas look like the trig ones, but note the catch: $\\cosh(x+y)=\\cosh x\\cosh y+\\sinh x\\sinh y$ has a plus sign where ordinary cosine would have a minus.\n\nWhy this matters:\nThese let you simplify messy hyperbolic expressions and derive new formulas from just one rule instead of memorising dozens.",
      bodyLatex: "\\cosh^2x-\\sinh^2x=1,\\qquad 1-\\tanh^2x=\\operatorname{sech}^2x",
      visualDirective:
        "Drag the anchor points to reshape the cable. Watch the live identity meter holding $\\cosh^2x-\\sinh^2x$ pinned to exactly $1$ for every configuration, confirming the structural constraint never breaks.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c10-identity",
      questionIds: [
        "00000007-0000-4000-8000-000000003231",
        "00000007-0000-4000-8000-000000003232",
        "00000007-0000-4000-8000-000000003233",
        "00000007-0000-4000-8000-000000003234",
        "00000007-0000-4000-8000-000000003235"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      inventoryCode: "C10.3-C",
      kind: "computation",
      title: "C10.3 Proving And Using Hyperbolic Identities",
      bodyMarkdown:
        "What this means:\nHyperbolic identities can be proved directly from the exponential definitions or by adapting trig identities with the sign changes noted in the course. The common double-angle identities are\n\n$$\\sinh(2x)=2\\sinh x\\cosh x,$$\n\n$$\\cosh(2x)=\\cosh^2x+\\sinh^2x,$$\n\n$$\\tanh(2x)=\\frac{2\\tanh x}{1+\\tanh^2x}.$$\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of these identities as rules the cable's tension can never break, not random facts to cram. The master rule is $\\cosh^2 x-\\sinh^2 x=1$. Divide it by $\\cosh^2 x$ and you instantly get $$1-\\tanh^2 x=\\operatorname{sech}^2 x.$$ The addition formulas look like the trig ones, but note the catch: $\\cosh(x+y)=\\cosh x\\cosh y+\\sinh x\\sinh y$ has a plus sign where ordinary cosine would have a minus.\n\nWhy this matters:\nThese let you simplify messy hyperbolic expressions and derive new formulas from just one rule instead of memorising dozens.",
      bodyLatex: "\\cosh(2x)=\\cosh^2x+\\sinh^2x",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c10-identity",
      questionIds: [
        "00000007-0000-4000-8000-000000003241",
        "00000007-0000-4000-8000-000000003242",
        "00000007-0000-4000-8000-000000003243",
        "00000007-0000-4000-8000-000000003244",
        "00000007-0000-4000-8000-000000003245"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000326",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      inventoryCode: "C10.4-H",
      kind: "theorem",
      title: "C10.4 Hyperbolic Derivatives And Integrals",
      bodyMarkdown:
        "What this means:\nHyperbolic calculus is cleaner than circular trigonometry because the cable does not loop or oscillate. There is no cycle to chase, so the sign bookkeeping is simpler.\n\nDifferentiating the cable curve gives its slope at each point: how steeply the cable rises there. Here is the rule that trips people up: unlike $\\cos$, whose derivative goes negative, the derivative of $\\cosh x$ is positive $\\sinh x$. No minus sign appears. The slope is steepest near the anchors and exactly zero at the lowest point of the sag.\n\n$$\\frac{d}{dx}\\sinh x=\\cosh x,\\qquad \\frac{d}{dx}\\cosh x=\\sinh x,\\qquad \\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x.$$\n\nThe reciprocal functions do carry minus signs: $\\coth' x=-\\operatorname{csch}^2x$, $\\operatorname{sech}'x=-\\operatorname{sech}x\\tanh x$, $\\operatorname{csch}'x=-\\operatorname{csch}x\\coth x$. Integration just reverses these, accumulating the total cable load between the towers. In the Maple terminal run `diff(cosh(x), x)` and trust the positive `sinh(x)` it returns.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nDifferentiating tells you how steeply the cable's tension pulls at each point, and it is cleaner than ordinary trig because nothing oscillates. The big surprise: $\\cosh$ does NOT pick up a minus sign like $\\cos$ does. $$\\frac{d}{dx}\\sinh x=\\cosh x,\\qquad \\frac{d}{dx}\\cosh x=\\sinh x,\\qquad \\frac{d}{dx}\\tanh x=\\operatorname{sech}^2 x.$$ The reciprocal ones (like $\\operatorname{sech}$ and $\\coth$) do carry minus signs. Integrating just runs these backwards.\n\nWhy this matters:\nThese derivative and integral rules are what let you actually do calculus with hyperbolic functions, with far less sign-juggling than circular trig.",
      bodyLatex:
        "\\frac{d}{dx}\\sinh x=\\cosh x,\\quad \\frac{d}{dx}\\cosh x=\\sinh x,\\quad \\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x",
      visualDirective:
        "Slide the shear-force scanner along the hanging cable. Notice how the derivative readout perfectly tracks the steepest tension points near the anchors, while registering exactly zero shear stress at the absolute bottom of the sag.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c10-derivative",
      questionIds: [
        "00000007-0000-4000-8000-000000003251",
        "00000007-0000-4000-8000-000000003252",
        "00000007-0000-4000-8000-000000003253",
        "00000007-0000-4000-8000-000000003254",
        "00000007-0000-4000-8000-000000003255"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000327",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      inventoryCode: "C10.4-C",
      kind: "computation",
      title: "C10.4 Hyperbolic Differentiation And Integration Examples",
      bodyMarkdown:
        "What this means:\nHyperbolic integration usually reverses a derivative and then accounts for the chain rule. For example,\n\n$$\\int\\sinh(5x)\\,dx=\\frac15\\cosh(5x)+C.$$\n\nFor products such as $\\int x\\cosh x\\,dx$, use integration by parts. For mixed exponential-hyperbolic expressions, expand $\\sinh x$ or $\\cosh x$ into exponentials.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nDifferentiating tells you how steeply the cable's tension pulls at each point, and it is cleaner than ordinary trig because nothing oscillates. The big surprise: $\\cosh$ does NOT pick up a minus sign like $\\cos$ does. $$\\frac{d}{dx}\\sinh x=\\cosh x,\\qquad \\frac{d}{dx}\\cosh x=\\sinh x,\\qquad \\frac{d}{dx}\\tanh x=\\operatorname{sech}^2 x.$$ The reciprocal ones (like $\\operatorname{sech}$ and $\\coth$) do carry minus signs. Integrating just runs these backwards.\n\nWhy this matters:\nThese derivative and integral rules are what let you actually do calculus with hyperbolic functions, with far less sign-juggling than circular trig.",
      bodyLatex: "\\int\\sinh(5x)\\,dx=\\frac15\\cosh(5x)+C",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c10-derivative",
      questionIds: [
        "00000007-0000-4000-8000-000000003261",
        "00000007-0000-4000-8000-000000003262",
        "00000007-0000-4000-8000-000000003263",
        "00000007-0000-4000-8000-000000003264",
        "00000007-0000-4000-8000-000000003265"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000328",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      inventoryCode: "C10.5-D",
      kind: "definition",
      title: "C10.5 Inverse Hyperbolic Functions",
      bodyMarkdown:
        "What this means:\nThe forward functions calculate the sag of the cable from the anchor towers. The inverse functions reverse-engineer the towers.\n\nIf all you know is the maximum tension your cable can survive and the depth of clearance you need, an inverse hyperbolic function back-solves the question: exactly how far apart must the physical anchor points be built? It runs the structural geometry backward.\n\nThe domains follow which forwards are reversible. Since $\\sinh$ is increasing across all of $\\mathbb R$, its inverse $\\sinh^{-1}$ accepts every real number. Since $\\tanh$ only ever lands in $(-1,1)$, its inverse $\\tanh^{-1}$ is defined only on $(-1,1)$. And $\\cosh$ is not one-to-one, so $\\cosh^{-1}$ uses the restricted branch $\\cosh:[0,\\infty)\\to[1,\\infty)$ and always returns the non-negative anchor coordinate.\n\nCritical Maple rule: never type `sinh^(-1)(x)`. The terminal reads that as a reciprocal power and corrupts the calculation. You must use the explicit functional commands `arcsinh(x)`, `arccosh(x)`, and `arctanh(x)`.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThe forward functions take the towers and tell you how the cable sags. The inverse functions run it backwards: given the sag, work out where the anchors must sit. Which inverses exist depends on which forwards are reversible: $\\sinh^{-1}$ accepts every real number, $\\tanh^{-1}$ only accepts inputs in $(-1,1)$ (because $\\tanh$ never leaves that range), and $\\cosh^{-1}$ needs a restricted branch since $\\cosh$ isn't one-to-one.\n\nWhy this matters:\nInverse hyperbolic functions let you solve a hyperbolic equation for the unknown input, and they are exactly the answers that pop out of the next section's integrals.",
      bodyLatex:
        "\\sinh^{-1}:\\mathbb R\\to\\mathbb R,\\quad \\tanh^{-1}:(-1,1)\\to\\mathbb R",
      visualDirective:
        "Lock the maximum tension gauge and the required clearance depth. Watch the system run in reverse, automatically sliding the structural anchor towers to the exact physical coordinates required to support the load.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c10-inverse",
      questionIds: [
        "00000007-0000-4000-8000-000000003271",
        "00000007-0000-4000-8000-000000003272",
        "00000007-0000-4000-8000-000000003273",
        "00000007-0000-4000-8000-000000003274",
        "00000007-0000-4000-8000-000000003275"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000329",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      inventoryCode: "C10.5-H",
      kind: "theorem",
      title: "C10.5 Logarithmic Forms And Inverse Hyperbolic Derivatives",
      bodyMarkdown:
        "What this means:\nThe inverse hyperbolic functions have logarithmic forms:\n\n$$\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1}),$$\n\n$$\\cosh^{-1}x=\\ln(x+\\sqrt{x^2-1}),$$\n\n$$\\tanh^{-1}x=\\frac12\\ln\\left(\\frac{1+x}{1-x}\\right).$$\n\nTheir derivatives are $1/\\sqrt{1+x^2}$, $1/\\sqrt{x^2-1}$, and $1/(1-x^2)$ respectively, on the appropriate domains.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThe forward functions take the towers and tell you how the cable sags. The inverse functions run it backwards: given the sag, work out where the anchors must sit. Which inverses exist depends on which forwards are reversible: $\\sinh^{-1}$ accepts every real number, $\\tanh^{-1}$ only accepts inputs in $(-1,1)$ (because $\\tanh$ never leaves that range), and $\\cosh^{-1}$ needs a restricted branch since $\\cosh$ isn't one-to-one.\n\nWhy this matters:\nInverse hyperbolic functions let you solve a hyperbolic equation for the unknown input, and they are exactly the answers that pop out of the next section's integrals.",
      bodyLatex:
        "\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1}),\\qquad \\frac{d}{dx}\\sinh^{-1}x=\\frac1{\\sqrt{1+x^2}}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c10-inverse",
      questionIds: [
        "00000007-0000-4000-8000-000000003281",
        "00000007-0000-4000-8000-000000003282",
        "00000007-0000-4000-8000-000000003283",
        "00000007-0000-4000-8000-000000003284",
        "00000007-0000-4000-8000-000000003285"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000330",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      inventoryCode: "C10.5-C",
      kind: "computation",
      title: "C10.5 Inverse Hyperbolic Worked Examples",
      bodyMarkdown:
        "What this means:\nInverse-hyperbolic simplification uses identities plus domain signs. For $\\sinh(\\cosh^{-1}(4/3))$, set $t=\\cosh^{-1}(4/3)$. Then $t\\ge0$ and $\\cosh t=4/3$. From $\\cosh^2t-\\sinh^2t=1$, we get $\\sinh^2t=7/9$, and the positive sign gives $\\sqrt7/3$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThe forward functions take the towers and tell you how the cable sags. The inverse functions run it backwards: given the sag, work out where the anchors must sit. Which inverses exist depends on which forwards are reversible: $\\sinh^{-1}$ accepts every real number, $\\tanh^{-1}$ only accepts inputs in $(-1,1)$ (because $\\tanh$ never leaves that range), and $\\cosh^{-1}$ needs a restricted branch since $\\cosh$ isn't one-to-one.\n\nWhy this matters:\nInverse hyperbolic functions let you solve a hyperbolic equation for the unknown input, and they are exactly the answers that pop out of the next section's integrals.",
      bodyLatex: "\\sinh(\\cosh^{-1}(4/3))=\\frac{\\sqrt7}{3}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c10-inverse",
      questionIds: [
        "00000007-0000-4000-8000-000000003291",
        "00000007-0000-4000-8000-000000003292",
        "00000007-0000-4000-8000-000000003293",
        "00000007-0000-4000-8000-000000003294",
        "00000007-0000-4000-8000-000000003295"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      inventoryCode: "C10.6-C",
      kind: "computation",
      title: "C10.6 Integrals Leading To Inverse Hyperbolic Functions",
      bodyMarkdown:
        "What this means:\nWhenever an integral hides a $\\sqrt{x^2+a^2}$ or $\\sqrt{x^2-a^2}$ in its denominator, that is the structural fingerprint of a cable problem running backward. The accumulation resolves straight into an inverse hyperbolic function.\n\nThe three standard results come from reversing the inverse-hyperbolic derivative table:\n\n$$\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\sinh^{-1}\\left(\\frac xa\\right)+C,$$\n\n$$\\int\\frac{dx}{\\sqrt{x^2-a^2}}=\\cosh^{-1}\\left(\\frac xa\\right)+C,$$\n\nand, for $|x|<a$,\n\n$$\\int\\frac{dx}{a^2-x^2}=\\frac1a\\tanh^{-1}\\left(\\frac xa\\right)+C.$$\n\nIf the quadratic is messy, complete the square first to expose the $a^2$. In the Maple terminal you write the answer with the functional name, never the reciprocal-power form: `arcsinh(x/a)`, not `sinh^(-1)`.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nWhen an integral hides a $\\sqrt{x^2+a^2}$ or $\\sqrt{x^2-a^2}$ on the bottom, that square root is the tell-tale sign the answer is an inverse hyperbolic function. The headline result is $$\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\sinh^{-1}\\!\\left(\\frac xa\\right)+C.$$ A $\\sqrt{x^2-a^2}$ gives $\\cosh^{-1}(x/a)$ instead. If the quadratic is messy, complete the square first to reveal the $a^2$.\n\nWhy this matters:\nIt turns a whole family of otherwise-hard integrals into a quick pattern-match, so you spot the answer the moment you see that square root.",
      bodyLatex:
        "\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\sinh^{-1}\\left(\\frac xa\\right)+C",
      visualDirective:
        "Highlight the radical in the integrand. Watch the system match its $\\sqrt{x^2+a^2}$ structure to the catenary fingerprint and resolve the accumulation into the matching $\\operatorname{arcsinh}$ anchor-coordinate readout.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c10-integration",
      questionIds: [
        "00000007-0000-4000-8000-000000003301",
        "00000007-0000-4000-8000-000000003302",
        "00000007-0000-4000-8000-000000003303",
        "00000007-0000-4000-8000-000000003304",
        "00000007-0000-4000-8000-000000003305"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      inventoryCode: "C10.7-T",
      kind: "definition",
      title: "C10.7 Hyperbolic Formula Summary",
      bodyMarkdown:
        "What this means:\nYou do not memorise a wall of hyperbolic formulas. You memorise the cable, and the rest is recovered from it.\n\nThe core card is short. Hold the definitions of $\\sinh$ and $\\cosh$ in terms of $e^x$, since every other fact unpacks from there. Hold their derivatives, $\\sinh'x=\\cosh x$ and $\\cosh'x=\\sinh x$, with no minus signs. Hold the master constraint $\\cosh^2x-\\sinh^2x=1$. Then add $\\tanh x=\\sinh x/\\cosh x$ with $d(\\tanh x)/dx=\\operatorname{sech}^2x$, and the anchor-reversing derivative $d(\\sinh^{-1}x)/dx=1/\\sqrt{1+x^2}$.\n\nEverything less central, the double-angle identities and the standard integrals, can be regenerated from those few facts or read off the table. In the Maple terminal the same short list maps to `sinh`, `cosh`, `tanh`, and the `arc`-prefixed inverses.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nDon't memorise a wall of hyperbolic formulas; memorise the cable and rebuild the rest. The short core card is: the $e^x$ definitions of $\\sinh$ and $\\cosh$, their derivatives $\\sinh'x=\\cosh x$ and $\\cosh'x=\\sinh x$ (no minus signs), and the master rule $\\cosh^2 x-\\sinh^2 x=1$. Add $\\tanh x=\\sinh x/\\cosh x$ and $\\frac{d}{dx}\\sinh^{-1}x=1/\\sqrt{1+x^2}$, and everything else unpacks from there.\n\nWhy this matters:\nCarrying five anchor facts instead of twenty means you can regenerate any identity or integral under exam pressure without blanking.",
      bodyLatex:
        "\\sinh x=\\frac{e^x-e^{-x}}2,\\quad \\cosh x=\\frac{e^x+e^{-x}}2,\\quad \\cosh^2x-\\sinh^2x=1",
      visualDirective:
        "Step through the formula card panel. Watch each derived identity visibly fold back into the catenary definition it came from, confirming the whole chapter rebuilds from $\\sinh$, $\\cosh$, and $\\cosh^2x-\\sinh^2x=1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c10-comparison",
      questionIds: [
        "00000007-0000-4000-8000-000000003311",
        "00000007-0000-4000-8000-000000003312",
        "00000007-0000-4000-8000-000000003313",
        "00000007-0000-4000-8000-000000003314",
        "00000007-0000-4000-8000-000000003315"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      inventoryCode: "C10.8-A",
      kind: "application",
      title: "C10.8 Catenary Application",
      bodyMarkdown:
        "What this means:\nThis is the payoff of the whole chapter: the real cable problem, written out in full. A suspended chain is modelled exactly by a hyperbolic cosine, and now you see precisely why.\n\nTwo physical numbers set the shape. The horizontal tension $H$ is how hard the anchors pull sideways. The weight per unit length $w$ is how heavy the cable is. With a sensible coordinate choice the cable settles into\n\n$$y=\\frac Hw\\cosh\\left(\\frac{wx}{H}\\right).$$\n\nRead the structure. The vertical scale is $H/w$, so more tension lifts a flatter, shallower cable. The argument $wx/H$ sets how fast it curves. This same equation describes ship mooring lines and the main cables of a suspension bridge. In the Maple terminal you map and probe it with `cosh(w*x/H)`.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is the chapter's payoff: the actual hanging-cable equation, derived in full. Two physical numbers fix the shape: the sideways tension $H$ and the cable's weight per length $w$. The cable settles into $$y=\\frac Hw\\cosh\\!\\left(\\frac{wx}{H}\\right).$$ Read it off: $H/w$ is the vertical scale, so pulling the anchors harder (bigger $H$) gives a flatter, shallower curve.\n\nWhy this matters:\nIt's the real engineering model behind suspension-bridge cables and ship mooring lines, showing where $\\cosh$ comes from in the physical world.",
      bodyLatex: "y=\\frac Hw\\cosh\\left(\\frac{wx}{H}\\right)",
      visualDirective:
        "Adjust the horizontal-tension dial $H$ and the cable-weight dial $w$. Watch the catenary flatten as tension rises and deepen as weight rises, the curve always locking onto $y=(H/w)\\cosh(wx/H)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c10-catenary",
      questionIds: [
        "00000007-0000-4000-8000-000000003321",
        "00000007-0000-4000-8000-000000003322",
        "00000007-0000-4000-8000-000000003323"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      inventoryCode: "C10.8-H",
      kind: "theorem",
      title: "C10.8 Catenary Supporting Lemmas",
      bodyMarkdown:
        "What this means:\nThe catenary proof uses two supporting facts. The arc-length function satisfies\n\n$$\\ell'(x)=\\sqrt{1+(f'(x))^2}.$$\n\nForce balance gives $f'(x)=w\\ell(x)/H$, and differentiating this gives\n\n$$f''(x)=\\frac wH\\sqrt{1+(f'(x))^2}.$$\n\nSolving this differential equation produces the hyperbolic-cosine curve.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is the chapter's payoff: the actual hanging-cable equation, derived in full. Two physical numbers fix the shape: the sideways tension $H$ and the cable's weight per length $w$. The cable settles into $$y=\\frac Hw\\cosh\\!\\left(\\frac{wx}{H}\\right).$$ Read it off: $H/w$ is the vertical scale, so pulling the anchors harder (bigger $H$) gives a flatter, shallower curve.\n\nWhy this matters:\nIt's the real engineering model behind suspension-bridge cables and ship mooring lines, showing where $\\cosh$ comes from in the physical world.",
      bodyLatex:
        "\\ell'(x)=\\sqrt{1+(f'(x))^2},\\qquad f''(x)=\\frac wH\\sqrt{1+(f'(x))^2}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c10-catenary",
      questionIds: [
        "00000007-0000-4000-8000-000000003331",
        "00000007-0000-4000-8000-000000003332"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      inventoryCode: "C10.9-A",
      kind: "application",
      title: "C10.9 Maple Hyperbolic Syntax",
      bodyMarkdown:
        "What this means:\nMaple is unforgiving with hyperbolic syntax. Two habits keep you from getting silently wrong answers.\n\nFirst, the forward functions are plain names: `sinh`, `cosh`, `tanh`, and the reciprocals `csch`, `sech`, `coth`. Second, and this is the one that breaks calculations, the inverses take the `arc` prefix: `arcsinh`, `arccosh`, `arctanh`, `arccsch`, `arcsech`, `arccoth`. Never write `sinh^(-1)`. The engine reads the $-1$ as a reciprocal power and silently corrupts the result.\n\nThe local sandbox teaches these names as course syntax, so nothing external is needed; the names match real Maple exactly.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is a cheat-sheet for typing hyperbolic functions into Maple so it does not silently give wrong answers. The forward ones are plain names: $\\texttt{sinh}$, $\\texttt{cosh}$, $\\texttt{tanh}$ (and $\\texttt{csch}$, $\\texttt{sech}$, $\\texttt{coth}$). The big trap is the inverses: you must write $\\texttt{arcsinh}$, $\\texttt{arccosh}$, $\\texttt{arctanh}$, never $\\texttt{sinh}^{-1}$, because Maple reads the $-1$ as 'one over' and corrupts your result.\n\nWhy this matters:\nGetting the syntax right means the computer checks your hyperbolic and inverse-hyperbolic work instead of handing back a confident but wrong answer.",
      bodyLatex:
        "\\texttt{sinh},\\ \\texttt{cosh},\\ \\texttt{tanh},\\ \\texttt{arcsinh},\\ \\texttt{arccosh},\\ \\texttt{arctanh}",
      visualDirective:
        "Use the interactive console macro chart below to verify your `arcsinh` syntax and your $\\cosh(x)$ derivative signs before deploying the final suspension geometry to the evaluator.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000003341",
        "00000007-0000-4000-8000-000000003342",
        "00000007-0000-4000-8000-000000003343"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000336",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      inventoryCode: "C10.P-Q",
      kind: "computation",
      title: "C10 Problems Hyperbolic Review",
      bodyMarkdown:
        "What this means:\nThis is the full chapter review. The Chapter 10 problem set ties everything together: definitions, identities, graphs, derivatives, integrals, inverse hyperbolic functions, the catenary, and Maple syntax.\n\nThree habits get you through cleanly. Map the catenary explicitly with `cosh`, never guessing the curve. Differentiate localised shear forces and trust the positive `sinh(x)` that `diff(cosh(x), x)` returns, with no phantom minus sign. And reverse-engineer anchor points with the `arc`-prefixed inverses, never the corrupting `sinh^(-1)` form.\n\nThe exam reflex underneath all of it is one reduction: collapse any question back to the $e^x$ definitions, the master constraint $\\cosh^2x-\\sinh^2x=1$, or the inverse-hyperbolic derivative table. Once a problem is in those terms it becomes a standard structural calculation.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is the mixed practice set covering all of Chapter 10 (hyperbolic functions), like a final exam where the questions are shuffled and unlabelled. The first move on any question is to spot its type: a definition, an identity, a derivative, an inverse form, or an integral. The universal fallback is to rewrite everything back into the $e^x$ definitions, lean on the master identity $\\cosh^2x-\\sinh^2x=1$, or use the standard derivative table (remembering that $\\frac{d}{dx}\\cosh x=\\sinh x$, with no stray minus sign).\n\nWhy this matters:\nPractising method-selection across the whole chapter is what prepares you to handle exam problems that do not tell you which tool to reach for.",
      bodyLatex:
        "\\text{definitions}\\to\\text{identities}\\to\\text{derivatives}\\to\\text{inverse forms}\\to\\text{integrals}",
      visualDirective:
        "Use the interactive console macro chart below to classify each mixed problem as a forward catenary, a shear-force derivative, or an inverse anchor solve, then build the matching `sinh`/`cosh`/`arcsinh` command before running the final check.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "C10.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000003351",
        "00000007-0000-4000-8000-000000003352",
        "00000007-0000-4000-8000-000000003353"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000319",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      inventoryCode: "C10.1-D",
      title: "Evaluate at zero",
      promptMarkdown: "Evaluate $\\sinh0$ and $\\cosh0$ from the definitions.",
      stepsMarkdown: [
        "Use $e^0=1$ and $e^{-0}=1$.",
        "$\\sinh0=(1-1)/2$.",
        "$\\cosh0=(1+1)/2$."
      ],
      conclusionMarkdown: "$\\sinh0=0$ and $\\cosh0=1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000320",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      inventoryCode: "C10.1-H",
      title: "Prove the main identity",
      promptMarkdown: "Use definitions to prove $\\cosh^2x-\\sinh^2x=1$.",
      stepsMarkdown: [
        "Write $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$.",
        "Use difference of squares.",
        "Simplify $e^xe^{-x}=1$."
      ],
      conclusionMarkdown: "$\\cosh^2x-\\sinh^2x=1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      inventoryCode: "C10.1-C",
      title: "Eliminate the parameter",
      promptMarkdown:
        "For $x(t)=\\cosh t$, $y(t)=\\sinh t$, find the Cartesian equation.",
      stepsMarkdown: [
        "Use the identity $\\cosh^2t-\\sinh^2t=1$.",
        "Substitute $x=\\cosh t$ and $y=\\sinh t$.",
        "Note that $x>0$."
      ],
      conclusionMarkdown: "The curve is $x^2-y^2=1$ with $x>0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      inventoryCode: "C10.2-D",
      title: "Evaluate $\\tanh0$",
      promptMarkdown: "Use the definition to evaluate $\\tanh0$.",
      stepsMarkdown: ["$\\sinh0=0$.", "$\\cosh0=1$.", "Divide $\\sinh0$ by $\\cosh0$."],
      conclusionMarkdown: "$\\tanh0=0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      inventoryCode: "C10.2-C",
      title: "Differentiate $\\tanh x$",
      promptMarkdown: "Differentiate $\\tanh x=\\sinh x/\\cosh x$.",
      stepsMarkdown: [
        "Apply the quotient rule.",
        "Use $\\sinh' x=\\cosh x$ and $\\cosh' x=\\sinh x$.",
        "Simplify with $\\cosh^2x-\\sinh^2x=1$."
      ],
      conclusionMarkdown: "$\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      inventoryCode: "C10.3-H",
      title: "Derive a ratio identity",
      promptMarkdown: "Derive $1-\\tanh^2x=\\operatorname{sech}^2x$.",
      stepsMarkdown: [
        "Start from $\\cosh^2x-\\sinh^2x=1$.",
        "Divide by $\\cosh^2x$.",
        "Use the definitions of $\\tanh$ and $\\operatorname{sech}$."
      ],
      conclusionMarkdown: "$1-\\tanh^2x=\\operatorname{sech}^2x$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      inventoryCode: "C10.3-C",
      title: "Use a double-angle identity",
      promptMarkdown: "Simplify $\\cosh(2\\sinh^{-1}3)$.",
      stepsMarkdown: [
        "Use $\\cosh(2t)=1+2\\sinh^2t$.",
        "Let $t=\\sinh^{-1}3$.",
        "Then $\\sinh t=3$."
      ],
      conclusionMarkdown: "$\\cosh(2\\sinh^{-1}3)=1+2\\cdot3^2=19$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000326",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      inventoryCode: "C10.4-H",
      title: "Differentiate a composite hyperbolic expression",
      promptMarkdown: "Differentiate $f(x)=\\ln(\\operatorname{sech}(2x))$.",
      stepsMarkdown: [
        "Differentiate $\\operatorname{sech}(2x)$ using the chain rule.",
        "Divide by $\\operatorname{sech}(2x)$ because $f=\\ln u$.",
        "Cancel the common factor."
      ],
      conclusionMarkdown: "$f'(x)=-2\\tanh(2x)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000327",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      inventoryCode: "C10.4-C",
      title: "Integrate a scaled hyperbolic sine",
      promptMarkdown: "Find $\\int\\sinh(5x)\\,dx$.",
      stepsMarkdown: [
        "The antiderivative of $\\sinh u$ is $\\cosh u$.",
        "Here $u=5x$ and $du/dx=5$.",
        "Divide by $5$."
      ],
      conclusionMarkdown: "$\\int\\sinh(5x)\\,dx=\\frac15\\cosh(5x)+C$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000328",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      inventoryCode: "C10.5-D",
      title: "Use the restricted inverse of $\\cosh$",
      promptMarkdown: "Simplify $\\cosh^{-1}(\\cosh(-7))$.",
      stepsMarkdown: [
        "Use evenness: $\\cosh(-7)=\\cosh7$.",
        "$\\cosh^{-1}$ returns the non-negative input on the restricted domain.",
        "Therefore the result is $7$, not $-7$."
      ],
      conclusionMarkdown: "$\\cosh^{-1}(\\cosh(-7))=7$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000329",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      inventoryCode: "C10.5-H",
      title: "Derive $\\sinh^{-1}$ as a logarithm",
      promptMarkdown: "Outline the derivation of $\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1})$.",
      stepsMarkdown: [
        "Set $y=\\sinh^{-1}x$, so $\\sinh y=x$.",
        "Write $(e^y-e^{-y})/2=x$ and multiply by $2e^y$.",
        "Solve the quadratic for $e^y$ and take logs."
      ],
      conclusionMarkdown: "$\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1})$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000330",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      inventoryCode: "C10.5-C",
      title: "Simplify a mixed inverse expression",
      promptMarkdown: "Simplify $\\sinh(\\cosh^{-1}(4/3))$.",
      stepsMarkdown: [
        "Let $t=\\cosh^{-1}(4/3)$.",
        "Use $\\sinh^2t=\\cosh^2t-1$.",
        "Choose the positive root because $t\\ge0$."
      ],
      conclusionMarkdown: "$\\sinh(\\cosh^{-1}(4/3))=\\sqrt7/3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      inventoryCode: "C10.6-C",
      title: "Complete the square into an inverse hyperbolic form",
      promptMarkdown:
        "Rewrite $\\int\\frac{dx}{\\sqrt{x^2-2x+10}}$ in inverse-hyperbolic form.",
      stepsMarkdown: [
        "Complete the square: $x^2-2x+10=(x-1)^2+3^2$.",
        "Set $u=x-1$.",
        "Use the $\\sinh^{-1}(u/a)$ integral."
      ],
      conclusionMarkdown:
        "$\\int\\frac{dx}{\\sqrt{x^2-2x+10}}=\\sinh^{-1}\\left(\\frac{x-1}{3}\\right)+C$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      inventoryCode: "C10.7-T",
      title: "Build a minimal formula card",
      promptMarkdown: "List the first three C10 formulas to memorise.",
      stepsMarkdown: [
        "Start with definitions of $\\sinh$ and $\\cosh$.",
        "Add $\\sinh' x=\\cosh x$ and $\\cosh' x=\\sinh x$.",
        "Add $\\cosh^2x-\\sinh^2x=1$."
      ],
      conclusionMarkdown:
        "Those formulas generate most C10 derivative, identity, and inverse calculations.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      inventoryCode: "C10.8-A",
      title: "Read the catenary equation",
      promptMarkdown: "State the catenary model from Theorem 10.8.1.",
      stepsMarkdown: [
        "Identify the constants $H$ and $w$.",
        "The argument of $\\cosh$ is $wx/H$.",
        "The vertical scale is $H/w$."
      ],
      conclusionMarkdown: "$y=\\frac Hw\\cosh(wx/H)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      inventoryCode: "C10.8-H",
      title: "Connect arc length to force balance",
      promptMarkdown: "Explain how the differential equation for the catenary begins.",
      stepsMarkdown: [
        "Use vertical force balance to get $T\\sin\\theta=w\\ell(x)$.",
        "Use horizontal force balance to get $T\\cos\\theta=H$.",
        "Divide to obtain $f'(x)=\\tan\\theta=w\\ell(x)/H$."
      ],
      conclusionMarkdown:
        "Differentiating and using $\\ell'(x)=\\sqrt{1+(f'(x))^2}$ gives the catenary equation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      inventoryCode: "C10.9-A",
      title: "Name an inverse hyperbolic function in Maple style",
      promptMarkdown: "Give Maple-style syntax for $\\sinh^{-1}x$.",
      stepsMarkdown: [
        "Maple uses the `arc` prefix for inverse hyperbolic functions.",
        "The base function is `sinh`.",
        "Apply it to the argument `x`."
      ],
      conclusionMarkdown: "$\\texttt{arcsinh}(x)$ is the Maple-style syntax.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000336",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      inventoryCode: "C10.P-Q",
      title: "Choose a C10 strategy",
      promptMarkdown:
        "Give a decision order for a mixed hyperbolic-functions question.",
      stepsMarkdown: [
        "Start from definitions if the expression involves $\\sinh$ or $\\cosh$ directly.",
        "Use identities for simplification and inverse compositions.",
        "Use derivative/integral tables for calculus questions."
      ],
      conclusionMarkdown:
        "Definitions plus the main identity are enough to reconstruct much of the chapter.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "C10.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000319",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      inventoryCode: "C10.1-D",
      title: "Practice set: C10.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000003181",
        "00000007-0000-4000-8000-000000003182",
        "00000007-0000-4000-8000-000000003183",
        "00000007-0000-4000-8000-000000003184",
        "00000007-0000-4000-8000-000000003185"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000320",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      inventoryCode: "C10.1-H",
      title: "Practice set: C10.1-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003191",
        "00000007-0000-4000-8000-000000003192",
        "00000007-0000-4000-8000-000000003193",
        "00000007-0000-4000-8000-000000003194",
        "00000007-0000-4000-8000-000000003195"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      inventoryCode: "C10.1-C",
      title: "Practice set: C10.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003201",
        "00000007-0000-4000-8000-000000003202",
        "00000007-0000-4000-8000-000000003203",
        "00000007-0000-4000-8000-000000003204",
        "00000007-0000-4000-8000-000000003205"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      inventoryCode: "C10.2-D",
      title: "Practice set: C10.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000003211",
        "00000007-0000-4000-8000-000000003212",
        "00000007-0000-4000-8000-000000003213",
        "00000007-0000-4000-8000-000000003214",
        "00000007-0000-4000-8000-000000003215"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      inventoryCode: "C10.2-C",
      title: "Practice set: C10.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003221",
        "00000007-0000-4000-8000-000000003222",
        "00000007-0000-4000-8000-000000003223",
        "00000007-0000-4000-8000-000000003224",
        "00000007-0000-4000-8000-000000003225"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      inventoryCode: "C10.3-H",
      title: "Practice set: C10.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003231",
        "00000007-0000-4000-8000-000000003232",
        "00000007-0000-4000-8000-000000003233",
        "00000007-0000-4000-8000-000000003234",
        "00000007-0000-4000-8000-000000003235"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      inventoryCode: "C10.3-C",
      title: "Practice set: C10.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003241",
        "00000007-0000-4000-8000-000000003242",
        "00000007-0000-4000-8000-000000003243",
        "00000007-0000-4000-8000-000000003244",
        "00000007-0000-4000-8000-000000003245"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000326",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      inventoryCode: "C10.4-H",
      title: "Practice set: C10.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003251",
        "00000007-0000-4000-8000-000000003252",
        "00000007-0000-4000-8000-000000003253",
        "00000007-0000-4000-8000-000000003254",
        "00000007-0000-4000-8000-000000003255"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000327",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      inventoryCode: "C10.4-C",
      title: "Practice set: C10.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003261",
        "00000007-0000-4000-8000-000000003262",
        "00000007-0000-4000-8000-000000003263",
        "00000007-0000-4000-8000-000000003264",
        "00000007-0000-4000-8000-000000003265"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000328",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      inventoryCode: "C10.5-D",
      title: "Practice set: C10.5-D",
      questionIds: [
        "00000007-0000-4000-8000-000000003271",
        "00000007-0000-4000-8000-000000003272",
        "00000007-0000-4000-8000-000000003273",
        "00000007-0000-4000-8000-000000003274",
        "00000007-0000-4000-8000-000000003275"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000329",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      inventoryCode: "C10.5-H",
      title: "Practice set: C10.5-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003281",
        "00000007-0000-4000-8000-000000003282",
        "00000007-0000-4000-8000-000000003283",
        "00000007-0000-4000-8000-000000003284",
        "00000007-0000-4000-8000-000000003285"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000330",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      inventoryCode: "C10.5-C",
      title: "Practice set: C10.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003291",
        "00000007-0000-4000-8000-000000003292",
        "00000007-0000-4000-8000-000000003293",
        "00000007-0000-4000-8000-000000003294",
        "00000007-0000-4000-8000-000000003295"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      inventoryCode: "C10.6-C",
      title: "Practice set: C10.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003301",
        "00000007-0000-4000-8000-000000003302",
        "00000007-0000-4000-8000-000000003303",
        "00000007-0000-4000-8000-000000003304",
        "00000007-0000-4000-8000-000000003305"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      inventoryCode: "C10.7-T",
      title: "Practice set: C10.7-T",
      questionIds: [
        "00000007-0000-4000-8000-000000003311",
        "00000007-0000-4000-8000-000000003312",
        "00000007-0000-4000-8000-000000003313",
        "00000007-0000-4000-8000-000000003314",
        "00000007-0000-4000-8000-000000003315"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      inventoryCode: "C10.8-A",
      title: "Practice set: C10.8-A",
      questionIds: [
        "00000007-0000-4000-8000-000000003321",
        "00000007-0000-4000-8000-000000003322",
        "00000007-0000-4000-8000-000000003323"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      inventoryCode: "C10.8-H",
      title: "Practice set: C10.8-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003331",
        "00000007-0000-4000-8000-000000003332"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      inventoryCode: "C10.9-A",
      title: "Practice set: C10.9-A",
      questionIds: [
        "00000007-0000-4000-8000-000000003341",
        "00000007-0000-4000-8000-000000003342",
        "00000007-0000-4000-8000-000000003343"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000336",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      inventoryCode: "C10.P-Q",
      title: "Practice set: C10.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003351",
        "00000007-0000-4000-8000-000000003352",
        "00000007-0000-4000-8000-000000003353"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "C10.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000003181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.1-D: Type the exponential definition of $\\sinh x$.",
      promptLatex: "\\sinh x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sinh x=\\frac{e^x-e^{-x}}2"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.1 Hyperbolic sine and cosine, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Hyperbolic sine is the odd exponential combination.",
      solutionLatex: "\\sinh x=\\frac{e^x-e^{-x}}2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ],
      tags: [
        "C10",
        "C10.1",
        "definition",
        "C10.1-D",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C10.1-D: Enter $\\cosh0$.",
      promptLatex: "\\cosh0",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "In C10.1 Hyperbolic sine and cosine, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$\\cosh0=(1+1)/2=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ],
      tags: [
        "C10",
        "C10.1",
        "definition",
        "C10.1-D",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.1-D: Choose the correct parity statement.",
      promptLatex: "\\sinh,\\ \\cosh",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003183-a",
          label: "A",
          bodyMarkdown: "$\\sinh$ is odd and $\\cosh$ is even."
        },
        {
          id: "00000007-0000-4000-8000-000000003183-b",
          label: "B",
          bodyMarkdown: "$\\sinh$ is even and $\\cosh$ is odd."
        },
        {
          id: "00000007-0000-4000-8000-000000003183-c",
          label: "C",
          bodyMarkdown: "Both $\\sinh$ and $\\cosh$ are periodic."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003183-a"]
      },
      hints: [
        "In C10.1 Hyperbolic sine and cosine, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This follows directly from the exponential definitions.",
      solutionLatex: "\\sinh(-x)=-\\sinh x,\\quad \\cosh(-x)=\\cosh x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ],
      tags: [
        "C10",
        "C10.1",
        "definition",
        "C10.1-D",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.1-D: Fill the proof of the main hyperbolic identity.",
      promptLatex: "\\cosh^2x-\\sinh^2x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031991",
            promptMarkdown: "Expression after substituting definitions.",
            acceptedLatex: [
              "\\left(\\frac{e^x+e^{-x}}2\\right)^2-\\left(\\frac{e^x-e^{-x}}2\\right)^2"
            ],
            hintMarkdown: "Substitute the two definitions."
          },
          {
            id: "00000012-0000-4000-8000-000000031992",
            promptMarkdown: "Simplified value.",
            acceptedLatex: ["1"],
            hintMarkdown: "Use difference of squares and $e^xe^{-x}=1$."
          }
        ]
      },
      hints: [
        "In C10.1 Hyperbolic sine and cosine, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "This identity is the hyperbola analogue of $\\cos^2x+\\sin^2x=1$.",
      solutionLatex: "\\cosh^2x-\\sinh^2x=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ],
      tags: [
        "C10",
        "C10.1",
        "definition",
        "C10.1-D",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C10.1-D: Type the Cartesian equation for the parametrised hyperbola.",
      promptLatex: "x=\\cosh t,\\ y=\\sinh t",
      validation: {
        kind: "latex",
        acceptedLatex: ["x^2-y^2=1"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.1 Hyperbolic sine and cosine, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use $\\cosh^2t-\\sinh^2t=1$.",
      solutionLatex: "x^2-y^2=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ],
      tags: [
        "C10",
        "C10.1",
        "definition",
        "C10.1-D",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.1-H: Type the exponential definition of $\\sinh x$.",
      promptLatex: "\\sinh x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sinh x=\\frac{e^x-e^{-x}}2"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.1 Hyperbolic sine and cosine, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Hyperbolic sine is the odd exponential combination.",
      solutionLatex: "\\sinh x=\\frac{e^x-e^{-x}}2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ],
      tags: [
        "C10",
        "C10.1",
        "theorem",
        "C10.1-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C10.1-H: Enter $\\cosh0$.",
      promptLatex: "\\cosh0",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "In C10.1 Hyperbolic sine and cosine, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$\\cosh0=(1+1)/2=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ],
      tags: [
        "C10",
        "C10.1",
        "theorem",
        "C10.1-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.1-H: Choose the correct parity statement.",
      promptLatex: "\\sinh,\\ \\cosh",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003193-a",
          label: "A",
          bodyMarkdown: "$\\sinh$ is odd and $\\cosh$ is even."
        },
        {
          id: "00000007-0000-4000-8000-000000003193-b",
          label: "B",
          bodyMarkdown: "$\\sinh$ is even and $\\cosh$ is odd."
        },
        {
          id: "00000007-0000-4000-8000-000000003193-c",
          label: "C",
          bodyMarkdown: "Both $\\sinh$ and $\\cosh$ are periodic."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003193-a"]
      },
      hints: [
        "In C10.1 Hyperbolic sine and cosine, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This follows directly from the exponential definitions.",
      solutionLatex: "\\sinh(-x)=-\\sinh x,\\quad \\cosh(-x)=\\cosh x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ],
      tags: [
        "C10",
        "C10.1",
        "theorem",
        "C10.1-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.1-H: Fill the proof of the main hyperbolic identity.",
      promptLatex: "\\cosh^2x-\\sinh^2x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032091",
            promptMarkdown: "Expression after substituting definitions.",
            acceptedLatex: [
              "\\left(\\frac{e^x+e^{-x}}2\\right)^2-\\left(\\frac{e^x-e^{-x}}2\\right)^2"
            ],
            hintMarkdown: "Substitute the two definitions."
          },
          {
            id: "00000012-0000-4000-8000-000000032092",
            promptMarkdown: "Simplified value.",
            acceptedLatex: ["1"],
            hintMarkdown: "Use difference of squares and $e^xe^{-x}=1$."
          }
        ]
      },
      hints: [
        "In C10.1 Hyperbolic sine and cosine, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "This identity is the hyperbola analogue of $\\cos^2x+\\sin^2x=1$.",
      solutionLatex: "\\cosh^2x-\\sinh^2x=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ],
      tags: [
        "C10",
        "C10.1",
        "theorem",
        "C10.1-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C10.1-H: Type the Cartesian equation for the parametrised hyperbola.",
      promptLatex: "x=\\cosh t,\\ y=\\sinh t",
      validation: {
        kind: "latex",
        acceptedLatex: ["x^2-y^2=1"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.1 Hyperbolic sine and cosine, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use $\\cosh^2t-\\sinh^2t=1$.",
      solutionLatex: "x^2-y^2=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ],
      tags: [
        "C10",
        "C10.1",
        "theorem",
        "C10.1-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.1-C: Type the exponential definition of $\\sinh x$.",
      promptLatex: "\\sinh x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sinh x=\\frac{e^x-e^{-x}}2"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.1 Hyperbolic sine and cosine, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Hyperbolic sine is the odd exponential combination.",
      solutionLatex: "\\sinh x=\\frac{e^x-e^{-x}}2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ],
      tags: [
        "C10",
        "C10.1",
        "computation",
        "C10.1-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C10.1-C: Enter $\\cosh0$.",
      promptLatex: "\\cosh0",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "In C10.1 Hyperbolic sine and cosine, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$\\cosh0=(1+1)/2=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ],
      tags: [
        "C10",
        "C10.1",
        "computation",
        "C10.1-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.1-C: Choose the correct parity statement.",
      promptLatex: "\\sinh,\\ \\cosh",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003203-a",
          label: "A",
          bodyMarkdown: "$\\sinh$ is odd and $\\cosh$ is even."
        },
        {
          id: "00000007-0000-4000-8000-000000003203-b",
          label: "B",
          bodyMarkdown: "$\\sinh$ is even and $\\cosh$ is odd."
        },
        {
          id: "00000007-0000-4000-8000-000000003203-c",
          label: "C",
          bodyMarkdown: "Both $\\sinh$ and $\\cosh$ are periodic."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003203-a"]
      },
      hints: [
        "In C10.1 Hyperbolic sine and cosine, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This follows directly from the exponential definitions.",
      solutionLatex: "\\sinh(-x)=-\\sinh x,\\quad \\cosh(-x)=\\cosh x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ],
      tags: [
        "C10",
        "C10.1",
        "computation",
        "C10.1-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.1-C: Fill the proof of the main hyperbolic identity.",
      promptLatex: "\\cosh^2x-\\sinh^2x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032191",
            promptMarkdown: "Expression after substituting definitions.",
            acceptedLatex: [
              "\\left(\\frac{e^x+e^{-x}}2\\right)^2-\\left(\\frac{e^x-e^{-x}}2\\right)^2"
            ],
            hintMarkdown: "Substitute the two definitions."
          },
          {
            id: "00000012-0000-4000-8000-000000032192",
            promptMarkdown: "Simplified value.",
            acceptedLatex: ["1"],
            hintMarkdown: "Use difference of squares and $e^xe^{-x}=1$."
          }
        ]
      },
      hints: [
        "In C10.1 Hyperbolic sine and cosine, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "This identity is the hyperbola analogue of $\\cos^2x+\\sin^2x=1$.",
      solutionLatex: "\\cosh^2x-\\sinh^2x=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ],
      tags: [
        "C10",
        "C10.1",
        "computation",
        "C10.1-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C10.1-C: Type the Cartesian equation for the parametrised hyperbola.",
      promptLatex: "x=\\cosh t,\\ y=\\sinh t",
      validation: {
        kind: "latex",
        acceptedLatex: ["x^2-y^2=1"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.1 Hyperbolic sine and cosine, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use $\\cosh^2t-\\sinh^2t=1$.",
      solutionLatex: "x^2-y^2=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ],
      tags: [
        "C10",
        "C10.1",
        "computation",
        "C10.1-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.2-D: Type the definition of $\\tanh x$.",
      promptLatex: "\\tanh x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\tanh x=\\frac{\\sinh x}{\\cosh x}"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.2 Other hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is the hyperbolic analogue of tangent.",
      solutionLatex: "\\tanh x=\\frac{\\sinh x}{\\cosh x}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ],
      tags: [
        "C10",
        "C10.2",
        "definition",
        "C10.2-D",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C10.2-D: Enter $\\tanh0$.",
      promptLatex: "\\tanh0",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "In C10.2 Other hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$\\tanh0=\\sinh0/\\cosh0=0/1=0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ],
      tags: [
        "C10",
        "C10.2",
        "definition",
        "C10.2-D",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.2-D: Choose the correct graph feature.",
      promptLatex: "\\tanh x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003213-a",
          label: "A",
          bodyMarkdown: "$\\tanh x\\to1$ as $x\\to\\infty$."
        },
        {
          id: "00000007-0000-4000-8000-000000003213-b",
          label: "B",
          bodyMarkdown: "$\\tanh x\\to\\infty$ as $x\\to\\infty$."
        },
        {
          id: "00000007-0000-4000-8000-000000003213-c",
          label: "C",
          bodyMarkdown: "$\\tanh x$ is undefined at $x=0$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003213-a"]
      },
      hints: [
        "In C10.2 Other hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The graph has horizontal asymptote $y=1$.",
      solutionLatex: "\\lim_{x\\to\\infty}\\tanh x=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ],
      tags: [
        "C10",
        "C10.2",
        "definition",
        "C10.2-D",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.2-D: Fill the derivative of $\\tanh x$.",
      promptLatex: "\\frac{d}{dx}\\tanh x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032291",
            promptMarkdown: "Derivative before using the identity.",
            acceptedLatex: ["\\frac{\\cosh^2x-\\sinh^2x}{\\cosh^2x}"],
            hintMarkdown: "Apply the quotient rule to $\\sinh x/\\cosh x$."
          },
          {
            id: "00000012-0000-4000-8000-000000032292",
            promptMarkdown: "Simplified derivative.",
            acceptedLatex: ["\\operatorname{sech}^2x"],
            hintMarkdown: "Use $\\cosh^2x-\\sinh^2x=1$."
          }
        ]
      },
      hints: [
        "In C10.2 Other hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The derivative is always positive.",
      solutionLatex: "\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ],
      tags: [
        "C10",
        "C10.2",
        "definition",
        "C10.2-D",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.2-D: Type the definition of $\\operatorname{sech}x$.",
      promptLatex: "\\operatorname{sech}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\operatorname{sech}x=\\frac1{\\cosh x}"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.2 Other hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is the reciprocal hyperbolic cosine.",
      solutionLatex: "\\operatorname{sech}x=\\frac1{\\cosh x}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ],
      tags: [
        "C10",
        "C10.2",
        "definition",
        "C10.2-D",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.2-C: Type the definition of $\\tanh x$.",
      promptLatex: "\\tanh x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\tanh x=\\frac{\\sinh x}{\\cosh x}"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.2 Other hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is the hyperbolic analogue of tangent.",
      solutionLatex: "\\tanh x=\\frac{\\sinh x}{\\cosh x}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ],
      tags: [
        "C10",
        "C10.2",
        "computation",
        "C10.2-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C10.2-C: Enter $\\tanh0$.",
      promptLatex: "\\tanh0",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "In C10.2 Other hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$\\tanh0=\\sinh0/\\cosh0=0/1=0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ],
      tags: [
        "C10",
        "C10.2",
        "computation",
        "C10.2-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.2-C: Choose the correct graph feature.",
      promptLatex: "\\tanh x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003223-a",
          label: "A",
          bodyMarkdown: "$\\tanh x\\to1$ as $x\\to\\infty$."
        },
        {
          id: "00000007-0000-4000-8000-000000003223-b",
          label: "B",
          bodyMarkdown: "$\\tanh x\\to\\infty$ as $x\\to\\infty$."
        },
        {
          id: "00000007-0000-4000-8000-000000003223-c",
          label: "C",
          bodyMarkdown: "$\\tanh x$ is undefined at $x=0$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003223-a"]
      },
      hints: [
        "In C10.2 Other hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The graph has horizontal asymptote $y=1$.",
      solutionLatex: "\\lim_{x\\to\\infty}\\tanh x=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ],
      tags: [
        "C10",
        "C10.2",
        "computation",
        "C10.2-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.2-C: Fill the derivative of $\\tanh x$.",
      promptLatex: "\\frac{d}{dx}\\tanh x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032391",
            promptMarkdown: "Derivative before using the identity.",
            acceptedLatex: ["\\frac{\\cosh^2x-\\sinh^2x}{\\cosh^2x}"],
            hintMarkdown: "Apply the quotient rule to $\\sinh x/\\cosh x$."
          },
          {
            id: "00000012-0000-4000-8000-000000032392",
            promptMarkdown: "Simplified derivative.",
            acceptedLatex: ["\\operatorname{sech}^2x"],
            hintMarkdown: "Use $\\cosh^2x-\\sinh^2x=1$."
          }
        ]
      },
      hints: [
        "In C10.2 Other hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The derivative is always positive.",
      solutionLatex: "\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ],
      tags: [
        "C10",
        "C10.2",
        "computation",
        "C10.2-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.2-C: Type the definition of $\\operatorname{sech}x$.",
      promptLatex: "\\operatorname{sech}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\operatorname{sech}x=\\frac1{\\cosh x}"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.2 Other hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is the reciprocal hyperbolic cosine.",
      solutionLatex: "\\operatorname{sech}x=\\frac1{\\cosh x}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ],
      tags: [
        "C10",
        "C10.2",
        "computation",
        "C10.2-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C10.3-H: Type the main $\\tanh$/$\\operatorname{sech}$ identity.",
      promptLatex: "\\tanh,\\operatorname{sech}",
      validation: {
        kind: "latex",
        acceptedLatex: ["1-\\tanh^2x=\\operatorname{sech}^2x"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.3 Hyperbolic identities, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Divide $\\cosh^2x-\\sinh^2x=1$ by $\\cosh^2x$.",
      solutionLatex: "1-\\tanh^2x=\\operatorname{sech}^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ],
      tags: [
        "C10",
        "C10.3",
        "theorem",
        "C10.3-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C10.3-H: Enter the value of $\\cosh(2\\sinh^{-1}3)$.",
      promptLatex: "\\cosh(2\\sinh^{-1}3)",
      validation: {
        kind: "numeric",
        expected: 19,
        tolerance: 0.001
      },
      hints: [
        "In C10.3 Hyperbolic identities, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use $\\cosh(2t)=1+2\\sinh^2t$.",
      solutionLatex: "19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ],
      tags: [
        "C10",
        "C10.3",
        "theorem",
        "C10.3-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.3-H: Choose the hyperbolic addition formula.",
      promptLatex: "\\cosh(x+y)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003233-a",
          label: "A",
          bodyMarkdown: "$\\cosh(x+y)=\\cosh x\\cosh y+\\sinh x\\sinh y$."
        },
        {
          id: "00000007-0000-4000-8000-000000003233-b",
          label: "B",
          bodyMarkdown: "$\\cosh(x+y)=\\cosh x\\cosh y-\\sinh x\\sinh y$."
        },
        {
          id: "00000007-0000-4000-8000-000000003233-c",
          label: "C",
          bodyMarkdown: "$\\cosh(x+y)=\\sinh x\\cosh y+\\cosh x\\sinh y$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003233-a"]
      },
      hints: [
        "In C10.3 Hyperbolic identities, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The plus sign differs from the cosine addition formula.",
      solutionLatex: "\\cosh x\\cosh y+\\sinh x\\sinh y",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ],
      tags: [
        "C10",
        "C10.3",
        "theorem",
        "C10.3-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.3-H: Fill the identity proof.",
      promptLatex: "1-\\tanh^2x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032491",
            promptMarkdown: "Rewrite using $\\sinh$ and $\\cosh$.",
            acceptedLatex: ["1-\\frac{\\sinh^2x}{\\cosh^2x}"],
            hintMarkdown: "Use the definition of $\\tanh$."
          },
          {
            id: "00000012-0000-4000-8000-000000032492",
            promptMarkdown: "Single fraction.",
            acceptedLatex: ["\\frac{\\cosh^2x-\\sinh^2x}{\\cosh^2x}"],
            hintMarkdown: "Use a common denominator."
          },
          {
            id: "00000012-0000-4000-8000-000000032493",
            promptMarkdown: "Final identity.",
            acceptedLatex: ["\\operatorname{sech}^2x"],
            hintMarkdown: "Use the main identity and reciprocal definition."
          }
        ]
      },
      hints: [
        "In C10.3 Hyperbolic identities, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This identity is used constantly in C10.",
      solutionLatex: "1-\\tanh^2x=\\operatorname{sech}^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ],
      tags: [
        "C10",
        "C10.3",
        "theorem",
        "C10.3-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.3-H: Type the double-angle identity for $\\sinh(2x)$.",
      promptLatex: "\\sinh(2x)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sinh(2x)=2\\sinh x\\cosh x"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.3 Hyperbolic identities, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Set $y=x$ in the addition formula.",
      solutionLatex: "\\sinh(2x)=2\\sinh x\\cosh x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ],
      tags: [
        "C10",
        "C10.3",
        "theorem",
        "C10.3-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C10.3-C: Type the main $\\tanh$/$\\operatorname{sech}$ identity.",
      promptLatex: "\\tanh,\\operatorname{sech}",
      validation: {
        kind: "latex",
        acceptedLatex: ["1-\\tanh^2x=\\operatorname{sech}^2x"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.3 Hyperbolic identities, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Divide $\\cosh^2x-\\sinh^2x=1$ by $\\cosh^2x$.",
      solutionLatex: "1-\\tanh^2x=\\operatorname{sech}^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ],
      tags: [
        "C10",
        "C10.3",
        "computation",
        "C10.3-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C10.3-C: Enter the value of $\\cosh(2\\sinh^{-1}3)$.",
      promptLatex: "\\cosh(2\\sinh^{-1}3)",
      validation: {
        kind: "numeric",
        expected: 19,
        tolerance: 0.001
      },
      hints: [
        "In C10.3 Hyperbolic identities, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use $\\cosh(2t)=1+2\\sinh^2t$.",
      solutionLatex: "19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ],
      tags: [
        "C10",
        "C10.3",
        "computation",
        "C10.3-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.3-C: Choose the hyperbolic addition formula.",
      promptLatex: "\\cosh(x+y)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003243-a",
          label: "A",
          bodyMarkdown: "$\\cosh(x+y)=\\cosh x\\cosh y+\\sinh x\\sinh y$."
        },
        {
          id: "00000007-0000-4000-8000-000000003243-b",
          label: "B",
          bodyMarkdown: "$\\cosh(x+y)=\\cosh x\\cosh y-\\sinh x\\sinh y$."
        },
        {
          id: "00000007-0000-4000-8000-000000003243-c",
          label: "C",
          bodyMarkdown: "$\\cosh(x+y)=\\sinh x\\cosh y+\\cosh x\\sinh y$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003243-a"]
      },
      hints: [
        "In C10.3 Hyperbolic identities, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The plus sign differs from the cosine addition formula.",
      solutionLatex: "\\cosh x\\cosh y+\\sinh x\\sinh y",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ],
      tags: [
        "C10",
        "C10.3",
        "computation",
        "C10.3-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.3-C: Fill the identity proof.",
      promptLatex: "1-\\tanh^2x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032591",
            promptMarkdown: "Rewrite using $\\sinh$ and $\\cosh$.",
            acceptedLatex: ["1-\\frac{\\sinh^2x}{\\cosh^2x}"],
            hintMarkdown: "Use the definition of $\\tanh$."
          },
          {
            id: "00000012-0000-4000-8000-000000032592",
            promptMarkdown: "Single fraction.",
            acceptedLatex: ["\\frac{\\cosh^2x-\\sinh^2x}{\\cosh^2x}"],
            hintMarkdown: "Use a common denominator."
          },
          {
            id: "00000012-0000-4000-8000-000000032593",
            promptMarkdown: "Final identity.",
            acceptedLatex: ["\\operatorname{sech}^2x"],
            hintMarkdown: "Use the main identity and reciprocal definition."
          }
        ]
      },
      hints: [
        "In C10.3 Hyperbolic identities, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This identity is used constantly in C10.",
      solutionLatex: "1-\\tanh^2x=\\operatorname{sech}^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ],
      tags: [
        "C10",
        "C10.3",
        "computation",
        "C10.3-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.3-C: Type the double-angle identity for $\\sinh(2x)$.",
      promptLatex: "\\sinh(2x)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sinh(2x)=2\\sinh x\\cosh x"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.3 Hyperbolic identities, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Set $y=x$ in the addition formula.",
      solutionLatex: "\\sinh(2x)=2\\sinh x\\cosh x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ],
      tags: [
        "C10",
        "C10.3",
        "computation",
        "C10.3-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.4-H: Type the derivative of $\\tanh x$.",
      promptLatex: "\\tanh x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.4 Hyperbolic derivatives and integrals, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is one of the core derivatives to remember.",
      solutionLatex: "\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ],
      tags: [
        "C10",
        "C10.4",
        "theorem",
        "C10.4-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C10.4-H: Enter $\\int_0^{\\ln3/5}\\sinh(5x)\\,dx$ as a decimal.",
      promptLatex: "\\int_0^{\\ln3/5}\\sinh(5x)\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.4,
        tolerance: 0.001
      },
      hints: [
        "In C10.4 Hyperbolic derivatives and integrals, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use $(1/5)\\cosh(5x)$ and $\\cosh(\\ln3)=5/3$.",
      solutionLatex: "\\frac{2}{5}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ],
      tags: [
        "C10",
        "C10.4",
        "theorem",
        "C10.4-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.4-H: Choose the derivative of $\\operatorname{sech}x$.",
      promptLatex: "\\operatorname{sech}x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003253-a",
          label: "A",
          bodyMarkdown:
            "$\\frac{d}{dx}\\operatorname{sech}x=-\\operatorname{sech}x\\tanh x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003253-b",
          label: "B",
          bodyMarkdown: "$\\frac{d}{dx}\\operatorname{sech}x=\\operatorname{sech}^2x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003253-c",
          label: "C",
          bodyMarkdown: "$\\frac{d}{dx}\\operatorname{sech}x=\\tanh x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003253-a"]
      },
      hints: [
        "In C10.4 Hyperbolic derivatives and integrals, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Differentiate $1/\\cosh x$.",
      solutionLatex: "-\\operatorname{sech}x\\tanh x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ],
      tags: [
        "C10",
        "C10.4",
        "theorem",
        "C10.4-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.4-H: Fill the derivative calculation.",
      promptLatex: "f(x)=\\ln(\\operatorname{sech}(2x))",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032691",
            promptMarkdown: "Derivative of the inside function.",
            acceptedLatex: ["-2\\operatorname{sech}(2x)\\tanh(2x)"],
            hintMarkdown: "Differentiate $\\operatorname{sech}(2x)$."
          },
          {
            id: "00000012-0000-4000-8000-000000032692",
            promptMarkdown: "Log derivative before cancellation.",
            acceptedLatex: [
              "\\frac{-2\\operatorname{sech}(2x)\\tanh(2x)}{\\operatorname{sech}(2x)}"
            ],
            hintMarkdown: "Use $d(\\ln u)/dx=u'/u$."
          },
          {
            id: "00000012-0000-4000-8000-000000032693",
            promptMarkdown: "Final derivative.",
            acceptedLatex: ["-2\\tanh(2x)"],
            hintMarkdown: "Cancel $\\operatorname{sech}(2x)$."
          }
        ]
      },
      hints: [
        "In C10.4 Hyperbolic derivatives and integrals, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This matches Example 10.4.1.",
      solutionLatex: "f'(x)=-2\\tanh(2x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ],
      tags: [
        "C10",
        "C10.4",
        "theorem",
        "C10.4-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.4-H: Type the antiderivative.",
      promptLatex: "\\int\\sinh(5x)\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int\\sinh(5x)\\,dx=\\frac15\\cosh(5x)+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.4 Hyperbolic derivatives and integrals, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Reverse $d(\\cosh u)/du=\\sinh u$ and divide by $5$.",
      solutionLatex: "\\int\\sinh(5x)\\,dx=\\frac15\\cosh(5x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ],
      tags: [
        "C10",
        "C10.4",
        "theorem",
        "C10.4-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.4-C: Type the derivative of $\\tanh x$.",
      promptLatex: "\\tanh x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.4 Hyperbolic derivatives and integrals, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is one of the core derivatives to remember.",
      solutionLatex: "\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ],
      tags: [
        "C10",
        "C10.4",
        "computation",
        "C10.4-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C10.4-C: Enter $\\int_0^{\\ln3/5}\\sinh(5x)\\,dx$ as a decimal.",
      promptLatex: "\\int_0^{\\ln3/5}\\sinh(5x)\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.4,
        tolerance: 0.001
      },
      hints: [
        "In C10.4 Hyperbolic derivatives and integrals, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use $(1/5)\\cosh(5x)$ and $\\cosh(\\ln3)=5/3$.",
      solutionLatex: "\\frac{2}{5}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ],
      tags: [
        "C10",
        "C10.4",
        "computation",
        "C10.4-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.4-C: Choose the derivative of $\\operatorname{sech}x$.",
      promptLatex: "\\operatorname{sech}x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003263-a",
          label: "A",
          bodyMarkdown:
            "$\\frac{d}{dx}\\operatorname{sech}x=-\\operatorname{sech}x\\tanh x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003263-b",
          label: "B",
          bodyMarkdown: "$\\frac{d}{dx}\\operatorname{sech}x=\\operatorname{sech}^2x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003263-c",
          label: "C",
          bodyMarkdown: "$\\frac{d}{dx}\\operatorname{sech}x=\\tanh x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003263-a"]
      },
      hints: [
        "In C10.4 Hyperbolic derivatives and integrals, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Differentiate $1/\\cosh x$.",
      solutionLatex: "-\\operatorname{sech}x\\tanh x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ],
      tags: [
        "C10",
        "C10.4",
        "computation",
        "C10.4-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.4-C: Fill the derivative calculation.",
      promptLatex: "f(x)=\\ln(\\operatorname{sech}(2x))",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032791",
            promptMarkdown: "Derivative of the inside function.",
            acceptedLatex: ["-2\\operatorname{sech}(2x)\\tanh(2x)"],
            hintMarkdown: "Differentiate $\\operatorname{sech}(2x)$."
          },
          {
            id: "00000012-0000-4000-8000-000000032792",
            promptMarkdown: "Log derivative before cancellation.",
            acceptedLatex: [
              "\\frac{-2\\operatorname{sech}(2x)\\tanh(2x)}{\\operatorname{sech}(2x)}"
            ],
            hintMarkdown: "Use $d(\\ln u)/dx=u'/u$."
          },
          {
            id: "00000012-0000-4000-8000-000000032793",
            promptMarkdown: "Final derivative.",
            acceptedLatex: ["-2\\tanh(2x)"],
            hintMarkdown: "Cancel $\\operatorname{sech}(2x)$."
          }
        ]
      },
      hints: [
        "In C10.4 Hyperbolic derivatives and integrals, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This matches Example 10.4.1.",
      solutionLatex: "f'(x)=-2\\tanh(2x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ],
      tags: [
        "C10",
        "C10.4",
        "computation",
        "C10.4-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.4-C: Type the antiderivative.",
      promptLatex: "\\int\\sinh(5x)\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int\\sinh(5x)\\,dx=\\frac15\\cosh(5x)+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.4 Hyperbolic derivatives and integrals, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Reverse $d(\\cosh u)/du=\\sinh u$ and divide by $5$.",
      solutionLatex: "\\int\\sinh(5x)\\,dx=\\frac15\\cosh(5x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ],
      tags: [
        "C10",
        "C10.4",
        "computation",
        "C10.4-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.5-D: Type the logarithmic form of $\\sinh^{-1}x$.",
      promptLatex: "\\sinh^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1})"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.5 Inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This comes from solving $\\sinh y=x$ for $y$.",
      solutionLatex: "\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ],
      tags: [
        "C10",
        "C10.5",
        "definition",
        "C10.5-D",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using explicit calculator operators: use * for multiplication and sqrt() for roots, e.g., sqrt(25 - x^2)"
    },
    {
      id: "00000007-0000-4000-8000-000000003272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C10.5-D: Enter $\\cosh^{-1}(\\cosh(-7))$.",
      promptLatex: "\\cosh^{-1}(\\cosh(-7))",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "In C10.5 Inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "$\\cosh^{-1}$ returns the non-negative restricted-domain value.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ],
      tags: [
        "C10",
        "C10.5",
        "definition",
        "C10.5-D",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.5-D: Choose the correct restriction for inverse cosh.",
      promptLatex: "\\cosh^{-1}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003273-a",
          label: "A",
          bodyMarkdown:
            "$\\cosh^{-1}$ is the inverse of $\\cosh$ restricted to $[0,\\infty)$."
        },
        {
          id: "00000007-0000-4000-8000-000000003273-b",
          label: "B",
          bodyMarkdown: "$\\cosh^{-1}$ is the inverse of $\\cosh$ on all real numbers."
        },
        {
          id: "00000007-0000-4000-8000-000000003273-c",
          label: "C",
          bodyMarkdown: "$\\cosh^{-1}$ has domain $(-1,1)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003273-a"]
      },
      hints: [
        "In C10.5 Inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Without this restriction, $\\cosh$ is not one-to-one.",
      solutionLatex: "\\cosh:[0,\\infty)\\to[1,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ],
      tags: [
        "C10",
        "C10.5",
        "definition",
        "C10.5-D",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.5-D: Fill the derivative derivation.",
      promptLatex: "y=\\sinh^{-1}x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032891",
            promptMarkdown: "Implicit equation.",
            acceptedLatex: ["\\sinh y=x"],
            hintMarkdown: "Apply $\\sinh$ to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000032892",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["\\cosh y\\frac{dy}{dx}=1"],
            hintMarkdown: "Differentiate implicitly."
          },
          {
            id: "00000012-0000-4000-8000-000000032893",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac1{\\sqrt{1+x^2}}"],
            hintMarkdown: "Use $\\cosh^2y=1+\\sinh^2y=1+x^2$."
          }
        ]
      },
      hints: [
        "In C10.5 Inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The positive square root is used because $\\cosh y>0$.",
      solutionLatex: "\\frac{d}{dx}\\sinh^{-1}x=\\frac1{\\sqrt{1+x^2}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ],
      tags: [
        "C10",
        "C10.5",
        "definition",
        "C10.5-D",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.5-D: Type the derivative of $\\tanh^{-1}x$.",
      promptLatex: "\\tanh^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{d}{dx}\\tanh^{-1}x=\\frac1{1-x^2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.5 Inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The domain is $-1<x<1$.",
      solutionLatex: "\\frac{d}{dx}\\tanh^{-1}x=\\frac1{1-x^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ],
      tags: [
        "C10",
        "C10.5",
        "definition",
        "C10.5-D",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.5-H: Type the logarithmic form of $\\sinh^{-1}x$.",
      promptLatex: "\\sinh^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1})"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.5 Inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This comes from solving $\\sinh y=x$ for $y$.",
      solutionLatex: "\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ],
      tags: [
        "C10",
        "C10.5",
        "theorem",
        "C10.5-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using explicit calculator operators: use * for multiplication and sqrt() for roots, e.g., sqrt(25 - x^2)"
    },
    {
      id: "00000007-0000-4000-8000-000000003282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C10.5-H: Enter $\\cosh^{-1}(\\cosh(-7))$.",
      promptLatex: "\\cosh^{-1}(\\cosh(-7))",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "In C10.5 Inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "$\\cosh^{-1}$ returns the non-negative restricted-domain value.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ],
      tags: [
        "C10",
        "C10.5",
        "theorem",
        "C10.5-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.5-H: Choose the correct restriction for inverse cosh.",
      promptLatex: "\\cosh^{-1}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003283-a",
          label: "A",
          bodyMarkdown:
            "$\\cosh^{-1}$ is the inverse of $\\cosh$ restricted to $[0,\\infty)$."
        },
        {
          id: "00000007-0000-4000-8000-000000003283-b",
          label: "B",
          bodyMarkdown: "$\\cosh^{-1}$ is the inverse of $\\cosh$ on all real numbers."
        },
        {
          id: "00000007-0000-4000-8000-000000003283-c",
          label: "C",
          bodyMarkdown: "$\\cosh^{-1}$ has domain $(-1,1)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003283-a"]
      },
      hints: [
        "In C10.5 Inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Without this restriction, $\\cosh$ is not one-to-one.",
      solutionLatex: "\\cosh:[0,\\infty)\\to[1,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ],
      tags: [
        "C10",
        "C10.5",
        "theorem",
        "C10.5-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.5-H: Fill the derivative derivation.",
      promptLatex: "y=\\sinh^{-1}x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032991",
            promptMarkdown: "Implicit equation.",
            acceptedLatex: ["\\sinh y=x"],
            hintMarkdown: "Apply $\\sinh$ to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000032992",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["\\cosh y\\frac{dy}{dx}=1"],
            hintMarkdown: "Differentiate implicitly."
          },
          {
            id: "00000012-0000-4000-8000-000000032993",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac1{\\sqrt{1+x^2}}"],
            hintMarkdown: "Use $\\cosh^2y=1+\\sinh^2y=1+x^2$."
          }
        ]
      },
      hints: [
        "In C10.5 Inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The positive square root is used because $\\cosh y>0$.",
      solutionLatex: "\\frac{d}{dx}\\sinh^{-1}x=\\frac1{\\sqrt{1+x^2}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ],
      tags: [
        "C10",
        "C10.5",
        "theorem",
        "C10.5-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.5-H: Type the derivative of $\\tanh^{-1}x$.",
      promptLatex: "\\tanh^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{d}{dx}\\tanh^{-1}x=\\frac1{1-x^2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.5 Inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The domain is $-1<x<1$.",
      solutionLatex: "\\frac{d}{dx}\\tanh^{-1}x=\\frac1{1-x^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ],
      tags: [
        "C10",
        "C10.5",
        "theorem",
        "C10.5-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.5-C: Type the logarithmic form of $\\sinh^{-1}x$.",
      promptLatex: "\\sinh^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1})"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.5 Inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This comes from solving $\\sinh y=x$ for $y$.",
      solutionLatex: "\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ],
      tags: [
        "C10",
        "C10.5",
        "computation",
        "C10.5-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using explicit calculator operators: use * for multiplication and sqrt() for roots, e.g., sqrt(25 - x^2)"
    },
    {
      id: "00000007-0000-4000-8000-000000003292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C10.5-C: Enter $\\cosh^{-1}(\\cosh(-7))$.",
      promptLatex: "\\cosh^{-1}(\\cosh(-7))",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "In C10.5 Inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "$\\cosh^{-1}$ returns the non-negative restricted-domain value.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ],
      tags: [
        "C10",
        "C10.5",
        "computation",
        "C10.5-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.5-C: Choose the correct restriction for inverse cosh.",
      promptLatex: "\\cosh^{-1}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003293-a",
          label: "A",
          bodyMarkdown:
            "$\\cosh^{-1}$ is the inverse of $\\cosh$ restricted to $[0,\\infty)$."
        },
        {
          id: "00000007-0000-4000-8000-000000003293-b",
          label: "B",
          bodyMarkdown: "$\\cosh^{-1}$ is the inverse of $\\cosh$ on all real numbers."
        },
        {
          id: "00000007-0000-4000-8000-000000003293-c",
          label: "C",
          bodyMarkdown: "$\\cosh^{-1}$ has domain $(-1,1)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003293-a"]
      },
      hints: [
        "In C10.5 Inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Without this restriction, $\\cosh$ is not one-to-one.",
      solutionLatex: "\\cosh:[0,\\infty)\\to[1,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ],
      tags: [
        "C10",
        "C10.5",
        "computation",
        "C10.5-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.5-C: Fill the derivative derivation.",
      promptLatex: "y=\\sinh^{-1}x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000033091",
            promptMarkdown: "Implicit equation.",
            acceptedLatex: ["\\sinh y=x"],
            hintMarkdown: "Apply $\\sinh$ to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000033092",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["\\cosh y\\frac{dy}{dx}=1"],
            hintMarkdown: "Differentiate implicitly."
          },
          {
            id: "00000012-0000-4000-8000-000000033093",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac1{\\sqrt{1+x^2}}"],
            hintMarkdown: "Use $\\cosh^2y=1+\\sinh^2y=1+x^2$."
          }
        ]
      },
      hints: [
        "In C10.5 Inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The positive square root is used because $\\cosh y>0$.",
      solutionLatex: "\\frac{d}{dx}\\sinh^{-1}x=\\frac1{\\sqrt{1+x^2}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ],
      tags: [
        "C10",
        "C10.5",
        "computation",
        "C10.5-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.5-C: Type the derivative of $\\tanh^{-1}x$.",
      promptLatex: "\\tanh^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{d}{dx}\\tanh^{-1}x=\\frac1{1-x^2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.5 Inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The domain is $-1<x<1$.",
      solutionLatex: "\\frac{d}{dx}\\tanh^{-1}x=\\frac1{1-x^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ],
      tags: [
        "C10",
        "C10.5",
        "computation",
        "C10.5-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C10.6-C: Type the inverse-hyperbolic integral for $\\sqrt{x^2+a^2}$.",
      promptLatex: "a>0",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\sinh^{-1}\\left(\\frac xa\\right)+C"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.6 Integration leading to inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is the general form of the $\\sinh^{-1}$ antiderivative.",
      solutionLatex:
        "\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\sinh^{-1}\\left(\\frac xa\\right)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ],
      tags: [
        "C10",
        "C10.6",
        "computation",
        "C10.6-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000003302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C10.6-C: Enter $a$ after completing the square.",
      promptLatex: "x^2-2x+10=(x-1)^2+a^2",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "In C10.6 Integration leading to inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$x^2-2x+10=(x-1)^2+9$, so $a=3$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ],
      tags: [
        "C10",
        "C10.6",
        "computation",
        "C10.6-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.6-C: Choose the matching inverse hyperbolic function.",
      promptLatex: "\\sqrt{x^2+a^2}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003303-a",
          label: "A",
          bodyMarkdown: "$\\int dx/\\sqrt{x^2+a^2}$ leads to $\\sinh^{-1}(x/a)+C$."
        },
        {
          id: "00000007-0000-4000-8000-000000003303-b",
          label: "B",
          bodyMarkdown: "$\\int dx/\\sqrt{x^2+a^2}$ leads to $\\cosh^{-1}(x/a)+C$."
        },
        {
          id: "00000007-0000-4000-8000-000000003303-c",
          label: "C",
          bodyMarkdown: "$\\int dx/\\sqrt{x^2+a^2}$ leads to $\\tanh^{-1}(x/a)+C$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003303-a"]
      },
      hints: [
        "In C10.6 Integration leading to inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The plus sign inside the square root matches $\\sinh^{-1}$.",
      solutionLatex: "\\sinh^{-1}\\left(\\frac xa\\right)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ],
      tags: [
        "C10",
        "C10.6",
        "computation",
        "C10.6-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.6-C: Fill the inverse-hyperbolic setup.",
      promptLatex: "\\int\\frac{dx}{\\sqrt{x^2-2x+10}}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000033191",
            promptMarkdown: "Quadratic rewrite.",
            acceptedLatex: ["(x-1)^2+3^2"],
            hintMarkdown: "Complete the square."
          },
          {
            id: "00000012-0000-4000-8000-000000033192",
            promptMarkdown: "Substitution.",
            acceptedLatex: ["u=x-1"],
            hintMarkdown: "Shift the variable."
          },
          {
            id: "00000012-0000-4000-8000-000000033193",
            promptMarkdown: "Final antiderivative.",
            acceptedLatex: ["\\sinh^{-1}\\left(\\frac{x-1}{3}\\right)+C"],
            hintMarkdown: "Use the $\\sqrt{u^2+a^2}$ formula with $a=3$."
          }
        ]
      },
      hints: [
        "In C10.6 Integration leading to inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is Example 10.6.1(b).",
      solutionLatex: "\\sinh^{-1}\\left(\\frac{x-1}{3}\\right)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ],
      tags: [
        "C10",
        "C10.6",
        "computation",
        "C10.6-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.6-C: Type the antiderivative from Example 10.6.1(a).",
      promptLatex: "\\int\\frac{dx}{\\sqrt{1+9x^2}}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac13\\sinh^{-1}(3x)+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.6 Integration leading to inverse hyperbolic functions, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Factor the square root to match the standard form.",
      solutionLatex: "\\frac13\\sinh^{-1}(3x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ],
      tags: [
        "C10",
        "C10.6",
        "computation",
        "C10.6-C",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C10.7-T: Type the most important hyperbolic identity.",
      promptLatex: "C10\\text{ summary}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x=1"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.7 Hyperbolic formula summary, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This identity drives simplification and inverse calculations.",
      solutionLatex: "\\cosh^2x-\\sinh^2x=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ],
      tags: [
        "C10",
        "C10.7",
        "definition",
        "C10.7-T",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C10.7-T: Enter the slope of $\\tanh x$ at $0$.",
      promptLatex: "\\frac{d}{dx}\\tanh x\\bigg|_{x=0}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "In C10.7 Hyperbolic formula summary, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$\\tanh'0=\\operatorname{sech}^20=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ],
      tags: [
        "C10",
        "C10.7",
        "definition",
        "C10.7-T",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.7-T: Choose the correct formula-priority habit.",
      promptLatex: "C10\\text{ formula priority}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003313-a",
          label: "A",
          bodyMarkdown:
            "Know $\\sinh$, $\\cosh$, their derivatives, $\\tanh$, and $\\cosh^2-\\sinh^2=1$ first."
        },
        {
          id: "00000007-0000-4000-8000-000000003313-b",
          label: "B",
          bodyMarkdown: "Memorise only Maple syntax."
        },
        {
          id: "00000007-0000-4000-8000-000000003313-c",
          label: "C",
          bodyMarkdown: "Treat hyperbolic functions as periodic trig functions."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003313-a"]
      },
      hints: [
        "In C10.7 Hyperbolic formula summary, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The remaining formulas can often be reconstructed.",
      solutionLatex: "\\sinh,\\cosh,\\tanh,\\cosh^2-\\sinh^2=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ],
      tags: [
        "C10",
        "C10.7",
        "definition",
        "C10.7-T",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.7-T: Fill the core formula card.",
      promptLatex: "\\sinh,\\cosh\\text{ formula card}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000033291",
            promptMarkdown: "$\\sinh$ definition.",
            acceptedLatex: ["\\sinh x=\\frac{e^x-e^{-x}}2"],
            hintMarkdown: "Start with the definition of $\\sinh$."
          },
          {
            id: "00000012-0000-4000-8000-000000033292",
            promptMarkdown: "$\\cosh$ definition.",
            acceptedLatex: ["\\cosh x=\\frac{e^x+e^{-x}}2"],
            hintMarkdown: "Then write the definition of $\\cosh$."
          },
          {
            id: "00000012-0000-4000-8000-000000033293",
            promptMarkdown: "$\\sinh$ derivative.",
            acceptedLatex: ["\\frac{d}{dx}\\sinh x=\\cosh x"],
            hintMarkdown: "Add the first derivative rule."
          }
        ]
      },
      hints: [
        "In C10.7 Hyperbolic formula summary, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "These two definitions are the safest starting point.",
      solutionLatex: "\\sinh x=\\frac{e^x-e^{-x}}2,\\quad \\cosh x=\\frac{e^x+e^{-x}}2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ],
      tags: [
        "C10",
        "C10.7",
        "definition",
        "C10.7-T",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C10.7-T: Type the inverse-sinh derivative from the formula summary.",
      promptLatex: "\\sinh^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{d}{dx}\\sinh^{-1}x=\\frac1{\\sqrt{1+x^2}}"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.7 Hyperbolic formula summary, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This formula also underlies a standard integral.",
      solutionLatex: "\\frac{d}{dx}\\sinh^{-1}x=\\frac1{\\sqrt{1+x^2}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ],
      tags: [
        "C10",
        "C10.7",
        "definition",
        "C10.7-T",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using explicit calculator operators: use * for multiplication and sqrt() for roots, e.g., sqrt(25 - x^2)"
    },
    {
      id: "00000007-0000-4000-8000-000000003321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C10.8-A: Type the catenary equation from Theorem 10.8.1.",
      promptLatex: "\\text{catenary}",
      validation: {
        kind: "latex",
        acceptedLatex: ["y=\\frac Hw\\cosh\\left(\\frac{wx}{H}\\right)"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.8 Catenary appendix, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "A coordinate choice sets the vertex height to match this form.",
      solutionLatex: "y=\\frac Hw\\cosh\\left(\\frac{wx}{H}\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ],
      tags: [
        "C10",
        "C10.8",
        "application",
        "C10.8-A",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000003322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C10.8-A: Enter the value of $\\cosh0$, which controls the catenary vertex scale.",
      promptLatex: "\\cosh0",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "In C10.8 Catenary appendix, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "At $x=0$, the catenary has height $H/w$ in the chosen coordinates.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ],
      tags: [
        "C10",
        "C10.8",
        "application",
        "C10.8-A",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C10.8-A: Choose the correct role of the catenary appendix.",
      promptLatex: "f''(x)=\\frac wH\\sqrt{1+(f'(x))^2}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003323-a",
          label: "A",
          bodyMarkdown:
            "The catenary proof uses arc length and force balance to produce a differential equation."
        },
        {
          id: "00000007-0000-4000-8000-000000003323-b",
          label: "B",
          bodyMarkdown:
            "The catenary is assumed to be a parabola and then fitted to data."
        },
        {
          id: "00000007-0000-4000-8000-000000003323-c",
          label: "C",
          bodyMarkdown: "The catenary theorem is a Maple plotting convention."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003323-a"]
      },
      hints: [
        "In C10.8 Catenary appendix, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The differential equation solves to a hyperbolic cosine.",
      solutionLatex: "\\text{force balance and arc length}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ],
      tags: [
        "C10",
        "C10.8",
        "application",
        "C10.8-A",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown: "C10.8-H: Type the catenary equation from Theorem 10.8.1.",
      promptLatex: "\\text{catenary}",
      validation: {
        kind: "latex",
        acceptedLatex: ["y=\\frac Hw\\cosh\\left(\\frac{wx}{H}\\right)"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.8 Catenary appendix, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "A coordinate choice sets the vertex height to match this form.",
      solutionLatex: "y=\\frac Hw\\cosh\\left(\\frac{wx}{H}\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-H"
        }
      ],
      tags: [
        "C10",
        "C10.8",
        "theorem",
        "C10.8-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: true,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000003332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      kind: "numeric",
      difficulty: 3,
      promptMarkdown:
        "C10.8-H: Enter the value of $\\cosh0$, which controls the catenary vertex scale.",
      promptLatex: "\\cosh0",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "In C10.8 Catenary appendix, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "At $x=0$, the catenary has height $H/w$ in the chosen coordinates.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-H"
        }
      ],
      tags: [
        "C10",
        "C10.8",
        "theorem",
        "C10.8-H",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: true,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C10.9-A: Type Maple-style syntax for $\\sinh^{-1}x$.",
      promptLatex: "\\sinh^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\texttt{arcsinh}(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.9 Maple notes, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Maple uses the `arc` prefix for inverse hyperbolic functions.",
      solutionLatex: "\\texttt{arcsinh}(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ],
      tags: [
        "C10",
        "C10.9",
        "application",
        "C10.9-A",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C10.9-A: Enter the number of named hyperbolic functions listed in the Maple notes.",
      promptLatex:
        "\\texttt{sinh},\\texttt{cosh},\\texttt{tanh},\\texttt{csch},\\texttt{sech},\\texttt{coth}",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "In C10.9 Maple notes, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The notes list six direct hyperbolic function names.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ],
      tags: [
        "C10",
        "C10.9",
        "application",
        "C10.9-A",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "C10.9-A: Choose the Maple-note warning about hyperbolic/trig analogy.",
      promptLatex: "\\texttt{int(sech(x),x)}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003343-a",
          label: "A",
          bodyMarkdown:
            "$\\texttt{int}(\\texttt{sech}(x),x)$ returns $\\arctan(\\sinh x)$ in the notes."
        },
        {
          id: "00000007-0000-4000-8000-000000003343-b",
          label: "B",
          bodyMarkdown:
            "$\\texttt{int}(\\texttt{sech}(x),x)$ returns $\\operatorname{sech}^2x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003343-c",
          label: "C",
          bodyMarkdown:
            "$\\texttt{int}(\\texttt{sech}(x),x)$ is not recognised by Maple."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003343-a"]
      },
      hints: [
        "In C10.9 Maple notes, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Not every hyperbolic result follows the naive trig analogy.",
      solutionLatex: "\\arctan(\\sinh x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ],
      tags: [
        "C10",
        "C10.9",
        "application",
        "C10.9-A",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C10.P-Q: Type the C10 mixed-problem checklist.",
      promptLatex: "C10\\text{ checklist}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\text{definitions}\\to\\text{identities}\\to\\text{calculus}\\to\\text{inverse forms}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "In C10.P Problems for Chapter 10, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "This order handles graphs, proofs, derivatives, integrals, and inverse functions.",
      solutionLatex:
        "\\text{definitions}\\to\\text{identities}\\to\\text{calculus}\\to\\text{inverse forms}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "C10.P-Q"
        }
      ],
      tags: [
        "C10",
        "C10.P",
        "computation",
        "C10.P-Q",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown: "C10.P-Q: As a C10 review, enter $\\cosh(2\\sinh^{-1}3)$.",
      promptLatex: "\\cosh(2\\sinh^{-1}3)",
      validation: {
        kind: "numeric",
        expected: 19,
        tolerance: 0.001
      },
      hints: [
        "In C10.P Problems for Chapter 10, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use $\\cosh(2t)=1+2\\sinh^2t$.",
      solutionLatex: "19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "C10.P-Q"
        }
      ],
      tags: [
        "C10",
        "C10.P",
        "computation",
        "C10.P-Q",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C10.P-Q: Choose the safest C10 exam habit.",
      promptLatex: "\\sinh x,\\ \\cosh x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003353-a",
          label: "A",
          bodyMarkdown: "When unsure, rewrite $\\sinh$ and $\\cosh$ using exponentials."
        },
        {
          id: "00000007-0000-4000-8000-000000003353-b",
          label: "B",
          bodyMarkdown:
            "When unsure, assume the exact trig identity with no sign changes."
        },
        {
          id: "00000007-0000-4000-8000-000000003353-c",
          label: "C",
          bodyMarkdown: "When unsure, ignore domains of inverse hyperbolic functions."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003353-a"]
      },
      hints: [
        "In C10.P Problems for Chapter 10, start from the exponential definitions of sinh and cosh, or the identity cosh^2 x - sinh^2 x = 1.",
        "Apply the matching rule - a hyperbolic derivative/integral from the table, or an inverse-hyperbolic logarithmic form.",
        "Simplify to the requested form and check operator names, signs, and inverse domains. Type hyperbolic answers in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The definitions remove ambiguity.",
      solutionLatex: "\\frac{e^x-e^{-x}}2,\\ \\frac{e^x+e^{-x}}2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "C10.P-Q"
        }
      ],
      tags: [
        "C10",
        "C10.P",
        "computation",
        "C10.P-Q",
        "exam-style",
        "authored-c10-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000015",
      title: "C10 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000003181",
        "00000007-0000-4000-8000-000000003182",
        "00000007-0000-4000-8000-000000003183",
        "00000007-0000-4000-8000-000000003184",
        "00000007-0000-4000-8000-000000003185",
        "00000007-0000-4000-8000-000000003191"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10",
          note: "C10"
        }
      ],
      tags: ["C10", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "hyperbolic",
      title: "C10: Hyperbolic Visualiser",
      promptMarkdown:
        "Use the hyperbolic visualiser to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10",
          note: "C10"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "c10-sinh-cosh",
      title: "C10: c10 sinh cosh",
      promptMarkdown:
        "Use the c10 sinh cosh to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10",
          note: "C10"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "c10-other",
      title: "C10: c10 other",
      promptMarkdown:
        "Use the c10 other to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10",
          note: "C10"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "c10-identity",
      title: "C10: c10 identity",
      promptMarkdown:
        "Use the c10 identity to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10",
          note: "C10"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000136",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "c10-derivative",
      title: "C10: c10 derivative",
      promptMarkdown:
        "Use the c10 derivative to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10",
          note: "C10"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000137",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "c10-inverse",
      title: "C10: c10 inverse",
      promptMarkdown:
        "Use the c10 inverse to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10",
          note: "C10"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000138",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "c10-integration",
      title: "C10: c10 integration",
      promptMarkdown:
        "Use the c10 integration to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10",
          note: "C10"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000139",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "c10-comparison",
      title: "C10: c10 comparison",
      promptMarkdown:
        "Use the c10 comparison to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10",
          note: "C10"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000140",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "c10-catenary",
      title: "C10: c10 catenary",
      promptMarkdown:
        "Use the c10 catenary to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10",
          note: "C10"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "maple-sandbox",
      title: "C10: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10",
          note: "C10"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000003181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003181",
      title: "C10.1-D C10 answer help",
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
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003182",
      title: "C10.1-D C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003183",
      title: "C10.1-D C10 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003184",
      title: "C10.1-D C10 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003185",
      title: "C10.1-D C10 answer help",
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
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003191",
      title: "C10.1-H C10 answer help",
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
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003192",
      title: "C10.1-H C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003193",
      title: "C10.1-H C10 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003194",
      title: "C10.1-H C10 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003195",
      title: "C10.1-H C10 answer help",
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
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003201",
      title: "C10.1-C C10 answer help",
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
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003202",
      title: "C10.1-C C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003203",
      title: "C10.1-C C10 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003204",
      title: "C10.1-C C10 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003205",
      title: "C10.1-C C10 answer help",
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
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003211",
      title: "C10.2-D C10 answer help",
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
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003212",
      title: "C10.2-D C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003213",
      title: "C10.2-D C10 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003214",
      title: "C10.2-D C10 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003215",
      title: "C10.2-D C10 answer help",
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
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003221",
      title: "C10.2-C C10 answer help",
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
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003222",
      title: "C10.2-C C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003223",
      title: "C10.2-C C10 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003224",
      title: "C10.2-C C10 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003225",
      title: "C10.2-C C10 answer help",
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
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003231",
      title: "C10.3-H C10 answer help",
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
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003232",
      title: "C10.3-H C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003233",
      title: "C10.3-H C10 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003234",
      title: "C10.3-H C10 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003235",
      title: "C10.3-H C10 answer help",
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
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003241",
      title: "C10.3-C C10 answer help",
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
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003242",
      title: "C10.3-C C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003243",
      title: "C10.3-C C10 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003244",
      title: "C10.3-C C10 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003245",
      title: "C10.3-C C10 answer help",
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
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003251",
      title: "C10.4-H C10 answer help",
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
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003252",
      title: "C10.4-H C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003253",
      title: "C10.4-H C10 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003254",
      title: "C10.4-H C10 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003255",
      title: "C10.4-H C10 answer help",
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
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003261",
      title: "C10.4-C C10 answer help",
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
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003262",
      title: "C10.4-C C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003263",
      title: "C10.4-C C10 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003264",
      title: "C10.4-C C10 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003265",
      title: "C10.4-C C10 answer help",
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
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003271",
      title: "C10.5-D C10 answer help",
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
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003272",
      title: "C10.5-D C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003273",
      title: "C10.5-D C10 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003274",
      title: "C10.5-D C10 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003275",
      title: "C10.5-D C10 answer help",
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
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003281",
      title: "C10.5-H C10 answer help",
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
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003282",
      title: "C10.5-H C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003283",
      title: "C10.5-H C10 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003284",
      title: "C10.5-H C10 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003285",
      title: "C10.5-H C10 answer help",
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
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003291",
      title: "C10.5-C C10 answer help",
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
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003292",
      title: "C10.5-C C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003293",
      title: "C10.5-C C10 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003294",
      title: "C10.5-C C10 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003295",
      title: "C10.5-C C10 answer help",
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
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003301",
      title: "C10.6-C C10 answer help",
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
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003302",
      title: "C10.6-C C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003303",
      title: "C10.6-C C10 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003304",
      title: "C10.6-C C10 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003305",
      title: "C10.6-C C10 answer help",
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
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003311",
      title: "C10.7-T C10 answer help",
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
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003312",
      title: "C10.7-T C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003313",
      title: "C10.7-T C10 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003314",
      title: "C10.7-T C10 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003315",
      title: "C10.7-T C10 answer help",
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
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003321",
      title: "C10.8-A C10 answer help",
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
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003322",
      title: "C10.8-A C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003323",
      title: "C10.8-A C10 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003331",
      title: "C10.8-H C10 answer help",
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
          sectionCode: "C10.8",
          note: "C10.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003332",
      title: "C10.8-H C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003341",
      title: "C10.9-A C10 answer help",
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
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003342",
      title: "C10.9-A C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003343",
      title: "C10.9-A C10 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003351",
      title: "C10.P-Q C10 answer help",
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
          sectionCode: "C10.P",
          note: "C10.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003352",
      title: "C10.P-Q C10 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "C10.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003353",
      title: "C10.P-Q C10 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "C10.P-Q"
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
    id: "00000008-0000-4000-8000-000000000015",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c10-boss",
    title: "C10 Boss Fight: Hyperbolic Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000015",
    questionIds: [
      "00000007-0000-4000-8000-000000003181",
      "00000007-0000-4000-8000-000000003182",
      "00000007-0000-4000-8000-000000003183",
      "00000007-0000-4000-8000-000000003185",
      "00000007-0000-4000-8000-000000003191",
      "00000007-0000-4000-8000-000000003192",
      "00000007-0000-4000-8000-000000003193",
      "00000007-0000-4000-8000-000000003195",
      "00000007-0000-4000-8000-000000003201",
      "00000007-0000-4000-8000-000000003202"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: [],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C10",
        note: "C10"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C10.1-D#319",
      code: "C10.1-D",
      chapterCode: "C10",
      sectionCode: "C10.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003181",
        "00000007-0000-4000-8000-000000003182",
        "00000007-0000-4000-8000-000000003183",
        "00000007-0000-4000-8000-000000003184",
        "00000007-0000-4000-8000-000000003185"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c10-sinh-cosh",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003181",
        "00000007-0000-4000-8000-000000003182",
        "00000007-0000-4000-8000-000000003183",
        "00000007-0000-4000-8000-000000003185"
      ]
    },
    {
      leafKey: "C10.1-H#320",
      code: "C10.1-H",
      chapterCode: "C10",
      sectionCode: "C10.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003191",
        "00000007-0000-4000-8000-000000003192",
        "00000007-0000-4000-8000-000000003193",
        "00000007-0000-4000-8000-000000003194",
        "00000007-0000-4000-8000-000000003195"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c10-sinh-cosh",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003191",
        "00000007-0000-4000-8000-000000003192",
        "00000007-0000-4000-8000-000000003193",
        "00000007-0000-4000-8000-000000003195"
      ]
    },
    {
      leafKey: "C10.1-C#321",
      code: "C10.1-C",
      chapterCode: "C10",
      sectionCode: "C10.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003201",
        "00000007-0000-4000-8000-000000003202",
        "00000007-0000-4000-8000-000000003203",
        "00000007-0000-4000-8000-000000003204",
        "00000007-0000-4000-8000-000000003205"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c10-sinh-cosh",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003201",
        "00000007-0000-4000-8000-000000003202",
        "00000007-0000-4000-8000-000000003203",
        "00000007-0000-4000-8000-000000003205"
      ]
    },
    {
      leafKey: "C10.2-D#322",
      code: "C10.2-D",
      chapterCode: "C10",
      sectionCode: "C10.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003211",
        "00000007-0000-4000-8000-000000003212",
        "00000007-0000-4000-8000-000000003213",
        "00000007-0000-4000-8000-000000003214",
        "00000007-0000-4000-8000-000000003215"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c10-other",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003211",
        "00000007-0000-4000-8000-000000003212",
        "00000007-0000-4000-8000-000000003213",
        "00000007-0000-4000-8000-000000003215"
      ]
    },
    {
      leafKey: "C10.2-C#323",
      code: "C10.2-C",
      chapterCode: "C10",
      sectionCode: "C10.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003221",
        "00000007-0000-4000-8000-000000003222",
        "00000007-0000-4000-8000-000000003223",
        "00000007-0000-4000-8000-000000003224",
        "00000007-0000-4000-8000-000000003225"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c10-other",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003221",
        "00000007-0000-4000-8000-000000003222",
        "00000007-0000-4000-8000-000000003223",
        "00000007-0000-4000-8000-000000003225"
      ]
    },
    {
      leafKey: "C10.3-H#324",
      code: "C10.3-H",
      chapterCode: "C10",
      sectionCode: "C10.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003231",
        "00000007-0000-4000-8000-000000003232",
        "00000007-0000-4000-8000-000000003233",
        "00000007-0000-4000-8000-000000003234",
        "00000007-0000-4000-8000-000000003235"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c10-identity",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003231",
        "00000007-0000-4000-8000-000000003232",
        "00000007-0000-4000-8000-000000003233",
        "00000007-0000-4000-8000-000000003235"
      ]
    },
    {
      leafKey: "C10.3-C#325",
      code: "C10.3-C",
      chapterCode: "C10",
      sectionCode: "C10.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003241",
        "00000007-0000-4000-8000-000000003242",
        "00000007-0000-4000-8000-000000003243",
        "00000007-0000-4000-8000-000000003244",
        "00000007-0000-4000-8000-000000003245"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c10-identity",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003241",
        "00000007-0000-4000-8000-000000003242",
        "00000007-0000-4000-8000-000000003243",
        "00000007-0000-4000-8000-000000003245"
      ]
    },
    {
      leafKey: "C10.4-H#326",
      code: "C10.4-H",
      chapterCode: "C10",
      sectionCode: "C10.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003251",
        "00000007-0000-4000-8000-000000003252",
        "00000007-0000-4000-8000-000000003253",
        "00000007-0000-4000-8000-000000003254",
        "00000007-0000-4000-8000-000000003255"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c10-derivative",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003251",
        "00000007-0000-4000-8000-000000003252",
        "00000007-0000-4000-8000-000000003253",
        "00000007-0000-4000-8000-000000003255"
      ]
    },
    {
      leafKey: "C10.4-C#327",
      code: "C10.4-C",
      chapterCode: "C10",
      sectionCode: "C10.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003261",
        "00000007-0000-4000-8000-000000003262",
        "00000007-0000-4000-8000-000000003263",
        "00000007-0000-4000-8000-000000003264",
        "00000007-0000-4000-8000-000000003265"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c10-derivative",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003261",
        "00000007-0000-4000-8000-000000003262",
        "00000007-0000-4000-8000-000000003263",
        "00000007-0000-4000-8000-000000003265"
      ]
    },
    {
      leafKey: "C10.5-D#328",
      code: "C10.5-D",
      chapterCode: "C10",
      sectionCode: "C10.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003271",
        "00000007-0000-4000-8000-000000003272",
        "00000007-0000-4000-8000-000000003273",
        "00000007-0000-4000-8000-000000003274",
        "00000007-0000-4000-8000-000000003275"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c10-inverse",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003271",
        "00000007-0000-4000-8000-000000003272",
        "00000007-0000-4000-8000-000000003273",
        "00000007-0000-4000-8000-000000003275"
      ]
    },
    {
      leafKey: "C10.5-H#329",
      code: "C10.5-H",
      chapterCode: "C10",
      sectionCode: "C10.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003281",
        "00000007-0000-4000-8000-000000003282",
        "00000007-0000-4000-8000-000000003283",
        "00000007-0000-4000-8000-000000003284",
        "00000007-0000-4000-8000-000000003285"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c10-inverse",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003281",
        "00000007-0000-4000-8000-000000003282",
        "00000007-0000-4000-8000-000000003283",
        "00000007-0000-4000-8000-000000003285"
      ]
    },
    {
      leafKey: "C10.5-C#330",
      code: "C10.5-C",
      chapterCode: "C10",
      sectionCode: "C10.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003291",
        "00000007-0000-4000-8000-000000003292",
        "00000007-0000-4000-8000-000000003293",
        "00000007-0000-4000-8000-000000003294",
        "00000007-0000-4000-8000-000000003295"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c10-inverse",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003291",
        "00000007-0000-4000-8000-000000003292",
        "00000007-0000-4000-8000-000000003293",
        "00000007-0000-4000-8000-000000003295"
      ]
    },
    {
      leafKey: "C10.6-C#331",
      code: "C10.6-C",
      chapterCode: "C10",
      sectionCode: "C10.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003301",
        "00000007-0000-4000-8000-000000003302",
        "00000007-0000-4000-8000-000000003303",
        "00000007-0000-4000-8000-000000003304",
        "00000007-0000-4000-8000-000000003305"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c10-integration",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003301",
        "00000007-0000-4000-8000-000000003302",
        "00000007-0000-4000-8000-000000003303",
        "00000007-0000-4000-8000-000000003305"
      ]
    },
    {
      leafKey: "C10.7-T#332",
      code: "C10.7-T",
      chapterCode: "C10",
      sectionCode: "C10.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003311",
        "00000007-0000-4000-8000-000000003312",
        "00000007-0000-4000-8000-000000003313",
        "00000007-0000-4000-8000-000000003314",
        "00000007-0000-4000-8000-000000003315"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c10-comparison",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003311",
        "00000007-0000-4000-8000-000000003312",
        "00000007-0000-4000-8000-000000003313",
        "00000007-0000-4000-8000-000000003315"
      ]
    },
    {
      leafKey: "C10.8-A#333",
      code: "C10.8-A",
      chapterCode: "C10",
      sectionCode: "C10.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003321",
        "00000007-0000-4000-8000-000000003322",
        "00000007-0000-4000-8000-000000003323"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "c10-catenary",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003321",
        "00000007-0000-4000-8000-000000003322",
        "00000007-0000-4000-8000-000000003323"
      ]
    },
    {
      leafKey: "C10.8-H#334",
      code: "C10.8-H",
      chapterCode: "C10",
      sectionCode: "C10.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003331",
        "00000007-0000-4000-8000-000000003332"
      ],
      questionKinds: ["free-form-latex", "numeric"],
      questionCount: 2,
      widgetKey: "c10-catenary",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 2,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003331",
        "00000007-0000-4000-8000-000000003332"
      ]
    },
    {
      leafKey: "C10.9-A#335",
      code: "C10.9-A",
      chapterCode: "C10",
      sectionCode: "C10.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003341",
        "00000007-0000-4000-8000-000000003342",
        "00000007-0000-4000-8000-000000003343"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003341",
        "00000007-0000-4000-8000-000000003342",
        "00000007-0000-4000-8000-000000003343"
      ]
    },
    {
      leafKey: "C10.P-Q#336",
      code: "C10.P-Q",
      chapterCode: "C10",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003351",
        "00000007-0000-4000-8000-000000003352",
        "00000007-0000-4000-8000-000000003353"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003351",
        "00000007-0000-4000-8000-000000003352",
        "00000007-0000-4000-8000-000000003353"
      ]
    }
  ]
};
