import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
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
  topic: {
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
  subLessons: [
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
    }
  ],
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C9.1-T",
      title: "Topic: power laws and logarithm laws as calculus prerequisites",
      order: 304,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003031",
        "00000007-0000-4000-8000-000000003032",
        "00000007-0000-4000-8000-000000003033",
        "00000007-0000-4000-8000-000000003034",
        "00000007-0000-4000-8000-000000003035"
      ],
      lessonMarkdown:
        "What this means:\nA logarithm is a structural tool. Its whole job is to decouple a calculation that is too big to handle in one piece. It takes a number locked up as a power and tells you the exponent that built it.\n\nThat is why the laws look the way they do. A logarithm trades a hard operation for an easy one: multiplication becomes addition, $\\log_b(xy)=\\log_bx+\\log_by$, and a power becomes a plain multiplier, $\\log_b(x^r)=r\\log_bx$. The anchors $\\log_b1=0$ and $\\log_bb=1$ just fix the scale.\n\nThink of decibels: sound intensities span a brutal range, so they are read on a log scale where each step is an addition instead of a multiplication.\n\nFor $b>0$ and rational $p/q$ with $q>0$, the notes start from\n\n$$b^{p/q}=\\sqrt[q]{b^p}.$$\n\nThis early definition only handles exponents that are rational; the later sections rebuild it for every real exponent. In the Maple terminal you write the natural log as `ln(x)`, and any other base with the bracketed form `log[b](x)`.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C9.2-D",
      title:
        "Definitions: natural logarithm via integral/area viewpoint where introduced",
      order: 305,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003041",
        "00000007-0000-4000-8000-000000003042",
        "00000007-0000-4000-8000-000000003043",
        "00000007-0000-4000-8000-000000003044",
        "00000007-0000-4000-8000-000000003045"
      ],
      lessonMarkdown:
        "What this means:\nThe natural logarithm reverse-engineers continuous growth. It asks one question: how much time exactly did it take for this system to reach this specific size?\n\nC9 pins that idea down rigorously, defining $\\ln$ not by a guess but by an accumulated area:\n\n$$\\ln x=\\int_1^x\\frac1t\\,dt,\\qquad x>0.$$\n\nStart the clock at size $1$. For a target $x>1$ you accumulate area under $y=1/t$, banking positive elapsed time. For a target $0<x<1$ you run the interval backward, so the value is negative, meaning the system was smaller than $1$ in the past.\n\nThis is exactly how a continuously decaying quantity works: $\\ln$ back-calculates the time at which it reached a given level. The domain is every positive size $(0,\\infty)$, and the range is all real time. In the Maple terminal this function is `ln(x)`.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000306",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C9.2-H",
      title:
        "Theorem/proposition family: natural logarithm function properties, logarithm laws, monotonicity, derivative, ...",
      order: 306,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003051",
        "00000007-0000-4000-8000-000000003052",
        "00000007-0000-4000-8000-000000003053",
        "00000007-0000-4000-8000-000000003054",
        "00000007-0000-4000-8000-000000003055"
      ],
      lessonMarkdown:
        "What this means:\nBy FTC I, $\\ln x$ is differentiable on $(0,\\infty)$ and\n\n$$\\frac{d}{dx}\\ln x=\\frac1x.$$\n\nThe function is increasing, satisfies $\\ln x<0$ for $0<x<1$, $\\ln1=0$, and $\\ln x>0$ for $x>1$. It obeys the logarithm laws $\\ln(xy)=\\ln x+\\ln y$, $\\ln(x/y)=\\ln x-\\ln y$, and $\\ln(x^r)=r\\ln x$ for rational $r$. The number $e$ is defined by the unique solution of $\\ln e=1$.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000307",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C9.2-C",
      title:
        "Worked examples: simplify logarithms and differentiate/integrate ln-related expressions",
      order: 307,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003061",
        "00000007-0000-4000-8000-000000003062",
        "00000007-0000-4000-8000-000000003063",
        "00000007-0000-4000-8000-000000003064",
        "00000007-0000-4000-8000-000000003065"
      ],
      lessonMarkdown:
        "What this means:\nLogarithm computations combine the derivative $d(\\ln x)/dx=1/x$ with the chain rule. For a positive differentiable function $g$,\n\n$$\\frac{d}{dx}\\ln(g(x))=\\frac{g'(x)}{g(x)}.$$\n\nLog laws are also used to simplify before differentiating, especially products, quotients, and powers.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000308",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C9.3-D",
      title: "Definitions: exponential as inverse of ln",
      order: 308,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003071",
        "00000007-0000-4000-8000-000000003072",
        "00000007-0000-4000-8000-000000003073",
        "00000007-0000-4000-8000-000000003074",
        "00000007-0000-4000-8000-000000003075"
      ],
      lessonMarkdown:
        "What this means:\nAn exponential function is a continuous feedback loop. The bigger the system gets, the faster it grows, and that faster growth makes it bigger still. The loop never breaks.\n\nIf $\\ln$ runs that loop backward, asking how much time a size took, then the exponential runs it forward, asking what size a given amount of time produces. So $\\exp$ is defined as the exact inverse of $\\ln$:\n\n$$\\exp:\\mathbb R\\to(0,\\infty),\\qquad \\exp(\\ln x)=x,\\qquad \\ln(\\exp x)=x.$$\n\nFeed it elapsed time, get back system size. Graphically you just reflect $y=\\ln x$ across the line $y=x$.\n\nHere is the single most important Maple rule of this chapter. Never type `e^x` in the terminal. The engine does not treat `e` as the growth constant; it will misread it. You must always call the function explicitly as `exp(x)`. That command is the continuous feedback loop itself.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000309",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C9.3-H",
      title:
        "Theorem/proposition family: exponential function properties, inverse relation with ln, derivative/integral, a...",
      order: 309,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003081",
        "00000007-0000-4000-8000-000000003082",
        "00000007-0000-4000-8000-000000003083",
        "00000007-0000-4000-8000-000000003084",
        "00000007-0000-4000-8000-000000003085"
      ],
      lessonMarkdown:
        "What this means:\nThe exponential function satisfies $\\exp0=1$, $\\exp1=e$, $\\exp x\\to\\infty$ as $x\\to\\infty$, and $\\exp x\\to0$ as $x\\to-\\infty$. Differentiating $\\ln(\\exp x)=x$ gives\n\n$$\\frac{d}{dx}\\exp x=\\exp x.$$\n\nThe addition law $\\exp(x+y)=\\exp x\\exp y$ follows from the logarithm product law.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000310",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C9.3-C",
      title: "Worked examples: differentiate and integrate exponentials",
      order: 310,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003091",
        "00000007-0000-4000-8000-000000003092",
        "00000007-0000-4000-8000-000000003093",
        "00000007-0000-4000-8000-000000003094",
        "00000007-0000-4000-8000-000000003095"
      ],
      lessonMarkdown:
        "What this means:\nOnce $\\exp x=e^x$, exponential differentiation and integration become direct. The derivative of $e^{kx}$ is $ke^{kx}$, and the antiderivative is $e^{kx}/k+C$ for $k\\ne0$. Always check whether a constant multiplier belongs inside or outside the exponent.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C9.4-D",
      title:
        "Definitions: exponentials and logarithms with other bases, including irrational powers and log...",
      order: 311,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003101",
        "00000007-0000-4000-8000-000000003102",
        "00000007-0000-4000-8000-000000003103",
        "00000007-0000-4000-8000-000000003104",
        "00000007-0000-4000-8000-000000003105"
      ],
      lessonMarkdown:
        "What this means:\nBase $e$ is the perfect 1:1 mechanical gear ratio of continuous growth. Every other base is just that same engine running through a fixed gearbox.\n\nThat is what this definition says. For any positive base $b$, a real power is built by routing $e$ through a gear factor of $\\ln b$:\n\n$$b^x=e^{x\\ln b}.$$\n\nA base larger than $e$ is geared up, a base smaller than $e$ is geared down, but the underlying motor is always the same continuous loop. This is also what finally lets irrational exponents make sense, since $e^{x\\ln b}$ is defined for every real $x$.\n\nReverse it and $\\log_bx$ is the inverse of $b^x$. In the Maple terminal you still never write `e^x`: you write the motor as `exp(x)`, and a different base as the bracketed `log[b](x)`, like `log[2](x)` for a binary scale.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C9.4-H",
      title:
        "Theorem/proposition family: a^x and log_a(x) definitions, laws, change of base, and differentiation rules",
      order: 312,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003111",
        "00000007-0000-4000-8000-000000003112",
        "00000007-0000-4000-8000-000000003113",
        "00000007-0000-4000-8000-000000003114",
        "00000007-0000-4000-8000-000000003115"
      ],
      lessonMarkdown:
        "What this means:\nThe change-of-base formula is\n\n$$\\log_bx=\\frac{\\ln x}{\\ln b}.$$\n\nTogether with $b^x=e^{x\\ln b}$, this gives the derivative rules\n\n$$\\frac{d}{dx}b^x=(\\ln b)b^x,\\qquad \\frac{d}{dx}\\log_bx=\\frac1{x\\ln b}.$$\n\nThese formulas are valid for $b>0$ and $b\\ne1$ where required.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C9.4-C",
      title:
        "Worked examples: change base and differentiate other-base exponential/log functions",
      order: 313,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003121",
        "00000007-0000-4000-8000-000000003122",
        "00000007-0000-4000-8000-000000003123",
        "00000007-0000-4000-8000-000000003124",
        "00000007-0000-4000-8000-000000003125"
      ],
      lessonMarkdown:
        "What this means:\nOther-base logarithms are best handled by converting to $\\ln$. For example,\n\n$$\\log_2x=\\frac{\\ln x}{\\ln2},$$\n\nso\n\n$$\\frac{d}{dx}\\log_2x=\\frac1{x\\ln2}.$$\n\nThis avoids memorising separate rules for each base.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C9.5-C",
      title: "Worked examples: integrate forms leading to ln|u|",
      order: 314,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003131",
        "00000007-0000-4000-8000-000000003132",
        "00000007-0000-4000-8000-000000003133",
        "00000007-0000-4000-8000-000000003134",
        "00000007-0000-4000-8000-000000003135"
      ],
      lessonMarkdown:
        "What this means:\nWhenever you accumulate a rate that is itself a fraction of the current level, the natural log shows up as the answer. That single pattern is the logarithmic integral rule:\n\n$$\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C,$$\n\nvalid as long as $f$ never hits zero on the interval. The trigger to recognise is simple. If the numerator is exactly the derivative of the denominator, the integral collapses straight to a log.\n\nThe absolute value bars are not optional. They exist because $\\ln$ only accepts positive inputs, while $d(\\ln|x|)/dx=1/x$ holds on either side of zero, so $\\ln|f(x)|$ keeps the rule alive even where $f$ runs negative.\n\nThe notes squeeze two classic results out of this: $\\int\\tan x\\,dx=-\\ln|\\cos x|+C$ and $\\int\\sec x\\,dx=\\ln|\\sec x+\\tan x|+C$. In the Maple terminal you confirm these with `int(tan(x), x)`, and the engine returns the same log form.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C9.6-C",
      title:
        "Worked examples: use logs to differentiate products, quotients, powers, and variable-base/variable...",
      order: 315,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003141",
        "00000007-0000-4000-8000-000000003142",
        "00000007-0000-4000-8000-000000003143",
        "00000007-0000-4000-8000-000000003144",
        "00000007-0000-4000-8000-000000003145"
      ],
      lessonMarkdown:
        "What this means:\nWhen a system is crushed under the weight of massive nested products and exponents, a standard derivative will fail or take forever. Logarithmic differentiation is a structural wrecking ball.\n\nThe move is to swing the `ln` hammer at the whole equation first. Taking $\\ln$ of both sides violently shatters the multiplication gears into simple addition strings, and drops every exponent down into a plain multiplier. Only then do you differentiate.\n\nThe routine is fixed. Assume $y>0$, take $\\ln y$, flatten it with the log laws, differentiate implicitly, and remember the left side becomes $\\frac1y\\frac{dy}{dx}$. Finally multiply through by $y$ to free $\\frac{dy}{dx}$.\n\nThe positivity assumption matters because $\\ln$ rejects negative inputs. In the Maple terminal you mirror it: form `ln(y(x))`, run `diff(..., x)`, and keep track of that $1/y$ factor the chain rule produces.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000316",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C9.7-A",
      title: "Application: indeterminate forms with powers",
      order: 316,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003151",
        "00000007-0000-4000-8000-000000003152",
        "00000007-0000-4000-8000-000000003153",
        "00000007-0000-4000-8000-000000003154",
        "00000007-0000-4000-8000-000000003155"
      ],
      lessonMarkdown:
        "What this means:\nIndeterminate powers are mechanical paradoxes. In a $0^0$, $1^\\infty$, or $\\infty^0$ form, the base is trying to crush the system to zero while the exponent is trying to blow it up to infinity. You cannot call that drag race mid-air.\n\nSo you use the natural log as a physical winch. Taking logs hauls the floating exponent down to ground level, where it becomes an ordinary multiplier:\n\n$$a(x)^{b(x)}=\\exp(b(x)\\ln a(x)).$$\n\nNow $b(x)\\ln a(x)$ is a standard product limit. Rearrange it into a $0/0$ or $\\infty/\\infty$ fraction and L'Hopital's rule applies. Critically, the winch only moved the exponent for inspection. The exponent's limit is not the answer. You must re-exponentiate at the end, wrapping the result back in $\\exp$.\n\nIn the Maple terminal the whole winch-and-rehoist sequence is `limit(exp(ln(f(x))), x = a)`.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000317",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C9.7-C",
      title: "Worked examples: evaluate indeterminate power limits",
      order: 317,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003161",
        "00000007-0000-4000-8000-000000003162",
        "00000007-0000-4000-8000-000000003163",
        "00000007-0000-4000-8000-000000003164",
        "00000007-0000-4000-8000-000000003165"
      ],
      lessonMarkdown:
        "What this means:\nThe notes' model example evaluates $\\lim_{x\\to0^+}x^{2x}$. Taking logs gives $2x\\ln x=\\ln x/(1/(2x))$, an $\\infty/\\infty$ form after signs are considered. L'Hopital's rule reduces the exponent limit to $\\lim_{x\\to0^+}(-2x)=0$, so the original limit is $e^0=1$.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000318",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C9.P-Q",
      title:
        "Practice categories: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiat...",
      order: 318,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003171",
        "00000007-0000-4000-8000-000000003172",
        "00000007-0000-4000-8000-000000003173",
        "00000007-0000-4000-8000-000000003174",
        "00000007-0000-4000-8000-000000003175"
      ],
      lessonMarkdown:
        "What this means:\nThis is the master transcendental diagnostics terminal. The Chapter 9 problem set wires every system together: log laws, the rigorous $\\ln$ and $\\exp$ definitions, derivatives and integrals of logs and exponentials, other bases, logarithmic differentiation, and indeterminate power limits.\n\nThe terminal engine is unforgiving with transcendental syntax, so three habits keep the algebraic state clean. Always deploy the `exp()` command and never the broken `e^x`. Swing the `ln` wrecking ball to dismantle any product, quotient, or nested power before differentiating. And winch indeterminate powers down with `limit(exp(ln(...)))`, remembering to re-exponentiate.\n\nThe exam reflex underneath all of it is one rewrite: whenever a base or exponent gets complicated, convert everything back to `ln` and `exp` first. Once a problem is in those two functions, it becomes a standard differentiate, integrate, or limit task.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      inventoryCode: "C9.1-T",
      kind: "definition",
      title: "C9.1 Powers And Logarithm Laws",
      bodyMarkdown:
        "What this means:\nA logarithm is a structural tool. Its whole job is to decouple a calculation that is too big to handle in one piece. It takes a number locked up as a power and tells you the exponent that built it.\n\nThat is why the laws look the way they do. A logarithm trades a hard operation for an easy one: multiplication becomes addition, $\\log_b(xy)=\\log_bx+\\log_by$, and a power becomes a plain multiplier, $\\log_b(x^r)=r\\log_bx$. The anchors $\\log_b1=0$ and $\\log_bb=1$ just fix the scale.\n\nThink of decibels: sound intensities span a brutal range, so they are read on a log scale where each step is an addition instead of a multiplication.\n\nFor $b>0$ and rational $p/q$ with $q>0$, the notes start from\n\n$$b^{p/q}=\\sqrt[q]{b^p}.$$\n\nThis early definition only handles exponents that are rational; the later sections rebuild it for every real exponent. In the Maple terminal you write the natural log as `ln(x)`, and any other base with the bracketed form `log[b](x)`.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA logarithm is an exponent-detector: hand it a number and it tells you what power built it. Its real superpower is turning hard jobs into easy ones, so multiplying becomes adding and raising to a power becomes a plain multiply: $$\\log_b(xy)=\\log_bx+\\log_by,\\qquad \\log_b(x^r)=r\\log_bx.$$ Two anchors fix the scale: $\\log_b 1=0$ and $\\log_b b=1$. At this early stage powers only make sense for fractions, via $b^{p/q}=\\sqrt[q]{b^p}$.\n\nWhy this matters:\nIt collapses brutal multiplications into gentle additions, which is why huge ranges (like decibels) are read on a log scale.",
      bodyLatex: "\\log_b(xy)=\\log_bx+\\log_by,\\qquad \\log_b(x^r)=r\\log_bx",
      visualDirective:
        "Slide the input magnitude across many orders of magnitude. Watch the raw linear readout blow off the chart, while the logarithmic readout beside it compresses every multiplicative jump into an even, evenly-spaced addition ladder.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c9-powers-logs",
      questionIds: [
        "00000007-0000-4000-8000-000000003031",
        "00000007-0000-4000-8000-000000003032",
        "00000007-0000-4000-8000-000000003033",
        "00000007-0000-4000-8000-000000003034",
        "00000007-0000-4000-8000-000000003035"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      inventoryCode: "C9.2-D",
      kind: "definition",
      title: "C9.2 Natural Logarithm Definition",
      bodyMarkdown:
        "What this means:\nThe natural logarithm reverse-engineers continuous growth. It asks one question: how much time exactly did it take for this system to reach this specific size?\n\nC9 pins that idea down rigorously, defining $\\ln$ not by a guess but by an accumulated area:\n\n$$\\ln x=\\int_1^x\\frac1t\\,dt,\\qquad x>0.$$\n\nStart the clock at size $1$. For a target $x>1$ you accumulate area under $y=1/t$, banking positive elapsed time. For a target $0<x<1$ you run the interval backward, so the value is negative, meaning the system was smaller than $1$ in the past.\n\nThis is exactly how a continuously decaying quantity works: $\\ln$ back-calculates the time at which it reached a given level. The domain is every positive size $(0,\\infty)$, and the range is all real time. In the Maple terminal this function is `ln(x)`.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThe natural log answers 'how long did it take to grow this big?' Instead of guessing, this chapter pins it down as an accumulated area under the curve $y=\\frac{1}{t}$, starting the clock at size $1$: $$\\ln x=\\int_1^x\\frac{1}{t}\\,dt,\\qquad x>0.$$ Grow past $1$ and you bank positive area (positive time); for $0<x<1$ you run the interval backward, so the value comes out negative. For example the area from $1$ to $2$ gives $\\ln 2\\approx 0.693$.\n\nWhy this matters:\nDefining $\\ln$ as an integral makes it rigorous and instantly gives its derivative $\\frac{1}{x}$, the gateway to all of exponential calculus.",
      bodyLatex: "\\ln x=\\int_1^x\\frac1t\\,dt",
      visualDirective:
        "Drag the target-size marker $x$ along the positive axis. Watch the shaded region under $y=1/t$ grow as the timestamp readout climbs, then flip negative and shade backward as you pull $x$ below $1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c9-natural-log",
      questionIds: [
        "00000007-0000-4000-8000-000000003041",
        "00000007-0000-4000-8000-000000003042",
        "00000007-0000-4000-8000-000000003043",
        "00000007-0000-4000-8000-000000003044",
        "00000007-0000-4000-8000-000000003045"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000306",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      inventoryCode: "C9.2-H",
      kind: "theorem",
      title: "C9.2 Properties Of The Natural Logarithm",
      bodyMarkdown:
        "What this means:\nBy FTC I, $\\ln x$ is differentiable on $(0,\\infty)$ and\n\n$$\\frac{d}{dx}\\ln x=\\frac1x.$$\n\nThe function is increasing, satisfies $\\ln x<0$ for $0<x<1$, $\\ln1=0$, and $\\ln x>0$ for $x>1$. It obeys the logarithm laws $\\ln(xy)=\\ln x+\\ln y$, $\\ln(x/y)=\\ln x-\\ln y$, and $\\ln(x^r)=r\\ln x$ for rational $r$. The number $e$ is defined by the unique solution of $\\ln e=1$.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThe natural log answers 'how long did it take to grow this big?' Instead of guessing, this chapter pins it down as an accumulated area under the curve $y=\\frac{1}{t}$, starting the clock at size $1$: $$\\ln x=\\int_1^x\\frac{1}{t}\\,dt,\\qquad x>0.$$ Grow past $1$ and you bank positive area (positive time); for $0<x<1$ you run the interval backward, so the value comes out negative. For example the area from $1$ to $2$ gives $\\ln 2\\approx 0.693$.\n\nWhy this matters:\nDefining $\\ln$ as an integral makes it rigorous and instantly gives its derivative $\\frac{1}{x}$, the gateway to all of exponential calculus.",
      bodyLatex: "\\frac{d}{dx}\\ln x=\\frac1x,\\qquad \\ln(xy)=\\ln x+\\ln y",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c9-natural-log",
      questionIds: [
        "00000007-0000-4000-8000-000000003051",
        "00000007-0000-4000-8000-000000003052",
        "00000007-0000-4000-8000-000000003053",
        "00000007-0000-4000-8000-000000003054",
        "00000007-0000-4000-8000-000000003055"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000307",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      inventoryCode: "C9.2-C",
      kind: "computation",
      title: "C9.2 Logarithm Computations",
      bodyMarkdown:
        "What this means:\nLogarithm computations combine the derivative $d(\\ln x)/dx=1/x$ with the chain rule. For a positive differentiable function $g$,\n\n$$\\frac{d}{dx}\\ln(g(x))=\\frac{g'(x)}{g(x)}.$$\n\nLog laws are also used to simplify before differentiating, especially products, quotients, and powers.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThe natural log answers 'how long did it take to grow this big?' Instead of guessing, this chapter pins it down as an accumulated area under the curve $y=\\frac{1}{t}$, starting the clock at size $1$: $$\\ln x=\\int_1^x\\frac{1}{t}\\,dt,\\qquad x>0.$$ Grow past $1$ and you bank positive area (positive time); for $0<x<1$ you run the interval backward, so the value comes out negative. For example the area from $1$ to $2$ gives $\\ln 2\\approx 0.693$.\n\nWhy this matters:\nDefining $\\ln$ as an integral makes it rigorous and instantly gives its derivative $\\frac{1}{x}$, the gateway to all of exponential calculus.",
      bodyLatex: "\\frac{d}{dx}\\ln(g(x))=\\frac{g'(x)}{g(x)}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c9-natural-log",
      questionIds: [
        "00000007-0000-4000-8000-000000003061",
        "00000007-0000-4000-8000-000000003062",
        "00000007-0000-4000-8000-000000003063",
        "00000007-0000-4000-8000-000000003064",
        "00000007-0000-4000-8000-000000003065"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000308",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      inventoryCode: "C9.3-D",
      kind: "definition",
      title: "C9.3 Exponential Function Definition",
      bodyMarkdown:
        "What this means:\nAn exponential function is a continuous feedback loop. The bigger the system gets, the faster it grows, and that faster growth makes it bigger still. The loop never breaks.\n\nIf $\\ln$ runs that loop backward, asking how much time a size took, then the exponential runs it forward, asking what size a given amount of time produces. So $\\exp$ is defined as the exact inverse of $\\ln$:\n\n$$\\exp:\\mathbb R\\to(0,\\infty),\\qquad \\exp(\\ln x)=x,\\qquad \\ln(\\exp x)=x.$$\n\nFeed it elapsed time, get back system size. Graphically you just reflect $y=\\ln x$ across the line $y=x$.\n\nHere is the single most important Maple rule of this chapter. Never type `e^x` in the terminal. The engine does not treat `e` as the growth constant; it will misread it. You must always call the function explicitly as `exp(x)`. That command is the continuous feedback loop itself.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a snowball rolling downhill: the bigger it gets, the faster it grows, and that extra speed makes it bigger still, a loop that never breaks. The exponential function runs that growth loop forward, while $\\ln$ runs it backward, so $\\exp$ is simply defined as the inverse of $\\ln$: $$\\exp(\\ln x)=x,\\qquad \\ln(\\exp x)=x.$$ Feed it elapsed time, get back the size; on a graph it's just $y=\\ln x$ reflected across the line $y=x$. One hard rule in the Maple sandbox: never write $\\texttt{e\\^{}x}$, always call $\\texttt{exp(x)}$.\n\nWhy this matters:\nIt turns 'how long to grow' into 'how big after a given time', the engine behind every continuous-growth and decay model.",
      bodyLatex: "\\exp=\\ln^{-1}",
      visualDirective:
        "Slide the continuous-growth throttle. Watch the exponential feedback loop compound in real-time, while the natural log readout instantly back-calculates the exact timestamp required to reach the target mass.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c9-exponential",
      questionIds: [
        "00000007-0000-4000-8000-000000003071",
        "00000007-0000-4000-8000-000000003072",
        "00000007-0000-4000-8000-000000003073",
        "00000007-0000-4000-8000-000000003074",
        "00000007-0000-4000-8000-000000003075"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000309",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      inventoryCode: "C9.3-H",
      kind: "theorem",
      title: "C9.3 Exponential Properties",
      bodyMarkdown:
        "What this means:\nThe exponential function satisfies $\\exp0=1$, $\\exp1=e$, $\\exp x\\to\\infty$ as $x\\to\\infty$, and $\\exp x\\to0$ as $x\\to-\\infty$. Differentiating $\\ln(\\exp x)=x$ gives\n\n$$\\frac{d}{dx}\\exp x=\\exp x.$$\n\nThe addition law $\\exp(x+y)=\\exp x\\exp y$ follows from the logarithm product law.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a snowball rolling downhill: the bigger it gets, the faster it grows, and that extra speed makes it bigger still, a loop that never breaks. The exponential function runs that growth loop forward, while $\\ln$ runs it backward, so $\\exp$ is simply defined as the inverse of $\\ln$: $$\\exp(\\ln x)=x,\\qquad \\ln(\\exp x)=x.$$ Feed it elapsed time, get back the size; on a graph it's just $y=\\ln x$ reflected across the line $y=x$. One hard rule in the Maple sandbox: never write $\\texttt{e\\^{}x}$, always call $\\texttt{exp(x)}$.\n\nWhy this matters:\nIt turns 'how long to grow' into 'how big after a given time', the engine behind every continuous-growth and decay model.",
      bodyLatex: "\\frac{d}{dx}\\exp x=\\exp x,\\qquad \\exp(x+y)=\\exp x\\exp y",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c9-exponential",
      questionIds: [
        "00000007-0000-4000-8000-000000003081",
        "00000007-0000-4000-8000-000000003082",
        "00000007-0000-4000-8000-000000003083",
        "00000007-0000-4000-8000-000000003084",
        "00000007-0000-4000-8000-000000003085"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000310",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      inventoryCode: "C9.3-C",
      kind: "computation",
      title: "C9.3 Exponential Calculations",
      bodyMarkdown:
        "What this means:\nOnce $\\exp x=e^x$, exponential differentiation and integration become direct. The derivative of $e^{kx}$ is $ke^{kx}$, and the antiderivative is $e^{kx}/k+C$ for $k\\ne0$. Always check whether a constant multiplier belongs inside or outside the exponent.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a snowball rolling downhill: the bigger it gets, the faster it grows, and that extra speed makes it bigger still, a loop that never breaks. The exponential function runs that growth loop forward, while $\\ln$ runs it backward, so $\\exp$ is simply defined as the inverse of $\\ln$: $$\\exp(\\ln x)=x,\\qquad \\ln(\\exp x)=x.$$ Feed it elapsed time, get back the size; on a graph it's just $y=\\ln x$ reflected across the line $y=x$. One hard rule in the Maple sandbox: never write $\\texttt{e\\^{}x}$, always call $\\texttt{exp(x)}$.\n\nWhy this matters:\nIt turns 'how long to grow' into 'how big after a given time', the engine behind every continuous-growth and decay model.",
      bodyLatex: "\\int e^{kx}\\,dx=\\frac1k e^{kx}+C",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c9-exponential",
      questionIds: [
        "00000007-0000-4000-8000-000000003091",
        "00000007-0000-4000-8000-000000003092",
        "00000007-0000-4000-8000-000000003093",
        "00000007-0000-4000-8000-000000003094",
        "00000007-0000-4000-8000-000000003095"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      inventoryCode: "C9.4-D",
      kind: "definition",
      title: "C9.4 Exponentials And Logarithms With Other Bases",
      bodyMarkdown:
        "What this means:\nBase $e$ is the perfect 1:1 mechanical gear ratio of continuous growth. Every other base is just that same engine running through a fixed gearbox.\n\nThat is what this definition says. For any positive base $b$, a real power is built by routing $e$ through a gear factor of $\\ln b$:\n\n$$b^x=e^{x\\ln b}.$$\n\nA base larger than $e$ is geared up, a base smaller than $e$ is geared down, but the underlying motor is always the same continuous loop. This is also what finally lets irrational exponents make sense, since $e^{x\\ln b}$ is defined for every real $x$.\n\nReverse it and $\\log_bx$ is the inverse of $b^x$. In the Maple terminal you still never write `e^x`: you write the motor as `exp(x)`, and a different base as the bracketed `log[b](x)`, like `log[2](x)` for a binary scale.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of base $e$ growth as a motor running at a perfect 1:1 gear. Any other base $b$ is that exact same motor, just sent through a fixed gearbox whose ratio is $\\ln b$. So you can rewrite any power on $e$: $$b^x=e^{x\\ln b}.$$ A base bigger than $e$ is geared up, a base smaller than $e$ is geared down, but it is always the one growth engine underneath. This is also what makes weird exponents like $2^{\\sqrt{2}}$ actually mean something.\n\nWhy this matters:\nIt lets you handle every base ($2^x$, $10^x$, $\\log_b x$) with the single $e$ and $\\ln$ toolkit you already know, instead of learning new rules for each one.",
      bodyLatex: "b^x=e^{x\\ln b}",
      visualDirective:
        "Drag the base selector $b$ up and down. Watch a single $\\exp$ curve stay fixed while a gear-ratio dial of $\\ln b$ stretches or compresses its horizontal scale to produce every other-base curve.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c9-other-bases",
      questionIds: [
        "00000007-0000-4000-8000-000000003101",
        "00000007-0000-4000-8000-000000003102",
        "00000007-0000-4000-8000-000000003103",
        "00000007-0000-4000-8000-000000003104",
        "00000007-0000-4000-8000-000000003105"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      inventoryCode: "C9.4-H",
      kind: "theorem",
      title: "C9.4 Change Of Base And Derivative Rules",
      bodyMarkdown:
        "What this means:\nThe change-of-base formula is\n\n$$\\log_bx=\\frac{\\ln x}{\\ln b}.$$\n\nTogether with $b^x=e^{x\\ln b}$, this gives the derivative rules\n\n$$\\frac{d}{dx}b^x=(\\ln b)b^x,\\qquad \\frac{d}{dx}\\log_bx=\\frac1{x\\ln b}.$$\n\nThese formulas are valid for $b>0$ and $b\\ne1$ where required.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of base $e$ growth as a motor running at a perfect 1:1 gear. Any other base $b$ is that exact same motor, just sent through a fixed gearbox whose ratio is $\\ln b$. So you can rewrite any power on $e$: $$b^x=e^{x\\ln b}.$$ A base bigger than $e$ is geared up, a base smaller than $e$ is geared down, but it is always the one growth engine underneath. This is also what makes weird exponents like $2^{\\sqrt{2}}$ actually mean something.\n\nWhy this matters:\nIt lets you handle every base ($2^x$, $10^x$, $\\log_b x$) with the single $e$ and $\\ln$ toolkit you already know, instead of learning new rules for each one.",
      bodyLatex: "\\log_bx=\\frac{\\ln x}{\\ln b},\\qquad \\frac{d}{dx}b^x=(\\ln b)b^x",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c9-other-bases",
      questionIds: [
        "00000007-0000-4000-8000-000000003111",
        "00000007-0000-4000-8000-000000003112",
        "00000007-0000-4000-8000-000000003113",
        "00000007-0000-4000-8000-000000003114",
        "00000007-0000-4000-8000-000000003115"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      inventoryCode: "C9.4-C",
      kind: "computation",
      title: "C9.4 Other-Base Worked Examples",
      bodyMarkdown:
        "What this means:\nOther-base logarithms are best handled by converting to $\\ln$. For example,\n\n$$\\log_2x=\\frac{\\ln x}{\\ln2},$$\n\nso\n\n$$\\frac{d}{dx}\\log_2x=\\frac1{x\\ln2}.$$\n\nThis avoids memorising separate rules for each base.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of base $e$ growth as a motor running at a perfect 1:1 gear. Any other base $b$ is that exact same motor, just sent through a fixed gearbox whose ratio is $\\ln b$. So you can rewrite any power on $e$: $$b^x=e^{x\\ln b}.$$ A base bigger than $e$ is geared up, a base smaller than $e$ is geared down, but it is always the one growth engine underneath. This is also what makes weird exponents like $2^{\\sqrt{2}}$ actually mean something.\n\nWhy this matters:\nIt lets you handle every base ($2^x$, $10^x$, $\\log_b x$) with the single $e$ and $\\ln$ toolkit you already know, instead of learning new rules for each one.",
      bodyLatex: "\\frac{d}{dx}\\log_2x=\\frac1{x\\ln2}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c9-other-bases",
      questionIds: [
        "00000007-0000-4000-8000-000000003121",
        "00000007-0000-4000-8000-000000003122",
        "00000007-0000-4000-8000-000000003123",
        "00000007-0000-4000-8000-000000003124",
        "00000007-0000-4000-8000-000000003125"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      inventoryCode: "C9.5-C",
      kind: "computation",
      title: "C9.5 Integration Leading To $\\ln|u|$",
      bodyMarkdown:
        "What this means:\nWhenever you accumulate a rate that is itself a fraction of the current level, the natural log shows up as the answer. That single pattern is the logarithmic integral rule:\n\n$$\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C,$$\n\nvalid as long as $f$ never hits zero on the interval. The trigger to recognise is simple. If the numerator is exactly the derivative of the denominator, the integral collapses straight to a log.\n\nThe absolute value bars are not optional. They exist because $\\ln$ only accepts positive inputs, while $d(\\ln|x|)/dx=1/x$ holds on either side of zero, so $\\ln|f(x)|$ keeps the rule alive even where $f$ runs negative.\n\nThe notes squeeze two classic results out of this: $\\int\\tan x\\,dx=-\\ln|\\cos x|+C$ and $\\int\\sec x\\,dx=\\ln|\\sec x+\\tan x|+C$. In the Maple terminal you confirm these with `int(tan(x), x)`, and the engine returns the same log form.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a fraction where the top is exactly the slope of the bottom. When you add up that kind of rate, the answer is always a natural log: $$\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C.$$ The clue to spot is simple: if the numerator is the derivative of the denominator, the integral collapses straight to $\\ln$ of the bottom. The bars $|\\cdot|$ are there because $\\ln$ refuses negative inputs, so they keep the rule working even where $f$ dips below zero.\n\nWhy this matters:\nThis one pattern cracks integrals that look impossible, including the classics $\\int\\tan x\\,dx=-\\ln|\\cos x|+C$ and $\\int\\sec x\\,dx=\\ln|\\sec x+\\tan x|+C$.",
      bodyLatex: "\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C",
      visualDirective:
        "Highlight the numerator and denominator of the integrand. Watch the system flash a match when the numerator equals the denominator's derivative, then collapse the whole fraction into a single $\\ln|f|$ accumulator track.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c9-integration-ln",
      questionIds: [
        "00000007-0000-4000-8000-000000003131",
        "00000007-0000-4000-8000-000000003132",
        "00000007-0000-4000-8000-000000003133",
        "00000007-0000-4000-8000-000000003134",
        "00000007-0000-4000-8000-000000003135"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      inventoryCode: "C9.6-C",
      kind: "computation",
      title: "C9.6 Logarithmic Differentiation",
      bodyMarkdown:
        "What this means:\nWhen a system is crushed under the weight of massive nested products and exponents, a standard derivative will fail or take forever. Logarithmic differentiation is a structural wrecking ball.\n\nThe move is to swing the `ln` hammer at the whole equation first. Taking $\\ln$ of both sides violently shatters the multiplication gears into simple addition strings, and drops every exponent down into a plain multiplier. Only then do you differentiate.\n\nThe routine is fixed. Assume $y>0$, take $\\ln y$, flatten it with the log laws, differentiate implicitly, and remember the left side becomes $\\frac1y\\frac{dy}{dx}$. Finally multiply through by $y$ to free $\\frac{dy}{dx}$.\n\nThe positivity assumption matters because $\\ln$ rejects negative inputs. In the Maple terminal you mirror it: form `ln(y(x))`, run `diff(..., x)`, and keep track of that $1/y$ factor the chain rule produces.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine an expression that is a tangled tower of things multiplied, divided, and raised to powers. Taking $\\ln$ of both sides is like running it through a shredder: multiplication turns into addition, division into subtraction, and every exponent falls down to become a simple multiplier. Only after it is flat do you differentiate. The trick is that differentiating the left side, $\\ln y$, gives $\\frac{1}{y}\\frac{dy}{dx}$, so at the end you just multiply back by $y$ to get $\\frac{dy}{dx}$.\n\nWhy this matters:\nIt turns a brutal product-and-power derivative into easy addition, and it is the only clean way to differentiate things like $x^x$ where the variable sits in both the base and the exponent.",
      bodyLatex: "\\ln y\\text{ turns products into sums and powers into products}",
      visualDirective:
        "Engage the 'ln' hammer tool on the massive nested equation. Watch the complex multiplication brackets instantly shatter and unfold into a clean, flat line of simple addition components.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c9-log-diff",
      questionIds: [
        "00000007-0000-4000-8000-000000003141",
        "00000007-0000-4000-8000-000000003142",
        "00000007-0000-4000-8000-000000003143",
        "00000007-0000-4000-8000-000000003144",
        "00000007-0000-4000-8000-000000003145"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000316",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      inventoryCode: "C9.7-A",
      kind: "application",
      title: "C9.7 Indeterminate Powers",
      bodyMarkdown:
        "What this means:\nIndeterminate powers are mechanical paradoxes. In a $0^0$, $1^\\infty$, or $\\infty^0$ form, the base is trying to crush the system to zero while the exponent is trying to blow it up to infinity. You cannot call that drag race mid-air.\n\nSo you use the natural log as a physical winch. Taking logs hauls the floating exponent down to ground level, where it becomes an ordinary multiplier:\n\n$$a(x)^{b(x)}=\\exp(b(x)\\ln a(x)).$$\n\nNow $b(x)\\ln a(x)$ is a standard product limit. Rearrange it into a $0/0$ or $\\infty/\\infty$ fraction and L'Hopital's rule applies. Critically, the winch only moved the exponent for inspection. The exponent's limit is not the answer. You must re-exponentiate at the end, wrapping the result back in $\\exp$.\n\nIn the Maple terminal the whole winch-and-rehoist sequence is `limit(exp(ln(f(x))), x = a)`.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA power like $0^0$, $1^\\infty$, or $\\infty^0$ is a tug-of-war: the base wants to drag the answer one way while the exponent yanks it the other, so you cannot just read it off. Use $\\ln$ as a winch to haul the exponent down from the sky into an ordinary product: $$a(x)^{b(x)}=\\exp\\bigl(b(x)\\ln a(x)\\bigr).$$ Now find the limit of $b(x)\\ln a(x)$ (usually with L'Hopital). One catch: that limit is the exponent, not the final answer, so you must wrap it back in $\\exp$ at the end.\n\nWhy this matters:\nIt is the standard escape route for any limit where something variable is raised to a variable power, converting a confusing power into a plain product L'Hopital can handle.",
      bodyLatex: "\\lim a(x)^{b(x)}=\\exp\\left(\\lim b(x)\\ln a(x)\\right)",
      visualDirective:
        "Activate the log-winch. Watch the floating infinite exponent get physically dragged down to the baseline level, transforming the paradox into a standard fractional drag race that L'Hopital's scanner can resolve.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c9-indeterminate",
      questionIds: [
        "00000007-0000-4000-8000-000000003151",
        "00000007-0000-4000-8000-000000003152",
        "00000007-0000-4000-8000-000000003153",
        "00000007-0000-4000-8000-000000003154",
        "00000007-0000-4000-8000-000000003155"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000317",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      inventoryCode: "C9.7-C",
      kind: "computation",
      title: "C9.7 Indeterminate Power Examples",
      bodyMarkdown:
        "What this means:\nThe notes' model example evaluates $\\lim_{x\\to0^+}x^{2x}$. Taking logs gives $2x\\ln x=\\ln x/(1/(2x))$, an $\\infty/\\infty$ form after signs are considered. L'Hopital's rule reduces the exponent limit to $\\lim_{x\\to0^+}(-2x)=0$, so the original limit is $e^0=1$.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA power like $0^0$, $1^\\infty$, or $\\infty^0$ is a tug-of-war: the base wants to drag the answer one way while the exponent yanks it the other, so you cannot just read it off. Use $\\ln$ as a winch to haul the exponent down from the sky into an ordinary product: $$a(x)^{b(x)}=\\exp\\bigl(b(x)\\ln a(x)\\bigr).$$ Now find the limit of $b(x)\\ln a(x)$ (usually with L'Hopital). One catch: that limit is the exponent, not the final answer, so you must wrap it back in $\\exp$ at the end.\n\nWhy this matters:\nIt is the standard escape route for any limit where something variable is raised to a variable power, converting a confusing power into a plain product L'Hopital can handle.",
      bodyLatex: "\\lim_{x\\to0^+}x^{2x}=1",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c9-indeterminate",
      questionIds: [
        "00000007-0000-4000-8000-000000003161",
        "00000007-0000-4000-8000-000000003162",
        "00000007-0000-4000-8000-000000003163",
        "00000007-0000-4000-8000-000000003164",
        "00000007-0000-4000-8000-000000003165"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000318",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      inventoryCode: "C9.P-Q",
      kind: "computation",
      title: "C9 Problems Log-Exp Review",
      bodyMarkdown:
        "What this means:\nThis is the master transcendental diagnostics terminal. The Chapter 9 problem set wires every system together: log laws, the rigorous $\\ln$ and $\\exp$ definitions, derivatives and integrals of logs and exponentials, other bases, logarithmic differentiation, and indeterminate power limits.\n\nThe terminal engine is unforgiving with transcendental syntax, so three habits keep the algebraic state clean. Always deploy the `exp()` command and never the broken `e^x`. Swing the `ln` wrecking ball to dismantle any product, quotient, or nested power before differentiating. And winch indeterminate powers down with `limit(exp(ln(...)))`, remembering to re-exponentiate.\n\nThe exam reflex underneath all of it is one rewrite: whenever a base or exponent gets complicated, convert everything back to `ln` and `exp` first. Once a problem is in those two functions, it becomes a standard differentiate, integrate, or limit task.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is a mixed bag of exam-style questions covering all of Chapter 9 at once: log laws, the $\\ln$ and $\\exp$ definitions, their derivatives and integrals, other bases, logarithmic differentiation, and indeterminate power limits. There is no single recipe, so your first job is to spot which tool fits. The one reflex that almost always works: whenever a base or an exponent gets messy, rewrite everything in terms of $\\ln$ and $\\exp$ first. Once a problem is in just those two functions, it usually becomes a routine differentiate or integrate.\n\nWhy this matters:\nPractising the choose-the-method step is what makes the exam feel familiar, since real questions never tell you in advance which Chapter 9 technique to reach for.",
      bodyLatex:
        "\\text{laws}\\to\\ln\\text{ and }e^x\\to\\text{other bases}\\to\\text{log differentiation}\\to\\text{power limits}",
      visualDirective:
        "Use the interactive console macro chart below to verify your `exp(x)` versus `e^x` syntax, and practice the `limit(exp(ln(...)))` sequence before pushing the final system check.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000003171",
        "00000007-0000-4000-8000-000000003172",
        "00000007-0000-4000-8000-000000003173",
        "00000007-0000-4000-8000-000000003174",
        "00000007-0000-4000-8000-000000003175"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      inventoryCode: "C9.1-T",
      title: "Use a logarithm law",
      promptMarkdown: "Simplify $\\log_b(x^3y)$ using log laws.",
      stepsMarkdown: [
        "Split the product using $\\log_b(xy)=\\log_bx+\\log_by$.",
        "Move the rational power down using $\\log_b(x^r)=r\\log_bx$.",
        "Keep the domain assumption $x>0$, $y>0$."
      ],
      conclusionMarkdown: "$\\log_b(x^3y)=3\\log_bx+\\log_by$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      inventoryCode: "C9.2-D",
      title: "Read $\\ln x$ as signed area",
      promptMarkdown: "Explain why $\\ln 1=0$ from the definition.",
      stepsMarkdown: [
        "Set $x=1$ in $\\ln x=\\int_1^x1/t\\,dt$.",
        "The lower and upper limits are both $1$.",
        "An integral over a zero-width interval is $0$."
      ],
      conclusionMarkdown: "$\\ln1=0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000306",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      inventoryCode: "C9.2-H",
      title: "Prove a log law by differentiating",
      promptMarkdown: "Outline why $\\ln(xy)=\\ln x+\\ln y$ for fixed $y>0$.",
      stepsMarkdown: [
        "Differentiate $\\ln(xy)$ with respect to $x$.",
        "The derivative is $1/x$, the same as the derivative of $\\ln x$.",
        "Therefore the two functions differ by a constant; set $x=1$ to find the constant $\\ln y$."
      ],
      conclusionMarkdown: "$\\ln(xy)=\\ln x+\\ln y$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000307",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      inventoryCode: "C9.2-C",
      title: "Differentiate a composite logarithm",
      promptMarkdown: "Differentiate $f(x)=\\ln(x^3+1)$.",
      stepsMarkdown: [
        "Identify the inside function $g(x)=x^3+1$.",
        "Compute $g'(x)=3x^2$.",
        "Use $g'(x)/g(x)$."
      ],
      conclusionMarkdown: "$f'(x)=\\frac{3x^2}{x^3+1}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000308",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      inventoryCode: "C9.3-D",
      title: "Use inverse identities",
      promptMarkdown: "Simplify $\\ln(\\exp(3))$.",
      stepsMarkdown: [
        "Recognise that $\\ln$ and $\\exp$ are inverse functions.",
        "The input $3$ is a real number, so $\\ln(\\exp3)=3$.",
        "No logarithm law is needed."
      ],
      conclusionMarkdown: "$\\ln(\\exp3)=3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000309",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      inventoryCode: "C9.3-H",
      title: "Differentiate exp from the inverse identity",
      promptMarkdown: "Derive $\\frac{d}{dx}\\exp x=\\exp x$.",
      stepsMarkdown: [
        "Start with $\\ln(\\exp x)=x$.",
        "Differentiate both sides.",
        "Solve for $d(\\exp x)/dx$."
      ],
      conclusionMarkdown: "$\\frac{d}{dx}\\exp x=\\exp x$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000310",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      inventoryCode: "C9.3-C",
      title: "Integrate an exponential",
      promptMarkdown: "Find $\\int e^{2x}\\,dx$.",
      stepsMarkdown: [
        "The inside derivative of $2x$ is $2$.",
        "Divide by the inside derivative.",
        "Add the constant of integration."
      ],
      conclusionMarkdown: "$\\int e^{2x}\\,dx=\\frac12e^{2x}+C$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      inventoryCode: "C9.4-D",
      title: "Rewrite an irrational power",
      promptMarkdown: "Rewrite $2^{\\sqrt3}$ using $e$ and $\\ln$.",
      stepsMarkdown: [
        "Use the definition $b^x=e^{x\\ln b}$.",
        "Set $b=2$ and $x=\\sqrt3$.",
        "Keep the result exact."
      ],
      conclusionMarkdown: "$2^{\\sqrt3}=e^{\\sqrt3\\ln2}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      inventoryCode: "C9.4-H",
      title: "Differentiate another base",
      promptMarkdown: "Differentiate $2^x$.",
      stepsMarkdown: [
        "Rewrite $2^x=e^{x\\ln2}$.",
        "Differentiate using the chain rule.",
        "Substitute back to $2^x$."
      ],
      conclusionMarkdown: "$\\frac{d}{dx}2^x=(\\ln2)2^x$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      inventoryCode: "C9.4-C",
      title: "Change base before differentiating",
      promptMarkdown: "Differentiate $\\log_3x$.",
      stepsMarkdown: [
        "Write $\\log_3x=\\ln x/\\ln3$.",
        "Treat $1/\\ln3$ as a constant.",
        "Differentiate $\\ln x$."
      ],
      conclusionMarkdown: "$\\frac{d}{dx}\\log_3x=\\frac1{x\\ln3}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      inventoryCode: "C9.5-C",
      title: "Integrate tangent",
      promptMarkdown: "Find $\\int\\tan x\\,dx$.",
      stepsMarkdown: [
        "Rewrite $\\tan x=\\sin x/\\cos x$.",
        "Insert a minus sign so the numerator is the derivative of $\\cos x$.",
        "Apply the $f'/f$ logarithm rule."
      ],
      conclusionMarkdown: "$\\int\\tan x\\,dx=-\\ln|\\cos x|+C$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      inventoryCode: "C9.6-C",
      title: "Differentiate $10^x$ logarithmically",
      promptMarkdown: "Use logarithmic differentiation to find $d(10^x)/dx$.",
      stepsMarkdown: [
        "Set $y=10^x$ and take logs: $\\ln y=x\\ln10$.",
        "Differentiate implicitly to get $y'/y=\\ln10$.",
        "Multiply by $y=10^x$."
      ],
      conclusionMarkdown: "$\\frac{d}{dx}10^x=(\\ln10)10^x$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000316",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      inventoryCode: "C9.7-A",
      title: "Transform a power limit",
      promptMarkdown: "Set up $\\lim_{x\\to0^+}x^{2x}$ using logs.",
      stepsMarkdown: [
        "Write $x^{2x}=\\exp(2x\\ln x)$.",
        "Evaluate $\\lim_{x\\to0^+}2x\\ln x$.",
        "Exponentiate the exponent limit."
      ],
      conclusionMarkdown: "$\\lim_{x\\to0^+}x^{2x}=\\exp(\\lim_{x\\to0^+}2x\\ln x)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000317",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      inventoryCode: "C9.7-C",
      title: "Evaluate $x^{2x}$",
      promptMarkdown: "Evaluate $\\lim_{x\\to0^+}x^{2x}$.",
      stepsMarkdown: [
        "Write the expression as $\\exp(2x\\ln x)$.",
        "Convert $2x\\ln x$ to $\\ln x/(1/(2x))$.",
        "Use L'Hopital to get exponent limit $0$."
      ],
      conclusionMarkdown: "The limit is $e^0=1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000318",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      inventoryCode: "C9.P-Q",
      title: "Choose a C9 method",
      promptMarkdown:
        "Give a decision order for a mixed logarithm/exponential problem.",
      stepsMarkdown: [
        "Use log laws first if the expression is a product, quotient, or power.",
        "Convert other bases using $b^x=e^{x\\ln b}$ and $\\log_bx=\\ln x/\\ln b$.",
        "For power limits, take logs before applying L'Hopital."
      ],
      conclusionMarkdown:
        "Most C9 questions become standard once rewritten in terms of $\\ln$ and $e^x$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      inventoryCode: "C9.1-T",
      title: "Practice set: C9.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000003031",
        "00000007-0000-4000-8000-000000003032",
        "00000007-0000-4000-8000-000000003033",
        "00000007-0000-4000-8000-000000003034",
        "00000007-0000-4000-8000-000000003035"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      inventoryCode: "C9.2-D",
      title: "Practice set: C9.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000003041",
        "00000007-0000-4000-8000-000000003042",
        "00000007-0000-4000-8000-000000003043",
        "00000007-0000-4000-8000-000000003044",
        "00000007-0000-4000-8000-000000003045"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000306",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      inventoryCode: "C9.2-H",
      title: "Practice set: C9.2-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003051",
        "00000007-0000-4000-8000-000000003052",
        "00000007-0000-4000-8000-000000003053",
        "00000007-0000-4000-8000-000000003054",
        "00000007-0000-4000-8000-000000003055"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000307",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      inventoryCode: "C9.2-C",
      title: "Practice set: C9.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003061",
        "00000007-0000-4000-8000-000000003062",
        "00000007-0000-4000-8000-000000003063",
        "00000007-0000-4000-8000-000000003064",
        "00000007-0000-4000-8000-000000003065"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000308",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      inventoryCode: "C9.3-D",
      title: "Practice set: C9.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000003071",
        "00000007-0000-4000-8000-000000003072",
        "00000007-0000-4000-8000-000000003073",
        "00000007-0000-4000-8000-000000003074",
        "00000007-0000-4000-8000-000000003075"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000309",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      inventoryCode: "C9.3-H",
      title: "Practice set: C9.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003081",
        "00000007-0000-4000-8000-000000003082",
        "00000007-0000-4000-8000-000000003083",
        "00000007-0000-4000-8000-000000003084",
        "00000007-0000-4000-8000-000000003085"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000310",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      inventoryCode: "C9.3-C",
      title: "Practice set: C9.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003091",
        "00000007-0000-4000-8000-000000003092",
        "00000007-0000-4000-8000-000000003093",
        "00000007-0000-4000-8000-000000003094",
        "00000007-0000-4000-8000-000000003095"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      inventoryCode: "C9.4-D",
      title: "Practice set: C9.4-D",
      questionIds: [
        "00000007-0000-4000-8000-000000003101",
        "00000007-0000-4000-8000-000000003102",
        "00000007-0000-4000-8000-000000003103",
        "00000007-0000-4000-8000-000000003104",
        "00000007-0000-4000-8000-000000003105"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      inventoryCode: "C9.4-H",
      title: "Practice set: C9.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003111",
        "00000007-0000-4000-8000-000000003112",
        "00000007-0000-4000-8000-000000003113",
        "00000007-0000-4000-8000-000000003114",
        "00000007-0000-4000-8000-000000003115"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      inventoryCode: "C9.4-C",
      title: "Practice set: C9.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003121",
        "00000007-0000-4000-8000-000000003122",
        "00000007-0000-4000-8000-000000003123",
        "00000007-0000-4000-8000-000000003124",
        "00000007-0000-4000-8000-000000003125"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      inventoryCode: "C9.5-C",
      title: "Practice set: C9.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003131",
        "00000007-0000-4000-8000-000000003132",
        "00000007-0000-4000-8000-000000003133",
        "00000007-0000-4000-8000-000000003134",
        "00000007-0000-4000-8000-000000003135"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      inventoryCode: "C9.6-C",
      title: "Practice set: C9.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003141",
        "00000007-0000-4000-8000-000000003142",
        "00000007-0000-4000-8000-000000003143",
        "00000007-0000-4000-8000-000000003144",
        "00000007-0000-4000-8000-000000003145"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000316",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      inventoryCode: "C9.7-A",
      title: "Practice set: C9.7-A",
      questionIds: [
        "00000007-0000-4000-8000-000000003151",
        "00000007-0000-4000-8000-000000003152",
        "00000007-0000-4000-8000-000000003153",
        "00000007-0000-4000-8000-000000003154",
        "00000007-0000-4000-8000-000000003155"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000317",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      inventoryCode: "C9.7-C",
      title: "Practice set: C9.7-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003161",
        "00000007-0000-4000-8000-000000003162",
        "00000007-0000-4000-8000-000000003163",
        "00000007-0000-4000-8000-000000003164",
        "00000007-0000-4000-8000-000000003165"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000318",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      inventoryCode: "C9.P-Q",
      title: "Practice set: C9.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003171",
        "00000007-0000-4000-8000-000000003172",
        "00000007-0000-4000-8000-000000003173",
        "00000007-0000-4000-8000-000000003174",
        "00000007-0000-4000-8000-000000003175"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000003031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.1-T: Type the product law for logarithms.",
      promptLatex: "x>0,\\ y>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\log_b(xy)=\\log_bx+\\log_by"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.1 Powers and logarithms, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "Products become sums under a logarithm.",
      solutionLatex: "\\log_b(xy)=\\log_bx+\\log_by",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ],
      tags: [
        "C9",
        "C9.1",
        "definition",
        "C9.1-T",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C9.1-T: Enter the value of $\\log_bb$.",
      promptLatex: "\\log_b b",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "For C9.1 Powers and logarithms, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The exponent needed to obtain $b$ from base $b$ is $1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ],
      tags: [
        "C9",
        "C9.1",
        "definition",
        "C9.1-T",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.1-T: Choose the caveat in Definition 9.1.2.",
      promptLatex: "\\log_ba",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003033-a",
          label: "A",
          bodyMarkdown:
            "The early definition of $\\log_ba$ only applies when $a=b^c$ for rational $c$."
        },
        {
          id: "00000007-0000-4000-8000-000000003033-b",
          label: "B",
          bodyMarkdown:
            "The early definition covers every positive real $a$ immediately."
        },
        {
          id: "00000007-0000-4000-8000-000000003033-c",
          label: "C",
          bodyMarkdown: "The early definition only works when $b=1$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003033-a"]
      },
      hints: [
        "For C9.1 Powers and logarithms, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This limitation is fixed later using $\\ln$ and exponentials.",
      solutionLatex: "a=b^c,\\ c\\in\\mathbb Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ],
      tags: [
        "C9",
        "C9.1",
        "definition",
        "C9.1-T",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.1-T: Fill the log-law simplification.",
      promptLatex: "\\log_b(x^3y)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000030491",
            promptMarkdown: "After product law.",
            acceptedLatex: ["\\log_b(x^3)+\\log_by"],
            hintMarkdown: "Split the product first."
          },
          {
            id: "00000012-0000-4000-8000-000000030492",
            promptMarkdown: "Simplified expression.",
            acceptedLatex: ["3\\log_bx+\\log_by"],
            hintMarkdown: "Move the power down."
          }
        ]
      },
      hints: [
        "For C9.1 Powers and logarithms, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "Use product and power laws in that order.",
      solutionLatex: "3\\log_bx+\\log_by",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ],
      tags: [
        "C9",
        "C9.1",
        "definition",
        "C9.1-T",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.1-T: Type the rational-power definition.",
      promptLatex: "p,q\\in\\mathbb Z,\\ q>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["b^{p/q}=\\sqrt[q]{b^p}"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.1 Powers and logarithms, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The root is the unique positive $q$th root.",
      solutionLatex: "b^{p/q}=\\sqrt[q]{b^p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ],
      tags: [
        "C9",
        "C9.1",
        "definition",
        "C9.1-T",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using explicit calculator operators: use * for multiplication and sqrt() for roots, e.g., sqrt(25 - x^2)"
    },
    {
      id: "00000007-0000-4000-8000-000000003041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.2-D: Type the integral definition of $\\ln x$.",
      promptLatex: "x>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\ln x=\\int_1^x\\frac1t\\,dt"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.2 Natural logarithm, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This is the rigorous C9 definition.",
      solutionLatex: "\\ln x=\\int_1^x\\frac1t\\,dt",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ],
      tags: [
        "C9",
        "C9.2",
        "definition",
        "C9.2-D",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C9.2-D: Enter $\\ln e$.",
      promptLatex: "\\ln e",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "For C9.2 Natural logarithm, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The number $e$ is defined by $\\ln e=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ],
      tags: [
        "C9",
        "C9.2",
        "definition",
        "C9.2-D",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.2-D: Choose the correct domain and range of $\\ln$.",
      promptLatex: "\\ln x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003043-a",
          label: "A",
          bodyMarkdown: "$\\ln:(0,\\infty)\\to\\mathbb R$."
        },
        {
          id: "00000007-0000-4000-8000-000000003043-b",
          label: "B",
          bodyMarkdown: "$\\ln:\\mathbb R\\to(0,\\infty)$."
        },
        {
          id: "00000007-0000-4000-8000-000000003043-c",
          label: "C",
          bodyMarkdown: "$\\ln:(-\\infty,\\infty)\\to(-1,1)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003043-a"]
      },
      hints: [
        "For C9.2 Natural logarithm, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown:
        "The logarithm input must be positive, and the range is all real numbers.",
      solutionLatex: "(0,\\infty)\\to\\mathbb R",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ],
      tags: [
        "C9",
        "C9.2",
        "definition",
        "C9.2-D",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.2-D: Fill the FTC derivation of $d(\\ln x)/dx$.",
      promptLatex: "\\ln x=\\int_1^x\\frac1t\\,dt",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000030591",
            promptMarkdown: "Integrand.",
            acceptedLatex: ["f(t)=\\frac1t"],
            hintMarkdown: "Identify the integrand."
          },
          {
            id: "00000012-0000-4000-8000-000000030592",
            promptMarkdown: "Upper limit.",
            acceptedLatex: ["x"],
            hintMarkdown: "The upper limit is the outer variable."
          },
          {
            id: "00000012-0000-4000-8000-000000030593",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac1x", "1/x"],
            hintMarkdown: "Substitute the upper limit into $1/t$."
          }
        ]
      },
      hints: [
        "For C9.2 Natural logarithm, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "FTC I gives the derivative directly.",
      solutionLatex: "\\frac{d}{dx}\\ln x=\\frac1x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ],
      tags: [
        "C9",
        "C9.2",
        "definition",
        "C9.2-D",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.2-D: Type the product law for $\\ln$.",
      promptLatex: "x,y>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\ln(xy)=\\ln x+\\ln y"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.2 Natural logarithm, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This is Proposition 9.2.2(iv).",
      solutionLatex: "\\ln(xy)=\\ln x+\\ln y",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ],
      tags: [
        "C9",
        "C9.2",
        "definition",
        "C9.2-D",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.2-H: Type the integral definition of $\\ln x$.",
      promptLatex: "x>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\ln x=\\int_1^x\\frac1t\\,dt"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.2 Natural logarithm, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This is the rigorous C9 definition.",
      solutionLatex: "\\ln x=\\int_1^x\\frac1t\\,dt",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ],
      tags: ["C9", "C9.2", "theorem", "C9.2-H", "exam-style", "authored-c9-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C9.2-H: Enter $\\ln e$.",
      promptLatex: "\\ln e",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "For C9.2 Natural logarithm, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The number $e$ is defined by $\\ln e=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ],
      tags: ["C9", "C9.2", "theorem", "C9.2-H", "exam-style", "authored-c9-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.2-H: Choose the correct domain and range of $\\ln$.",
      promptLatex: "\\ln x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003053-a",
          label: "A",
          bodyMarkdown: "$\\ln:(0,\\infty)\\to\\mathbb R$."
        },
        {
          id: "00000007-0000-4000-8000-000000003053-b",
          label: "B",
          bodyMarkdown: "$\\ln:\\mathbb R\\to(0,\\infty)$."
        },
        {
          id: "00000007-0000-4000-8000-000000003053-c",
          label: "C",
          bodyMarkdown: "$\\ln:(-\\infty,\\infty)\\to(-1,1)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003053-a"]
      },
      hints: [
        "For C9.2 Natural logarithm, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown:
        "The logarithm input must be positive, and the range is all real numbers.",
      solutionLatex: "(0,\\infty)\\to\\mathbb R",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ],
      tags: ["C9", "C9.2", "theorem", "C9.2-H", "exam-style", "authored-c9-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.2-H: Fill the FTC derivation of $d(\\ln x)/dx$.",
      promptLatex: "\\ln x=\\int_1^x\\frac1t\\,dt",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000030691",
            promptMarkdown: "Integrand.",
            acceptedLatex: ["f(t)=\\frac1t"],
            hintMarkdown: "Identify the integrand."
          },
          {
            id: "00000012-0000-4000-8000-000000030692",
            promptMarkdown: "Upper limit.",
            acceptedLatex: ["x"],
            hintMarkdown: "The upper limit is the outer variable."
          },
          {
            id: "00000012-0000-4000-8000-000000030693",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac1x", "1/x"],
            hintMarkdown: "Substitute the upper limit into $1/t$."
          }
        ]
      },
      hints: [
        "For C9.2 Natural logarithm, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "FTC I gives the derivative directly.",
      solutionLatex: "\\frac{d}{dx}\\ln x=\\frac1x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ],
      tags: ["C9", "C9.2", "theorem", "C9.2-H", "exam-style", "authored-c9-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.2-H: Type the product law for $\\ln$.",
      promptLatex: "x,y>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\ln(xy)=\\ln x+\\ln y"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.2 Natural logarithm, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This is Proposition 9.2.2(iv).",
      solutionLatex: "\\ln(xy)=\\ln x+\\ln y",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ],
      tags: ["C9", "C9.2", "theorem", "C9.2-H", "exam-style", "authored-c9-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.2-C: Type the integral definition of $\\ln x$.",
      promptLatex: "x>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\ln x=\\int_1^x\\frac1t\\,dt"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.2 Natural logarithm, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This is the rigorous C9 definition.",
      solutionLatex: "\\ln x=\\int_1^x\\frac1t\\,dt",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ],
      tags: [
        "C9",
        "C9.2",
        "computation",
        "C9.2-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C9.2-C: Enter $\\ln e$.",
      promptLatex: "\\ln e",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "For C9.2 Natural logarithm, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The number $e$ is defined by $\\ln e=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ],
      tags: [
        "C9",
        "C9.2",
        "computation",
        "C9.2-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.2-C: Choose the correct domain and range of $\\ln$.",
      promptLatex: "\\ln x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003063-a",
          label: "A",
          bodyMarkdown: "$\\ln:(0,\\infty)\\to\\mathbb R$."
        },
        {
          id: "00000007-0000-4000-8000-000000003063-b",
          label: "B",
          bodyMarkdown: "$\\ln:\\mathbb R\\to(0,\\infty)$."
        },
        {
          id: "00000007-0000-4000-8000-000000003063-c",
          label: "C",
          bodyMarkdown: "$\\ln:(-\\infty,\\infty)\\to(-1,1)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003063-a"]
      },
      hints: [
        "For C9.2 Natural logarithm, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown:
        "The logarithm input must be positive, and the range is all real numbers.",
      solutionLatex: "(0,\\infty)\\to\\mathbb R",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ],
      tags: [
        "C9",
        "C9.2",
        "computation",
        "C9.2-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.2-C: Fill the FTC derivation of $d(\\ln x)/dx$.",
      promptLatex: "\\ln x=\\int_1^x\\frac1t\\,dt",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000030791",
            promptMarkdown: "Integrand.",
            acceptedLatex: ["f(t)=\\frac1t"],
            hintMarkdown: "Identify the integrand."
          },
          {
            id: "00000012-0000-4000-8000-000000030792",
            promptMarkdown: "Upper limit.",
            acceptedLatex: ["x"],
            hintMarkdown: "The upper limit is the outer variable."
          },
          {
            id: "00000012-0000-4000-8000-000000030793",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac1x", "1/x"],
            hintMarkdown: "Substitute the upper limit into $1/t$."
          }
        ]
      },
      hints: [
        "For C9.2 Natural logarithm, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "FTC I gives the derivative directly.",
      solutionLatex: "\\frac{d}{dx}\\ln x=\\frac1x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ],
      tags: [
        "C9",
        "C9.2",
        "computation",
        "C9.2-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.2-C: Type the product law for $\\ln$.",
      promptLatex: "x,y>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\ln(xy)=\\ln x+\\ln y"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.2 Natural logarithm, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This is Proposition 9.2.2(iv).",
      solutionLatex: "\\ln(xy)=\\ln x+\\ln y",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ],
      tags: [
        "C9",
        "C9.2",
        "computation",
        "C9.2-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.3-D: Type both inverse identities for $\\ln$ and $\\exp$.",
      promptLatex: "\\exp=\\ln^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\exp(\\ln x)=x,\\ \\ln(\\exp x)=x"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.3 Exponential function, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "Use the correct domain for each identity.",
      solutionLatex: "\\exp(\\ln x)=x,\\ \\ln(\\exp x)=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ],
      tags: [
        "C9",
        "C9.3",
        "definition",
        "C9.3-D",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C9.3-D: Enter $\\exp0$.",
      promptLatex: "\\exp0",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "For C9.3 Exponential function, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "$\\ln1=0$, so $\\exp0=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ],
      tags: [
        "C9",
        "C9.3",
        "definition",
        "C9.3-D",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.3-D: Choose the derivative of $\\exp x$.",
      promptLatex: "\\exp x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003073-a",
          label: "A",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=\\exp x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003073-b",
          label: "B",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=1/x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003073-c",
          label: "C",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=\\ln x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003073-a"]
      },
      hints: [
        "For C9.3 Exponential function, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The exponential function is its own derivative.",
      solutionLatex: "\\exp x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ],
      tags: [
        "C9",
        "C9.3",
        "definition",
        "C9.3-D",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C9.3-D: Fill the inverse-function derivation of the exponential derivative.",
      promptLatex: "\\ln(\\exp x)=x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000030891",
            promptMarkdown: "Differentiated identity.",
            acceptedLatex: [
              "\\frac1{\\exp x}\\frac{d}{dx}\\exp x=1",
              "\\frac{(\\exp x)'}{\\exp x}=1"
            ],
            hintMarkdown: "Differentiate $\\ln(\\exp x)$ by the chain rule."
          },
          {
            id: "00000012-0000-4000-8000-000000030892",
            promptMarkdown: "Solved derivative.",
            acceptedLatex: ["\\frac{d}{dx}\\exp x=\\exp x"],
            hintMarkdown: "Multiply by $\\exp x$."
          }
        ]
      },
      hints: [
        "For C9.3 Exponential function, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This proof uses the inverse relation with $\\ln$.",
      solutionLatex: "\\frac{d}{dx}\\exp x=\\exp x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ],
      tags: [
        "C9",
        "C9.3",
        "definition",
        "C9.3-D",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.3-D: Type the notation identifying $e^x$ with $\\exp x$.",
      promptLatex: "x\\in\\mathbb R",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x=\\exp x"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.3 Exponential function, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The notes extend $e^x$ to all real $x$ using $\\exp x$.",
      solutionLatex: "e^x=\\exp x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ],
      tags: [
        "C9",
        "C9.3",
        "definition",
        "C9.3-D",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.3-H: Type both inverse identities for $\\ln$ and $\\exp$.",
      promptLatex: "\\exp=\\ln^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\exp(\\ln x)=x,\\ \\ln(\\exp x)=x"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.3 Exponential function, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "Use the correct domain for each identity.",
      solutionLatex: "\\exp(\\ln x)=x,\\ \\ln(\\exp x)=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ],
      tags: ["C9", "C9.3", "theorem", "C9.3-H", "exam-style", "authored-c9-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C9.3-H: Enter $\\exp0$.",
      promptLatex: "\\exp0",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "For C9.3 Exponential function, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "$\\ln1=0$, so $\\exp0=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ],
      tags: ["C9", "C9.3", "theorem", "C9.3-H", "exam-style", "authored-c9-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.3-H: Choose the derivative of $\\exp x$.",
      promptLatex: "\\exp x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003083-a",
          label: "A",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=\\exp x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003083-b",
          label: "B",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=1/x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003083-c",
          label: "C",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=\\ln x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003083-a"]
      },
      hints: [
        "For C9.3 Exponential function, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The exponential function is its own derivative.",
      solutionLatex: "\\exp x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ],
      tags: ["C9", "C9.3", "theorem", "C9.3-H", "exam-style", "authored-c9-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C9.3-H: Fill the inverse-function derivation of the exponential derivative.",
      promptLatex: "\\ln(\\exp x)=x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000030991",
            promptMarkdown: "Differentiated identity.",
            acceptedLatex: [
              "\\frac1{\\exp x}\\frac{d}{dx}\\exp x=1",
              "\\frac{(\\exp x)'}{\\exp x}=1"
            ],
            hintMarkdown: "Differentiate $\\ln(\\exp x)$ by the chain rule."
          },
          {
            id: "00000012-0000-4000-8000-000000030992",
            promptMarkdown: "Solved derivative.",
            acceptedLatex: ["\\frac{d}{dx}\\exp x=\\exp x"],
            hintMarkdown: "Multiply by $\\exp x$."
          }
        ]
      },
      hints: [
        "For C9.3 Exponential function, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This proof uses the inverse relation with $\\ln$.",
      solutionLatex: "\\frac{d}{dx}\\exp x=\\exp x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ],
      tags: ["C9", "C9.3", "theorem", "C9.3-H", "exam-style", "authored-c9-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.3-H: Type the notation identifying $e^x$ with $\\exp x$.",
      promptLatex: "x\\in\\mathbb R",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x=\\exp x"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.3 Exponential function, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The notes extend $e^x$ to all real $x$ using $\\exp x$.",
      solutionLatex: "e^x=\\exp x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ],
      tags: ["C9", "C9.3", "theorem", "C9.3-H", "exam-style", "authored-c9-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.3-C: Type both inverse identities for $\\ln$ and $\\exp$.",
      promptLatex: "\\exp=\\ln^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\exp(\\ln x)=x,\\ \\ln(\\exp x)=x"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.3 Exponential function, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "Use the correct domain for each identity.",
      solutionLatex: "\\exp(\\ln x)=x,\\ \\ln(\\exp x)=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ],
      tags: [
        "C9",
        "C9.3",
        "computation",
        "C9.3-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C9.3-C: Enter $\\exp0$.",
      promptLatex: "\\exp0",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "For C9.3 Exponential function, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "$\\ln1=0$, so $\\exp0=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ],
      tags: [
        "C9",
        "C9.3",
        "computation",
        "C9.3-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.3-C: Choose the derivative of $\\exp x$.",
      promptLatex: "\\exp x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003093-a",
          label: "A",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=\\exp x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003093-b",
          label: "B",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=1/x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003093-c",
          label: "C",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=\\ln x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003093-a"]
      },
      hints: [
        "For C9.3 Exponential function, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The exponential function is its own derivative.",
      solutionLatex: "\\exp x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ],
      tags: [
        "C9",
        "C9.3",
        "computation",
        "C9.3-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C9.3-C: Fill the inverse-function derivation of the exponential derivative.",
      promptLatex: "\\ln(\\exp x)=x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031091",
            promptMarkdown: "Differentiated identity.",
            acceptedLatex: [
              "\\frac1{\\exp x}\\frac{d}{dx}\\exp x=1",
              "\\frac{(\\exp x)'}{\\exp x}=1"
            ],
            hintMarkdown: "Differentiate $\\ln(\\exp x)$ by the chain rule."
          },
          {
            id: "00000012-0000-4000-8000-000000031092",
            promptMarkdown: "Solved derivative.",
            acceptedLatex: ["\\frac{d}{dx}\\exp x=\\exp x"],
            hintMarkdown: "Multiply by $\\exp x$."
          }
        ]
      },
      hints: [
        "For C9.3 Exponential function, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This proof uses the inverse relation with $\\ln$.",
      solutionLatex: "\\frac{d}{dx}\\exp x=\\exp x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ],
      tags: [
        "C9",
        "C9.3",
        "computation",
        "C9.3-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.3-C: Type the notation identifying $e^x$ with $\\exp x$.",
      promptLatex: "x\\in\\mathbb R",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x=\\exp x"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.3 Exponential function, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The notes extend $e^x$ to all real $x$ using $\\exp x$.",
      solutionLatex: "e^x=\\exp x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ],
      tags: [
        "C9",
        "C9.3",
        "computation",
        "C9.3-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.4-D: Type the real-power definition for base $b$.",
      promptLatex: "b>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["b^x=e^{x\\ln b}"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.4 Other bases, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This handles irrational exponents.",
      solutionLatex: "b^x=e^{x\\ln b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ],
      tags: [
        "C9",
        "C9.4",
        "definition",
        "C9.4-D",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C9.4-D: Enter $\\left.\\frac{d}{dx}2^x\\right|_{x=0}$ as a decimal.",
      promptLatex: "\\left.\\frac{d}{dx}2^x\\right|_{x=0}",
      validation: {
        kind: "numeric",
        expected: 0.693147,
        tolerance: 0.001
      },
      hints: [
        "For C9.4 Other bases, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "$d(2^x)/dx=(\\ln2)2^x$, so the value at $0$ is $\\ln2$.",
      solutionLatex: "\\ln2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ],
      tags: [
        "C9",
        "C9.4",
        "definition",
        "C9.4-D",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.4-D: Choose the change-of-base formula.",
      promptLatex: "\\log_bx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003103-a",
          label: "A",
          bodyMarkdown: "$\\log_bx=\\frac{\\ln x}{\\ln b}$."
        },
        {
          id: "00000007-0000-4000-8000-000000003103-b",
          label: "B",
          bodyMarkdown: "$\\log_bx=\\ln x\\ln b$."
        },
        {
          id: "00000007-0000-4000-8000-000000003103-c",
          label: "C",
          bodyMarkdown: "$\\log_bx=\\frac{\\ln b}{\\ln x}$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003103-a"]
      },
      hints: [
        "For C9.4 Other bases, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The denominator is the logarithm of the base.",
      solutionLatex: "\\frac{\\ln x}{\\ln b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ],
      tags: [
        "C9",
        "C9.4",
        "definition",
        "C9.4-D",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.4-D: Fill the derivative derivation for $b^x$.",
      promptLatex: "b^x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031191",
            promptMarkdown: "Exponential rewrite.",
            acceptedLatex: ["b^x=e^{x\\ln b}"],
            hintMarkdown: "Rewrite using the C9.4 definition."
          },
          {
            id: "00000012-0000-4000-8000-000000031192",
            promptMarkdown: "Derivative after differentiating $e^{x\\ln b}$.",
            acceptedLatex: ["(\\ln b)e^{x\\ln b}"],
            hintMarkdown: "Differentiate by the chain rule."
          },
          {
            id: "00000012-0000-4000-8000-000000031193",
            promptMarkdown: "Final derivative.",
            acceptedLatex: ["(\\ln b)b^x"],
            hintMarkdown: "Substitute back to $b^x$."
          }
        ]
      },
      hints: [
        "For C9.4 Other bases, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The base must satisfy $b>0$.",
      solutionLatex: "\\frac{d}{dx}b^x=(\\ln b)b^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ],
      tags: [
        "C9",
        "C9.4",
        "definition",
        "C9.4-D",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.4-D: Type the change-of-base formula.",
      promptLatex: "b>0,\\ b\\ne1",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\log_bx=\\frac{\\ln x}{\\ln b}"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.4 Other bases, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This replaces the restrictive early log definition.",
      solutionLatex: "\\log_bx=\\frac{\\ln x}{\\ln b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ],
      tags: [
        "C9",
        "C9.4",
        "definition",
        "C9.4-D",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.4-H: Type the real-power definition for base $b$.",
      promptLatex: "b>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["b^x=e^{x\\ln b}"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.4 Other bases, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This handles irrational exponents.",
      solutionLatex: "b^x=e^{x\\ln b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ],
      tags: ["C9", "C9.4", "theorem", "C9.4-H", "exam-style", "authored-c9-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C9.4-H: Enter $\\left.\\frac{d}{dx}2^x\\right|_{x=0}$ as a decimal.",
      promptLatex: "\\left.\\frac{d}{dx}2^x\\right|_{x=0}",
      validation: {
        kind: "numeric",
        expected: 0.693147,
        tolerance: 0.001
      },
      hints: [
        "For C9.4 Other bases, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "$d(2^x)/dx=(\\ln2)2^x$, so the value at $0$ is $\\ln2$.",
      solutionLatex: "\\ln2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ],
      tags: ["C9", "C9.4", "theorem", "C9.4-H", "exam-style", "authored-c9-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.4-H: Choose the change-of-base formula.",
      promptLatex: "\\log_bx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003113-a",
          label: "A",
          bodyMarkdown: "$\\log_bx=\\frac{\\ln x}{\\ln b}$."
        },
        {
          id: "00000007-0000-4000-8000-000000003113-b",
          label: "B",
          bodyMarkdown: "$\\log_bx=\\ln x\\ln b$."
        },
        {
          id: "00000007-0000-4000-8000-000000003113-c",
          label: "C",
          bodyMarkdown: "$\\log_bx=\\frac{\\ln b}{\\ln x}$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003113-a"]
      },
      hints: [
        "For C9.4 Other bases, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The denominator is the logarithm of the base.",
      solutionLatex: "\\frac{\\ln x}{\\ln b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ],
      tags: ["C9", "C9.4", "theorem", "C9.4-H", "exam-style", "authored-c9-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.4-H: Fill the derivative derivation for $b^x$.",
      promptLatex: "b^x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031291",
            promptMarkdown: "Exponential rewrite.",
            acceptedLatex: ["b^x=e^{x\\ln b}"],
            hintMarkdown: "Rewrite using the C9.4 definition."
          },
          {
            id: "00000012-0000-4000-8000-000000031292",
            promptMarkdown: "Derivative after differentiating $e^{x\\ln b}$.",
            acceptedLatex: ["(\\ln b)e^{x\\ln b}"],
            hintMarkdown: "Differentiate by the chain rule."
          },
          {
            id: "00000012-0000-4000-8000-000000031293",
            promptMarkdown: "Final derivative.",
            acceptedLatex: ["(\\ln b)b^x"],
            hintMarkdown: "Substitute back to $b^x$."
          }
        ]
      },
      hints: [
        "For C9.4 Other bases, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The base must satisfy $b>0$.",
      solutionLatex: "\\frac{d}{dx}b^x=(\\ln b)b^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ],
      tags: ["C9", "C9.4", "theorem", "C9.4-H", "exam-style", "authored-c9-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.4-H: Type the change-of-base formula.",
      promptLatex: "b>0,\\ b\\ne1",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\log_bx=\\frac{\\ln x}{\\ln b}"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.4 Other bases, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This replaces the restrictive early log definition.",
      solutionLatex: "\\log_bx=\\frac{\\ln x}{\\ln b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ],
      tags: ["C9", "C9.4", "theorem", "C9.4-H", "exam-style", "authored-c9-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.4-C: Type the real-power definition for base $b$.",
      promptLatex: "b>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["b^x=e^{x\\ln b}"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.4 Other bases, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This handles irrational exponents.",
      solutionLatex: "b^x=e^{x\\ln b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ],
      tags: [
        "C9",
        "C9.4",
        "computation",
        "C9.4-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C9.4-C: Enter $\\left.\\frac{d}{dx}2^x\\right|_{x=0}$ as a decimal.",
      promptLatex: "\\left.\\frac{d}{dx}2^x\\right|_{x=0}",
      validation: {
        kind: "numeric",
        expected: 0.693147,
        tolerance: 0.001
      },
      hints: [
        "For C9.4 Other bases, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "$d(2^x)/dx=(\\ln2)2^x$, so the value at $0$ is $\\ln2$.",
      solutionLatex: "\\ln2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ],
      tags: [
        "C9",
        "C9.4",
        "computation",
        "C9.4-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.4-C: Choose the change-of-base formula.",
      promptLatex: "\\log_bx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003123-a",
          label: "A",
          bodyMarkdown: "$\\log_bx=\\frac{\\ln x}{\\ln b}$."
        },
        {
          id: "00000007-0000-4000-8000-000000003123-b",
          label: "B",
          bodyMarkdown: "$\\log_bx=\\ln x\\ln b$."
        },
        {
          id: "00000007-0000-4000-8000-000000003123-c",
          label: "C",
          bodyMarkdown: "$\\log_bx=\\frac{\\ln b}{\\ln x}$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003123-a"]
      },
      hints: [
        "For C9.4 Other bases, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The denominator is the logarithm of the base.",
      solutionLatex: "\\frac{\\ln x}{\\ln b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ],
      tags: [
        "C9",
        "C9.4",
        "computation",
        "C9.4-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.4-C: Fill the derivative derivation for $b^x$.",
      promptLatex: "b^x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031391",
            promptMarkdown: "Exponential rewrite.",
            acceptedLatex: ["b^x=e^{x\\ln b}"],
            hintMarkdown: "Rewrite using the C9.4 definition."
          },
          {
            id: "00000012-0000-4000-8000-000000031392",
            promptMarkdown: "Derivative after differentiating $e^{x\\ln b}$.",
            acceptedLatex: ["(\\ln b)e^{x\\ln b}"],
            hintMarkdown: "Differentiate by the chain rule."
          },
          {
            id: "00000012-0000-4000-8000-000000031393",
            promptMarkdown: "Final derivative.",
            acceptedLatex: ["(\\ln b)b^x"],
            hintMarkdown: "Substitute back to $b^x$."
          }
        ]
      },
      hints: [
        "For C9.4 Other bases, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The base must satisfy $b>0$.",
      solutionLatex: "\\frac{d}{dx}b^x=(\\ln b)b^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ],
      tags: [
        "C9",
        "C9.4",
        "computation",
        "C9.4-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.4-C: Type the change-of-base formula.",
      promptLatex: "b>0,\\ b\\ne1",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\log_bx=\\frac{\\ln x}{\\ln b}"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.4 Other bases, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This replaces the restrictive early log definition.",
      solutionLatex: "\\log_bx=\\frac{\\ln x}{\\ln b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ],
      tags: [
        "C9",
        "C9.4",
        "computation",
        "C9.4-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.5-C: Type the logarithmic integral rule.",
      promptLatex: "f(x)\\ne0",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.5 Integration and ln, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown:
        "The absolute value is required on intervals where $f$ may be negative.",
      solutionLatex: "\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ],
      tags: [
        "C9",
        "C9.5",
        "computation",
        "C9.5-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C9.5-C: Enter the value of $\\int_1^e\\frac1x\\,dx$.",
      promptLatex: "\\int_1^e\\frac1x\\,dx",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "For C9.5 Integration and ln, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown:
        "The antiderivative is $\\ln x$, so the value is $\\ln e-\\ln1=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ],
      tags: [
        "C9",
        "C9.5",
        "computation",
        "C9.5-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.5-C: Choose the correct absolute-value warning.",
      promptLatex: "\\int\\frac{f'}{f}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003133-a",
          label: "A",
          bodyMarkdown: "Use $\\ln|f(x)|$ because $d(\\ln|x|)/dx=1/x$ away from zero."
        },
        {
          id: "00000007-0000-4000-8000-000000003133-b",
          label: "B",
          bodyMarkdown: "Use $\\ln f(x)$ even across zeros of $f$."
        },
        {
          id: "00000007-0000-4000-8000-000000003133-c",
          label: "C",
          bodyMarkdown: "Never use absolute values inside logarithms."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003133-a"]
      },
      hints: [
        "For C9.5 Integration and ln, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The formula is valid on intervals where $f$ is never zero.",
      solutionLatex: "\\ln|f(x)|+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ],
      tags: [
        "C9",
        "C9.5",
        "computation",
        "C9.5-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.5-C: Fill the tangent integral calculation.",
      promptLatex: "\\int\\tan x\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031491",
            promptMarkdown: "Ratio form.",
            acceptedLatex: ["\\int\\frac{\\sin x}{\\cos x}\\,dx"],
            hintMarkdown: "Rewrite tangent using sine and cosine."
          },
          {
            id: "00000012-0000-4000-8000-000000031492",
            promptMarkdown: "Prepared $f'/f$ form.",
            acceptedLatex: ["-\\int\\frac{-\\sin x}{\\cos x}\\,dx"],
            hintMarkdown: "Create the derivative of $\\cos x$ in the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000031493",
            promptMarkdown: "Final antiderivative.",
            acceptedLatex: ["-\\ln|\\cos x|+C"],
            hintMarkdown: "Apply the logarithmic integral rule."
          }
        ]
      },
      hints: [
        "For C9.5 Integration and ln, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "Equivalently, this is $\\ln|\\sec x|+C$.",
      solutionLatex: "-\\ln|\\cos x|+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ],
      tags: [
        "C9",
        "C9.5",
        "computation",
        "C9.5-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.5-C: Type the notes' antiderivative of $\\sec x$.",
      promptLatex: "\\int\\sec x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\ln|\\sec x+\\tan x|+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.5 Integration and ln, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "Multiply by $(\\sec x+\\tan x)/(\\sec x+\\tan x)$.",
      solutionLatex: "\\ln|\\sec x+\\tan x|+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ],
      tags: [
        "C9",
        "C9.5",
        "computation",
        "C9.5-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C9.6-C: Type the first logarithmic-differentiation line for $y=10^x$.",
      promptLatex: "y=10^x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\ln y=x\\ln10"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.6 Logarithmic differentiation, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "Taking logs turns the power into a product.",
      solutionLatex: "\\ln y=x\\ln10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ],
      tags: [
        "C9",
        "C9.6",
        "computation",
        "C9.6-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C9.6-C: Enter $\\left.\\frac{d}{dx}10^x\\right|_{x=0}$ as a decimal.",
      promptLatex: "\\frac{d}{dx}10^x\\bigg|_{x=0}",
      validation: {
        kind: "numeric",
        expected: 2.302585,
        tolerance: 0.001
      },
      hints: [
        "For C9.6 Logarithmic differentiation, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The derivative is $(\\ln10)10^x$.",
      solutionLatex: "\\ln10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ],
      tags: [
        "C9",
        "C9.6",
        "computation",
        "C9.6-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.6-C: Choose the correct domain warning.",
      promptLatex: "\\ln y",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003143-a",
          label: "A",
          bodyMarkdown:
            "Logarithmic differentiation assumes $y>0$ on the interval being considered."
        },
        {
          id: "00000007-0000-4000-8000-000000003143-b",
          label: "B",
          bodyMarkdown:
            "Logarithmic differentiation is valid for negative $y$ without modification."
        },
        {
          id: "00000007-0000-4000-8000-000000003143-c",
          label: "C",
          bodyMarkdown: "Taking logs removes all domain restrictions."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003143-a"]
      },
      hints: [
        "For C9.6 Logarithmic differentiation, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The natural logarithm only accepts positive inputs.",
      solutionLatex: "y>0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ],
      tags: [
        "C9",
        "C9.6",
        "computation",
        "C9.6-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.6-C: Fill the logarithmic differentiation of $10^x$.",
      promptLatex: "y=10^x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031591",
            promptMarkdown: "Logged equation.",
            acceptedLatex: ["\\ln y=x\\ln10"],
            hintMarkdown: "Take $\\ln$ of both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000031592",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["\\frac{1}{y}\\frac{dy}{dx}=\\ln10"],
            hintMarkdown: "Differentiate implicitly."
          },
          {
            id: "00000012-0000-4000-8000-000000031593",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac{dy}{dx}=(\\ln10)10^x"],
            hintMarkdown: "Multiply by $y$ and substitute $y=10^x$."
          }
        ]
      },
      hints: [
        "For C9.6 Logarithmic differentiation, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This agrees with differentiating $e^{x\\ln10}$.",
      solutionLatex: "\\frac{dy}{dx}=(\\ln10)10^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ],
      tags: [
        "C9",
        "C9.6",
        "computation",
        "C9.6-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.6-C: Type the derivative of $10^x$.",
      promptLatex: "\\frac{d}{dx}10^x",
      validation: {
        kind: "latex",
        acceptedLatex: ["(\\ln10)10^x"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.6 Logarithmic differentiation, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The multiplier is the logarithm of the base.",
      solutionLatex: "(\\ln10)10^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ],
      tags: [
        "C9",
        "C9.6",
        "computation",
        "C9.6-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.7-A: Type the log-transform strategy for a power limit.",
      promptLatex: "a(x)>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim a(x)^{b(x)}=\\exp\\left(\\lim b(x)\\ln a(x)\\right)"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.7 Indeterminate powers, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "Evaluate the exponent limit, then exponentiate.",
      solutionLatex: "\\lim a(x)^{b(x)}=\\exp\\left(\\lim b(x)\\ln a(x)\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ],
      tags: [
        "C9",
        "C9.7",
        "application",
        "C9.7-A",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000003152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C9.7-A: Enter $\\lim_{x\\to0^+}x^{2x}$.",
      promptLatex: "\\lim_{x\\to0^+}x^{2x}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "For C9.7 Indeterminate powers, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown:
        "The exponent limit $\\lim 2x\\ln x$ is $0$, so the answer is $e^0$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ],
      tags: [
        "C9",
        "C9.7",
        "application",
        "C9.7-A",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.7-A: Choose the correct power-limit warning.",
      promptLatex: "0^0,\\ 1^\\infty,\\ \\infty^0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003153-a",
          label: "A",
          bodyMarkdown:
            "$0^0$, $1^\\infty$, and $\\infty^0$ are indeterminate power forms."
        },
        {
          id: "00000007-0000-4000-8000-000000003153-b",
          label: "B",
          bodyMarkdown: "$0^0$ always equals $1$ in limit problems."
        },
        {
          id: "00000007-0000-4000-8000-000000003153-c",
          label: "C",
          bodyMarkdown: "$1^\\infty$ always equals $1$ in limit problems."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003153-a"]
      },
      hints: [
        "For C9.7 Indeterminate powers, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown:
        "Different examples of the same form can have different limits.",
      solutionLatex: "\\text{indeterminate}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ],
      tags: [
        "C9",
        "C9.7",
        "application",
        "C9.7-A",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.7-A: Fill the log-transform evaluation.",
      promptLatex: "\\lim_{x\\to0^+}x^{2x}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031691",
            promptMarkdown: "Transformed limit.",
            acceptedLatex: ["\\exp(\\lim_{x\\to0^+}2x\\ln x)"],
            hintMarkdown: "Rewrite $x^{2x}$ using $\\exp(\\ln(\\cdot))$."
          },
          {
            id: "00000012-0000-4000-8000-000000031692",
            promptMarkdown: "Quotient form.",
            acceptedLatex: ["\\lim_{x\\to0^+}\\frac{\\ln x}{1/(2x)}"],
            hintMarkdown: "Write $2x\\ln x$ as a quotient for L'Hopital."
          },
          {
            id: "00000012-0000-4000-8000-000000031693",
            promptMarkdown: "Final limit.",
            acceptedLatex: ["1"],
            hintMarkdown: "The exponent limit is $0$, so exponentiate."
          }
        ]
      },
      hints: [
        "For C9.7 Indeterminate powers, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown:
        "The original $0^0$ form is indeterminate, but this example tends to $1$.",
      solutionLatex: "\\lim_{x\\to0^+}x^{2x}=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ],
      tags: [
        "C9",
        "C9.7",
        "application",
        "C9.7-A",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.7-A: Type the value of $\\lim_{x\\to0^+}(e^{-1/x})^x$.",
      promptLatex: "\\lim_{x\\to0^+}(e^{-1/x})^x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac1e", "1/e"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.7 Indeterminate powers, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "$(e^{-1/x})^x=e^{-1}$ for $x>0$.",
      solutionLatex: "\\frac1e",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ],
      tags: [
        "C9",
        "C9.7",
        "application",
        "C9.7-A",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.7-C: Type the log-transform strategy for a power limit.",
      promptLatex: "a(x)>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim a(x)^{b(x)}=\\exp\\left(\\lim b(x)\\ln a(x)\\right)"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.7 Indeterminate powers, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "Evaluate the exponent limit, then exponentiate.",
      solutionLatex: "\\lim a(x)^{b(x)}=\\exp\\left(\\lim b(x)\\ln a(x)\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ],
      tags: [
        "C9",
        "C9.7",
        "computation",
        "C9.7-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000003162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C9.7-C: Enter $\\lim_{x\\to0^+}x^{2x}$.",
      promptLatex: "\\lim_{x\\to0^+}x^{2x}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "For C9.7 Indeterminate powers, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown:
        "The exponent limit $\\lim 2x\\ln x$ is $0$, so the answer is $e^0$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ],
      tags: [
        "C9",
        "C9.7",
        "computation",
        "C9.7-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.7-C: Choose the correct power-limit warning.",
      promptLatex: "0^0,\\ 1^\\infty,\\ \\infty^0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003163-a",
          label: "A",
          bodyMarkdown:
            "$0^0$, $1^\\infty$, and $\\infty^0$ are indeterminate power forms."
        },
        {
          id: "00000007-0000-4000-8000-000000003163-b",
          label: "B",
          bodyMarkdown: "$0^0$ always equals $1$ in limit problems."
        },
        {
          id: "00000007-0000-4000-8000-000000003163-c",
          label: "C",
          bodyMarkdown: "$1^\\infty$ always equals $1$ in limit problems."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003163-a"]
      },
      hints: [
        "For C9.7 Indeterminate powers, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown:
        "Different examples of the same form can have different limits.",
      solutionLatex: "\\text{indeterminate}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ],
      tags: [
        "C9",
        "C9.7",
        "computation",
        "C9.7-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.7-C: Fill the log-transform evaluation.",
      promptLatex: "\\lim_{x\\to0^+}x^{2x}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031791",
            promptMarkdown: "Transformed limit.",
            acceptedLatex: ["\\exp(\\lim_{x\\to0^+}2x\\ln x)"],
            hintMarkdown: "Rewrite $x^{2x}$ using $\\exp(\\ln(\\cdot))$."
          },
          {
            id: "00000012-0000-4000-8000-000000031792",
            promptMarkdown: "Quotient form.",
            acceptedLatex: ["\\lim_{x\\to0^+}\\frac{\\ln x}{1/(2x)}"],
            hintMarkdown: "Write $2x\\ln x$ as a quotient for L'Hopital."
          },
          {
            id: "00000012-0000-4000-8000-000000031793",
            promptMarkdown: "Final limit.",
            acceptedLatex: ["1"],
            hintMarkdown: "The exponent limit is $0$, so exponentiate."
          }
        ]
      },
      hints: [
        "For C9.7 Indeterminate powers, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown:
        "The original $0^0$ form is indeterminate, but this example tends to $1$.",
      solutionLatex: "\\lim_{x\\to0^+}x^{2x}=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ],
      tags: [
        "C9",
        "C9.7",
        "computation",
        "C9.7-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.7-C: Type the value of $\\lim_{x\\to0^+}(e^{-1/x})^x$.",
      promptLatex: "\\lim_{x\\to0^+}(e^{-1/x})^x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac1e", "1/e"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.7 Indeterminate powers, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "$(e^{-1/x})^x=e^{-1}$ for $x>0$.",
      solutionLatex: "\\frac1e",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ],
      tags: [
        "C9",
        "C9.7",
        "computation",
        "C9.7-C",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.P-Q: Type the C9 mixed-problem strategy.",
      promptLatex: "C9\\text{ checklist}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\text{rewrite in }\\ln\\text{ and }e^x\\to\\text{differentiate/integrate/limit}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.P Problems for Chapter 9, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown:
        "The standard rewrite controls other bases, log differentiation, and power limits.",
      solutionLatex:
        "\\text{rewrite in }\\ln\\text{ and }e^x\\to\\text{differentiate/integrate/limit}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ],
      tags: [
        "C9",
        "C9.P",
        "computation",
        "C9.P-Q",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C9.P-Q: As a C9 review, enter $\\lim_{x\\to\\infty}x^{1/x}$.",
      promptLatex: "\\lim_{x\\to\\infty}x^{1/x}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "For C9.P Problems for Chapter 9, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The log is $\\ln x/x\\to0$, so the limit is $e^0=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ],
      tags: [
        "C9",
        "C9.P",
        "computation",
        "C9.P-Q",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.P-Q: Choose the safest C9 exam habit.",
      promptLatex: "\\log_bx,\\ b^x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003173-a",
          label: "A",
          bodyMarkdown:
            "Convert other bases to $\\ln$ and $e^x$ before differentiating or taking limits."
        },
        {
          id: "00000007-0000-4000-8000-000000003173-b",
          label: "B",
          bodyMarkdown: "Avoid natural logarithms when bases are not $e$."
        },
        {
          id: "00000007-0000-4000-8000-000000003173-c",
          label: "C",
          bodyMarkdown: "Treat $a^x$ as if its derivative were always $a^x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003173-a"]
      },
      hints: [
        "For C9.P Problems for Chapter 9, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown:
        "The natural log and exponential definitions power the whole chapter.",
      solutionLatex: "\\ln\\text{ and }e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ],
      tags: [
        "C9",
        "C9.P",
        "computation",
        "C9.P-Q",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.P-Q: Fill the C9 rewrite-and-differentiate review.",
      promptLatex: "y=2^x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031891",
            promptMarkdown: "Rewrite.",
            acceptedLatex: ["2^x=e^{x\\ln2}"],
            hintMarkdown: "Use $b^x=e^{x\\ln b}$."
          },
          {
            id: "00000012-0000-4000-8000-000000031892",
            promptMarkdown: "Derivative before substituting back.",
            acceptedLatex: ["(\\ln2)e^{x\\ln2}"],
            hintMarkdown: "Differentiate by the chain rule."
          },
          {
            id: "00000012-0000-4000-8000-000000031893",
            promptMarkdown: "Final derivative.",
            acceptedLatex: ["(\\ln2)2^x"],
            hintMarkdown: "Return to the original base."
          }
        ]
      },
      hints: [
        "For C9.P Problems for Chapter 9, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "This is the core other-base derivative rule.",
      solutionLatex: "\\frac{d}{dx}2^x=(\\ln2)2^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ],
      tags: [
        "C9",
        "C9.P",
        "computation",
        "C9.P-Q",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C9.P-Q: Type the C9 logarithmic antiderivative.",
      promptLatex: "\\int\\frac1x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int\\frac1x\\,dx=\\ln|x|+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C9.P Problems for Chapter 9, rewrite the expression in terms of natural ln and exp before differentiating, integrating, or taking a limit.",
        "Apply the log laws or logarithmic differentiation; for an indeterminate power, take ln of both sides first.",
        "Carry the rewrite through and convert back to the requested base. Type log/exp answers in Maple-style input, watching bases and absolute values, and check the preview."
      ],
      solutionMarkdown: "The formula holds on intervals not containing zero.",
      solutionLatex: "\\int\\frac1x\\,dx=\\ln|x|+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ],
      tags: [
        "C9",
        "C9.P",
        "computation",
        "C9.P-Q",
        "exam-style",
        "authored-c9-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000014",
      title: "C9 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000003031",
        "00000007-0000-4000-8000-000000003032",
        "00000007-0000-4000-8000-000000003033",
        "00000007-0000-4000-8000-000000003034",
        "00000007-0000-4000-8000-000000003035",
        "00000007-0000-4000-8000-000000003041"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9",
          note: "C9"
        }
      ],
      tags: ["C9", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000014",
      widgetKey: "log-exp",
      title: "C9: Log and Exponential Visualiser",
      promptMarkdown:
        "Use the log and exponential visualiser to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9",
          note: "C9"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000014",
      widgetKey: "c9-powers-logs",
      title: "C9: c9 powers logs",
      promptMarkdown:
        "Use the c9 powers logs to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9",
          note: "C9"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000014",
      widgetKey: "c9-natural-log",
      title: "C9: c9 natural log",
      promptMarkdown:
        "Use the c9 natural log to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9",
          note: "C9"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000126",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000014",
      widgetKey: "c9-exponential",
      title: "C9: c9 exponential",
      promptMarkdown:
        "Use the c9 exponential to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9",
          note: "C9"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000127",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000014",
      widgetKey: "c9-other-bases",
      title: "C9: c9 other bases",
      promptMarkdown:
        "Use the c9 other bases to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9",
          note: "C9"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000128",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000014",
      widgetKey: "c9-integration-ln",
      title: "C9: c9 integration ln",
      promptMarkdown:
        "Use the c9 integration ln to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9",
          note: "C9"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000129",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000014",
      widgetKey: "c9-log-diff",
      title: "C9: c9 log diff",
      promptMarkdown:
        "Use the c9 log diff to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9",
          note: "C9"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000130",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000014",
      widgetKey: "c9-indeterminate",
      title: "C9: c9 indeterminate",
      promptMarkdown:
        "Use the c9 indeterminate to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9",
          note: "C9"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000014",
      widgetKey: "secant-tangent",
      title: "C9: Secant to Tangent Explorer",
      promptMarkdown:
        "Use the secant to tangent explorer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9",
          note: "C9"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000003031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003031",
      title: "C9.1-T C9 answer help",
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
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003032",
      title: "C9.1-T C9 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003033",
      title: "C9.1-T C9 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003034",
      title: "C9.1-T C9 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003035",
      title: "C9.1-T C9 answer help",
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
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003041",
      title: "C9.2-D C9 answer help",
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
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003042",
      title: "C9.2-D C9 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003043",
      title: "C9.2-D C9 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003044",
      title: "C9.2-D C9 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003045",
      title: "C9.2-D C9 answer help",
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
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003051",
      title: "C9.2-H C9 answer help",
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
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003052",
      title: "C9.2-H C9 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003053",
      title: "C9.2-H C9 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003054",
      title: "C9.2-H C9 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003055",
      title: "C9.2-H C9 answer help",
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
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003061",
      title: "C9.2-C C9 answer help",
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
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003062",
      title: "C9.2-C C9 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003063",
      title: "C9.2-C C9 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003064",
      title: "C9.2-C C9 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003065",
      title: "C9.2-C C9 answer help",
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
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003071",
      title: "C9.3-D C9 answer help",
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
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003072",
      title: "C9.3-D C9 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003073",
      title: "C9.3-D C9 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003074",
      title: "C9.3-D C9 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003075",
      title: "C9.3-D C9 answer help",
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
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003081",
      title: "C9.3-H C9 answer help",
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
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003082",
      title: "C9.3-H C9 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003083",
      title: "C9.3-H C9 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003084",
      title: "C9.3-H C9 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003085",
      title: "C9.3-H C9 answer help",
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
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003091",
      title: "C9.3-C C9 answer help",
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
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003092",
      title: "C9.3-C C9 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003093",
      title: "C9.3-C C9 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003094",
      title: "C9.3-C C9 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003095",
      title: "C9.3-C C9 answer help",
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
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003101",
      title: "C9.4-D C9 answer help",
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
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003102",
      title: "C9.4-D C9 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003103",
      title: "C9.4-D C9 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003104",
      title: "C9.4-D C9 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003105",
      title: "C9.4-D C9 answer help",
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
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003111",
      title: "C9.4-H C9 answer help",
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
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003112",
      title: "C9.4-H C9 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003113",
      title: "C9.4-H C9 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003114",
      title: "C9.4-H C9 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003115",
      title: "C9.4-H C9 answer help",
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
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003121",
      title: "C9.4-C C9 answer help",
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
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003122",
      title: "C9.4-C C9 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003123",
      title: "C9.4-C C9 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003124",
      title: "C9.4-C C9 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003125",
      title: "C9.4-C C9 answer help",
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
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003131",
      title: "C9.5-C C9 answer help",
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
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003132",
      title: "C9.5-C C9 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003133",
      title: "C9.5-C C9 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003134",
      title: "C9.5-C C9 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003135",
      title: "C9.5-C C9 answer help",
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
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003141",
      title: "C9.6-C C9 answer help",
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
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003142",
      title: "C9.6-C C9 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003143",
      title: "C9.6-C C9 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003144",
      title: "C9.6-C C9 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003145",
      title: "C9.6-C C9 answer help",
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
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003151",
      title: "C9.7-A C9 answer help",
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
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003152",
      title: "C9.7-A C9 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003153",
      title: "C9.7-A C9 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003154",
      title: "C9.7-A C9 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003155",
      title: "C9.7-A C9 answer help",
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
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003161",
      title: "C9.7-C C9 answer help",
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
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003162",
      title: "C9.7-C C9 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003163",
      title: "C9.7-C C9 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003164",
      title: "C9.7-C C9 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003165",
      title: "C9.7-C C9 answer help",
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
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003171",
      title: "C9.P-Q C9 answer help",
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
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003172",
      title: "C9.P-Q C9 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003173",
      title: "C9.P-Q C9 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003174",
      title: "C9.P-Q C9 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003175",
      title: "C9.P-Q C9 answer help",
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
          sectionCode: "C9.P",
          note: "C9.P-Q"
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
    id: "00000008-0000-4000-8000-000000000014",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c9-boss",
    title: "C9 Boss Fight: Logarithmic and Exponential Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000014",
    questionIds: [
      "00000007-0000-4000-8000-000000003031",
      "00000007-0000-4000-8000-000000003032",
      "00000007-0000-4000-8000-000000003033",
      "00000007-0000-4000-8000-000000003035",
      "00000007-0000-4000-8000-000000003041",
      "00000007-0000-4000-8000-000000003042",
      "00000007-0000-4000-8000-000000003043",
      "00000007-0000-4000-8000-000000003045",
      "00000007-0000-4000-8000-000000003051",
      "00000007-0000-4000-8000-000000003052"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000015"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C9",
        note: "C9"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C9.1-T#304",
      code: "C9.1-T",
      chapterCode: "C9",
      sectionCode: "C9.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003031",
        "00000007-0000-4000-8000-000000003032",
        "00000007-0000-4000-8000-000000003033",
        "00000007-0000-4000-8000-000000003034",
        "00000007-0000-4000-8000-000000003035"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c9-powers-logs",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003031",
        "00000007-0000-4000-8000-000000003032",
        "00000007-0000-4000-8000-000000003033",
        "00000007-0000-4000-8000-000000003035"
      ]
    },
    {
      leafKey: "C9.2-D#305",
      code: "C9.2-D",
      chapterCode: "C9",
      sectionCode: "C9.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003041",
        "00000007-0000-4000-8000-000000003042",
        "00000007-0000-4000-8000-000000003043",
        "00000007-0000-4000-8000-000000003044",
        "00000007-0000-4000-8000-000000003045"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c9-natural-log",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003041",
        "00000007-0000-4000-8000-000000003042",
        "00000007-0000-4000-8000-000000003043",
        "00000007-0000-4000-8000-000000003045"
      ]
    },
    {
      leafKey: "C9.2-H#306",
      code: "C9.2-H",
      chapterCode: "C9",
      sectionCode: "C9.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003051",
        "00000007-0000-4000-8000-000000003052",
        "00000007-0000-4000-8000-000000003053",
        "00000007-0000-4000-8000-000000003054",
        "00000007-0000-4000-8000-000000003055"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c9-natural-log",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003051",
        "00000007-0000-4000-8000-000000003052",
        "00000007-0000-4000-8000-000000003053",
        "00000007-0000-4000-8000-000000003055"
      ]
    },
    {
      leafKey: "C9.2-C#307",
      code: "C9.2-C",
      chapterCode: "C9",
      sectionCode: "C9.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003061",
        "00000007-0000-4000-8000-000000003062",
        "00000007-0000-4000-8000-000000003063",
        "00000007-0000-4000-8000-000000003064",
        "00000007-0000-4000-8000-000000003065"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c9-natural-log",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003061",
        "00000007-0000-4000-8000-000000003062",
        "00000007-0000-4000-8000-000000003063",
        "00000007-0000-4000-8000-000000003065"
      ]
    },
    {
      leafKey: "C9.3-D#308",
      code: "C9.3-D",
      chapterCode: "C9",
      sectionCode: "C9.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003071",
        "00000007-0000-4000-8000-000000003072",
        "00000007-0000-4000-8000-000000003073",
        "00000007-0000-4000-8000-000000003074",
        "00000007-0000-4000-8000-000000003075"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c9-exponential",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003071",
        "00000007-0000-4000-8000-000000003072",
        "00000007-0000-4000-8000-000000003073",
        "00000007-0000-4000-8000-000000003075"
      ]
    },
    {
      leafKey: "C9.3-H#309",
      code: "C9.3-H",
      chapterCode: "C9",
      sectionCode: "C9.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003081",
        "00000007-0000-4000-8000-000000003082",
        "00000007-0000-4000-8000-000000003083",
        "00000007-0000-4000-8000-000000003084",
        "00000007-0000-4000-8000-000000003085"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c9-exponential",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003081",
        "00000007-0000-4000-8000-000000003082",
        "00000007-0000-4000-8000-000000003083",
        "00000007-0000-4000-8000-000000003085"
      ]
    },
    {
      leafKey: "C9.3-C#310",
      code: "C9.3-C",
      chapterCode: "C9",
      sectionCode: "C9.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003091",
        "00000007-0000-4000-8000-000000003092",
        "00000007-0000-4000-8000-000000003093",
        "00000007-0000-4000-8000-000000003094",
        "00000007-0000-4000-8000-000000003095"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c9-exponential",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003091",
        "00000007-0000-4000-8000-000000003092",
        "00000007-0000-4000-8000-000000003093",
        "00000007-0000-4000-8000-000000003095"
      ]
    },
    {
      leafKey: "C9.4-D#311",
      code: "C9.4-D",
      chapterCode: "C9",
      sectionCode: "C9.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003101",
        "00000007-0000-4000-8000-000000003102",
        "00000007-0000-4000-8000-000000003103",
        "00000007-0000-4000-8000-000000003104",
        "00000007-0000-4000-8000-000000003105"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c9-other-bases",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003101",
        "00000007-0000-4000-8000-000000003102",
        "00000007-0000-4000-8000-000000003103",
        "00000007-0000-4000-8000-000000003105"
      ]
    },
    {
      leafKey: "C9.4-H#312",
      code: "C9.4-H",
      chapterCode: "C9",
      sectionCode: "C9.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003111",
        "00000007-0000-4000-8000-000000003112",
        "00000007-0000-4000-8000-000000003113",
        "00000007-0000-4000-8000-000000003114",
        "00000007-0000-4000-8000-000000003115"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c9-other-bases",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003111",
        "00000007-0000-4000-8000-000000003112",
        "00000007-0000-4000-8000-000000003113",
        "00000007-0000-4000-8000-000000003115"
      ]
    },
    {
      leafKey: "C9.4-C#313",
      code: "C9.4-C",
      chapterCode: "C9",
      sectionCode: "C9.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003121",
        "00000007-0000-4000-8000-000000003122",
        "00000007-0000-4000-8000-000000003123",
        "00000007-0000-4000-8000-000000003124",
        "00000007-0000-4000-8000-000000003125"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c9-other-bases",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003121",
        "00000007-0000-4000-8000-000000003122",
        "00000007-0000-4000-8000-000000003123",
        "00000007-0000-4000-8000-000000003125"
      ]
    },
    {
      leafKey: "C9.5-C#314",
      code: "C9.5-C",
      chapterCode: "C9",
      sectionCode: "C9.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003131",
        "00000007-0000-4000-8000-000000003132",
        "00000007-0000-4000-8000-000000003133",
        "00000007-0000-4000-8000-000000003134",
        "00000007-0000-4000-8000-000000003135"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c9-integration-ln",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003131",
        "00000007-0000-4000-8000-000000003132",
        "00000007-0000-4000-8000-000000003133",
        "00000007-0000-4000-8000-000000003135"
      ]
    },
    {
      leafKey: "C9.6-C#315",
      code: "C9.6-C",
      chapterCode: "C9",
      sectionCode: "C9.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003141",
        "00000007-0000-4000-8000-000000003142",
        "00000007-0000-4000-8000-000000003143",
        "00000007-0000-4000-8000-000000003144",
        "00000007-0000-4000-8000-000000003145"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c9-log-diff",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003141",
        "00000007-0000-4000-8000-000000003142",
        "00000007-0000-4000-8000-000000003143",
        "00000007-0000-4000-8000-000000003145"
      ]
    },
    {
      leafKey: "C9.7-A#316",
      code: "C9.7-A",
      chapterCode: "C9",
      sectionCode: "C9.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003151",
        "00000007-0000-4000-8000-000000003152",
        "00000007-0000-4000-8000-000000003153",
        "00000007-0000-4000-8000-000000003154",
        "00000007-0000-4000-8000-000000003155"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c9-indeterminate",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003151",
        "00000007-0000-4000-8000-000000003152",
        "00000007-0000-4000-8000-000000003153",
        "00000007-0000-4000-8000-000000003155"
      ]
    },
    {
      leafKey: "C9.7-C#317",
      code: "C9.7-C",
      chapterCode: "C9",
      sectionCode: "C9.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003161",
        "00000007-0000-4000-8000-000000003162",
        "00000007-0000-4000-8000-000000003163",
        "00000007-0000-4000-8000-000000003164",
        "00000007-0000-4000-8000-000000003165"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c9-indeterminate",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003161",
        "00000007-0000-4000-8000-000000003162",
        "00000007-0000-4000-8000-000000003163",
        "00000007-0000-4000-8000-000000003165"
      ]
    },
    {
      leafKey: "C9.P-Q#318",
      code: "C9.P-Q",
      chapterCode: "C9",
      sectionCode: "C9.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003171",
        "00000007-0000-4000-8000-000000003172",
        "00000007-0000-4000-8000-000000003173",
        "00000007-0000-4000-8000-000000003174",
        "00000007-0000-4000-8000-000000003175"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "secant-tangent",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003171",
        "00000007-0000-4000-8000-000000003172",
        "00000007-0000-4000-8000-000000003173",
        "00000007-0000-4000-8000-000000003175"
      ]
    }
  ]
};
