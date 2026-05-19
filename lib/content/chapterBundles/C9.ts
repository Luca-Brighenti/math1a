import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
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
  topic: {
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
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.1-T",
      title: "Topic: power laws and logarithm laws as calculus prerequisites",
      order: 311,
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
        "00000007-0000-4000-8000-000000003101",
        "00000007-0000-4000-8000-000000003102",
        "00000007-0000-4000-8000-000000003103",
        "00000007-0000-4000-8000-000000003104",
        "00000007-0000-4000-8000-000000003105"
      ],
      lessonMarkdown:
        "What this means:\nChapter 9 begins by reviewing the algebra of powers and logarithms. For $b>0$ and rational $p/q$ with $q>0$, the notes define\n\n$$b^{p/q}=\\sqrt[q]{b^p}.$$\n\nThe familiar laws are then used as prerequisites: $\\log_b1=0$, $\\log_bb=1$, $\\log_b(xy)=\\log_bx+\\log_by$, $\\log_b(x/y)=\\log_bx-\\log_by$, and $\\log_b(x^r)=r\\log_bx$. The important caveat is that the early definition only handles values known to be powers of $b$ with rational exponent; later sections replace it with a complete definition.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.2-D",
      title:
        "Definitions: natural logarithm via integral/area viewpoint where introduced",
      order: 312,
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
        "00000007-0000-4000-8000-000000003111",
        "00000007-0000-4000-8000-000000003112",
        "00000007-0000-4000-8000-000000003113",
        "00000007-0000-4000-8000-000000003114",
        "00000007-0000-4000-8000-000000003115"
      ],
      lessonMarkdown:
        "What this means:\nThe natural logarithm is defined rigorously by an integral:\n\n$$\\ln x=\\int_1^x\\frac1t\\,dt,\\qquad x>0.$$\n\nFor $x>1$ this is area under $y=1/t$ from $1$ to $x$; for $0<x<1$ the reversed orientation makes the value negative. The domain is $(0,\\infty)$ and the range is all real numbers.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.2-H",
      title:
        "Theorem/proposition family: natural logarithm function properties, logarithm laws, monotonicity, derivative, ...",
      order: 313,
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
        "00000007-0000-4000-8000-000000003121",
        "00000007-0000-4000-8000-000000003122",
        "00000007-0000-4000-8000-000000003123",
        "00000007-0000-4000-8000-000000003124",
        "00000007-0000-4000-8000-000000003125"
      ],
      lessonMarkdown:
        "What this means:\nBy FTC I, $\\ln x$ is differentiable on $(0,\\infty)$ and\n\n$$\\frac{d}{dx}\\ln x=\\frac1x.$$\n\nThe function is increasing, satisfies $\\ln x<0$ for $0<x<1$, $\\ln1=0$, and $\\ln x>0$ for $x>1$. It obeys the logarithm laws $\\ln(xy)=\\ln x+\\ln y$, $\\ln(x/y)=\\ln x-\\ln y$, and $\\ln(x^r)=r\\ln x$ for rational $r$. The number $e$ is defined by the unique solution of $\\ln e=1$.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.2-C",
      title:
        "Worked examples: simplify logarithms and differentiate/integrate ln-related expressions",
      order: 314,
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
        "00000007-0000-4000-8000-000000003131",
        "00000007-0000-4000-8000-000000003132",
        "00000007-0000-4000-8000-000000003133",
        "00000007-0000-4000-8000-000000003134",
        "00000007-0000-4000-8000-000000003135"
      ],
      lessonMarkdown:
        "What this means:\nLogarithm computations combine the derivative $d(\\ln x)/dx=1/x$ with the chain rule. For a positive differentiable function $g$,\n\n$$\\frac{d}{dx}\\ln(g(x))=\\frac{g'(x)}{g(x)}.$$\n\nLog laws are also used to simplify before differentiating, especially products, quotients, and powers.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.3-D",
      title: "Definitions: exponential as inverse of ln",
      order: 315,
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
        "00000007-0000-4000-8000-000000003141",
        "00000007-0000-4000-8000-000000003142",
        "00000007-0000-4000-8000-000000003143",
        "00000007-0000-4000-8000-000000003144",
        "00000007-0000-4000-8000-000000003145"
      ],
      lessonMarkdown:
        "What this means:\nThe exponential function is defined as the inverse of $\\ln:(0,\\infty)\\to\\mathbb R$:\n\n$$\\exp:\\mathbb R\\to(0,\\infty).$$\n\nThus $\\exp(\\ln x)=x$ for $x>0$ and $\\ln(\\exp x)=x$ for all real $x$. Reflecting $y=\\ln x$ in the line $y=x$ gives the graph of $y=\\exp x$.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000316",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.3-H",
      title:
        "Theorem/proposition family: exponential function properties, inverse relation with ln, derivative/integral, a...",
      order: 316,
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
        "00000007-0000-4000-8000-000000003151",
        "00000007-0000-4000-8000-000000003152",
        "00000007-0000-4000-8000-000000003153",
        "00000007-0000-4000-8000-000000003154",
        "00000007-0000-4000-8000-000000003155"
      ],
      lessonMarkdown:
        "What this means:\nThe exponential function satisfies $\\exp0=1$, $\\exp1=e$, $\\exp x\\to\\infty$ as $x\\to\\infty$, and $\\exp x\\to0$ as $x\\to-\\infty$. Differentiating $\\ln(\\exp x)=x$ gives\n\n$$\\frac{d}{dx}\\exp x=\\exp x.$$\n\nThe addition law $\\exp(x+y)=\\exp x\\exp y$ follows from the logarithm product law.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000317",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.3-C",
      title: "Worked examples: differentiate and integrate exponentials",
      order: 317,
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
        "00000007-0000-4000-8000-000000003161",
        "00000007-0000-4000-8000-000000003162",
        "00000007-0000-4000-8000-000000003163",
        "00000007-0000-4000-8000-000000003164",
        "00000007-0000-4000-8000-000000003165"
      ],
      lessonMarkdown:
        "What this means:\nOnce $\\exp x=e^x$, exponential differentiation and integration become direct. The derivative of $e^{kx}$ is $ke^{kx}$, and the antiderivative is $e^{kx}/k+C$ for $k\\ne0$. Always check whether a constant multiplier belongs inside or outside the exponent.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000318",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.4-D",
      title:
        "Definitions: exponentials and logarithms with other bases, including irrational powers and log...",
      order: 318,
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
        "00000007-0000-4000-8000-000000003171",
        "00000007-0000-4000-8000-000000003172",
        "00000007-0000-4000-8000-000000003173",
        "00000007-0000-4000-8000-000000003174",
        "00000007-0000-4000-8000-000000003175"
      ],
      lessonMarkdown:
        "What this means:\nFor any positive base $b$, the notes define real powers by\n\n$$b^x=e^{x\\ln b}.$$\n\nThis extends the rational-power definition to irrational exponents. If $b>0$ and $b\\ne1$, the logarithm $\\log_bx$ is then defined as the inverse of $b^x$ on $(0,\\infty)$.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000319",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.4-H",
      title:
        "Theorem/proposition family: a^x and log_a(x) definitions, laws, change of base, and differentiation rules",
      order: 319,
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
        "00000007-0000-4000-8000-000000003181",
        "00000007-0000-4000-8000-000000003182",
        "00000007-0000-4000-8000-000000003183",
        "00000007-0000-4000-8000-000000003184",
        "00000007-0000-4000-8000-000000003185"
      ],
      lessonMarkdown:
        "What this means:\nThe change-of-base formula is\n\n$$\\log_bx=\\frac{\\ln x}{\\ln b}.$$\n\nTogether with $b^x=e^{x\\ln b}$, this gives the derivative rules\n\n$$\\frac{d}{dx}b^x=(\\ln b)b^x,\\qquad \\frac{d}{dx}\\log_bx=\\frac1{x\\ln b}.$$\n\nThese formulas are valid for $b>0$ and $b\\ne1$ where required.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000320",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.4-C",
      title:
        "Worked examples: change base and differentiate other-base exponential/log functions",
      order: 320,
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
        "00000007-0000-4000-8000-000000003191",
        "00000007-0000-4000-8000-000000003192",
        "00000007-0000-4000-8000-000000003193",
        "00000007-0000-4000-8000-000000003194",
        "00000007-0000-4000-8000-000000003195"
      ],
      lessonMarkdown:
        "What this means:\nOther-base logarithms are best handled by converting to $\\ln$. For example,\n\n$$\\log_2x=\\frac{\\ln x}{\\ln2},$$\n\nso\n\n$$\\frac{d}{dx}\\log_2x=\\frac1{x\\ln2}.$$\n\nThis avoids memorising separate rules for each base.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.5-C",
      title: "Worked examples: integrate forms leading to ln|u|",
      order: 321,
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
        "00000007-0000-4000-8000-000000003201",
        "00000007-0000-4000-8000-000000003202",
        "00000007-0000-4000-8000-000000003203",
        "00000007-0000-4000-8000-000000003204",
        "00000007-0000-4000-8000-000000003205"
      ],
      lessonMarkdown:
        "What this means:\nThe logarithmic integral rule is\n\n$$\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C,$$\n\nprovided $f$ is not zero on the interval. The absolute value matters because $d(\\ln|x|)/dx=1/x$ on any interval not containing zero. The notes use this to compute $\\int\\tan x\\,dx=-\\ln|\\cos x|+C$ and $\\int\\sec x\\,dx=\\ln|\\sec x+\\tan x|+C$.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.6-C",
      title:
        "Worked examples: use logs to differentiate products, quotients, powers, and variable-base/variable...",
      order: 322,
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
        "00000007-0000-4000-8000-000000003211",
        "00000007-0000-4000-8000-000000003212",
        "00000007-0000-4000-8000-000000003213",
        "00000007-0000-4000-8000-000000003214",
        "00000007-0000-4000-8000-000000003215"
      ],
      lessonMarkdown:
        "What this means:\nLogarithmic differentiation is used when $y$ is a product, quotient, power, or variable-base expression. The method is: assume $y>0$, take $\\ln$ of both sides, simplify using log laws, differentiate implicitly, then multiply by $y$. The positivity condition matters because logarithms are only defined for positive inputs.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.7-A",
      title: "Application: indeterminate forms with powers",
      order: 323,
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
        "00000007-0000-4000-8000-000000003221",
        "00000007-0000-4000-8000-000000003222",
        "00000007-0000-4000-8000-000000003223",
        "00000007-0000-4000-8000-000000003224",
        "00000007-0000-4000-8000-000000003225"
      ],
      lessonMarkdown:
        "What this means:\nPower limits of type $0^0$, $1^\\infty$, and $\\infty^0$ are indeterminate. The standard move is to take logs:\n\n$$a(x)^{b(x)}=\\exp(b(x)\\ln a(x)).$$\n\nThen evaluate the exponent limit, often using algebra or L'Hopital's rule, and finally exponentiate the result.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.7-C",
      title: "Worked examples: evaluate indeterminate power limits",
      order: 324,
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
        "00000007-0000-4000-8000-000000003231",
        "00000007-0000-4000-8000-000000003232",
        "00000007-0000-4000-8000-000000003233",
        "00000007-0000-4000-8000-000000003234",
        "00000007-0000-4000-8000-000000003235"
      ],
      lessonMarkdown:
        "What this means:\nThe notes' model example evaluates $\\lim_{x\\to0^+}x^{2x}$. Taking logs gives $2x\\ln x=\\ln x/(1/(2x))$, an $\\infty/\\infty$ form after signs are considered. L'Hopital's rule reduces the exponent limit to $\\lim_{x\\to0^+}(-2x)=0$, so the original limit is $e^0=1$.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.P-Q",
      title:
        "Practice categories: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiat...",
      order: 325,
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
        "00000007-0000-4000-8000-000000003241",
        "00000007-0000-4000-8000-000000003242",
        "00000007-0000-4000-8000-000000003243",
        "00000007-0000-4000-8000-000000003244",
        "00000007-0000-4000-8000-000000003245"
      ],
      lessonMarkdown:
        "What this means:\nThe Chapter 9 problem set mixes log laws, rigorous $\\ln$ and $\\exp$ definitions, derivatives and integrals involving logs/exponentials, other bases, logarithmic differentiation, and indeterminate power limits. The main exam habit is to convert everything back to $\\ln$ and $e^x$ when the base or exponent structure becomes complicated.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      inventoryCode: "C9.1-T",
      kind: "definition",
      title: "C9.1 Powers And Logarithm Laws",
      bodyMarkdown:
        "What this means:\nChapter 9 begins by reviewing the algebra of powers and logarithms. For $b>0$ and rational $p/q$ with $q>0$, the notes define\n\n$$b^{p/q}=\\sqrt[q]{b^p}.$$\n\nThe familiar laws are then used as prerequisites: $\\log_b1=0$, $\\log_bb=1$, $\\log_b(xy)=\\log_bx+\\log_by$, $\\log_b(x/y)=\\log_bx-\\log_by$, and $\\log_b(x^r)=r\\log_bx$. The important caveat is that the early definition only handles values known to be powers of $b$ with rational exponent; later sections replace it with a complete definition.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\log_b(xy)=\\log_bx+\\log_by,\\qquad \\log_b(x^r)=r\\log_bx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "log-exp",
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
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      inventoryCode: "C9.2-D",
      kind: "definition",
      title: "C9.2 Natural Logarithm Definition",
      bodyMarkdown:
        "What this means:\nThe natural logarithm is defined rigorously by an integral:\n\n$$\\ln x=\\int_1^x\\frac1t\\,dt,\\qquad x>0.$$\n\nFor $x>1$ this is area under $y=1/t$ from $1$ to $x$; for $0<x<1$ the reversed orientation makes the value negative. The domain is $(0,\\infty)$ and the range is all real numbers.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\ln x=\\int_1^x\\frac1t\\,dt",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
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
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      inventoryCode: "C9.2-H",
      kind: "theorem",
      title: "C9.2 Properties Of The Natural Logarithm",
      bodyMarkdown:
        "What this means:\nBy FTC I, $\\ln x$ is differentiable on $(0,\\infty)$ and\n\n$$\\frac{d}{dx}\\ln x=\\frac1x.$$\n\nThe function is increasing, satisfies $\\ln x<0$ for $0<x<1$, $\\ln1=0$, and $\\ln x>0$ for $x>1$. It obeys the logarithm laws $\\ln(xy)=\\ln x+\\ln y$, $\\ln(x/y)=\\ln x-\\ln y$, and $\\ln(x^r)=r\\ln x$ for rational $r$. The number $e$ is defined by the unique solution of $\\ln e=1$.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{d}{dx}\\ln x=\\frac1x,\\qquad \\ln(xy)=\\ln x+\\ln y",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      inventoryCode: "C9.2-C",
      kind: "computation",
      title: "C9.2 Logarithm Computations",
      bodyMarkdown:
        "What this means:\nLogarithm computations combine the derivative $d(\\ln x)/dx=1/x$ with the chain rule. For a positive differentiable function $g$,\n\n$$\\frac{d}{dx}\\ln(g(x))=\\frac{g'(x)}{g(x)}.$$\n\nLog laws are also used to simplify before differentiating, especially products, quotients, and powers.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{d}{dx}\\ln(g(x))=\\frac{g'(x)}{g(x)}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "log-exp",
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
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      inventoryCode: "C9.3-D",
      kind: "definition",
      title: "C9.3 Exponential Function Definition",
      bodyMarkdown:
        "What this means:\nThe exponential function is defined as the inverse of $\\ln:(0,\\infty)\\to\\mathbb R$:\n\n$$\\exp:\\mathbb R\\to(0,\\infty).$$\n\nThus $\\exp(\\ln x)=x$ for $x>0$ and $\\ln(\\exp x)=x$ for all real $x$. Reflecting $y=\\ln x$ in the line $y=x$ gives the graph of $y=\\exp x$.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\exp=\\ln^{-1}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      inventoryCode: "C9.3-H",
      kind: "theorem",
      title: "C9.3 Exponential Properties",
      bodyMarkdown:
        "What this means:\nThe exponential function satisfies $\\exp0=1$, $\\exp1=e$, $\\exp x\\to\\infty$ as $x\\to\\infty$, and $\\exp x\\to0$ as $x\\to-\\infty$. Differentiating $\\ln(\\exp x)=x$ gives\n\n$$\\frac{d}{dx}\\exp x=\\exp x.$$\n\nThe addition law $\\exp(x+y)=\\exp x\\exp y$ follows from the logarithm product law.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{d}{dx}\\exp x=\\exp x,\\qquad \\exp(x+y)=\\exp x\\exp y",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      inventoryCode: "C9.3-C",
      kind: "computation",
      title: "C9.3 Exponential Calculations",
      bodyMarkdown:
        "What this means:\nOnce $\\exp x=e^x$, exponential differentiation and integration become direct. The derivative of $e^{kx}$ is $ke^{kx}$, and the antiderivative is $e^{kx}/k+C$ for $k\\ne0$. Always check whether a constant multiplier belongs inside or outside the exponent.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int e^{kx}\\,dx=\\frac1k e^{kx}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      inventoryCode: "C9.4-D",
      kind: "definition",
      title: "C9.4 Exponentials And Logarithms With Other Bases",
      bodyMarkdown:
        "What this means:\nFor any positive base $b$, the notes define real powers by\n\n$$b^x=e^{x\\ln b}.$$\n\nThis extends the rational-power definition to irrational exponents. If $b>0$ and $b\\ne1$, the logarithm $\\log_bx$ is then defined as the inverse of $b^x$ on $(0,\\infty)$.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "b^x=e^{x\\ln b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "log-exp",
      questionIds: [
        "00000007-0000-4000-8000-000000003171",
        "00000007-0000-4000-8000-000000003172",
        "00000007-0000-4000-8000-000000003173",
        "00000007-0000-4000-8000-000000003174",
        "00000007-0000-4000-8000-000000003175"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000319",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      inventoryCode: "C9.4-H",
      kind: "theorem",
      title: "C9.4 Change Of Base And Derivative Rules",
      bodyMarkdown:
        "What this means:\nThe change-of-base formula is\n\n$$\\log_bx=\\frac{\\ln x}{\\ln b}.$$\n\nTogether with $b^x=e^{x\\ln b}$, this gives the derivative rules\n\n$$\\frac{d}{dx}b^x=(\\ln b)b^x,\\qquad \\frac{d}{dx}\\log_bx=\\frac1{x\\ln b}.$$\n\nThese formulas are valid for $b>0$ and $b\\ne1$ where required.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\log_bx=\\frac{\\ln x}{\\ln b},\\qquad \\frac{d}{dx}b^x=(\\ln b)b^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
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
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      inventoryCode: "C9.4-C",
      kind: "computation",
      title: "C9.4 Other-Base Worked Examples",
      bodyMarkdown:
        "What this means:\nOther-base logarithms are best handled by converting to $\\ln$. For example,\n\n$$\\log_2x=\\frac{\\ln x}{\\ln2},$$\n\nso\n\n$$\\frac{d}{dx}\\log_2x=\\frac1{x\\ln2}.$$\n\nThis avoids memorising separate rules for each base.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{d}{dx}\\log_2x=\\frac1{x\\ln2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      inventoryCode: "C9.5-C",
      kind: "computation",
      title: "C9.5 Integration Leading To $\\ln|u|$",
      bodyMarkdown:
        "What this means:\nThe logarithmic integral rule is\n\n$$\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C,$$\n\nprovided $f$ is not zero on the interval. The absolute value matters because $d(\\ln|x|)/dx=1/x$ on any interval not containing zero. The notes use this to compute $\\int\\tan x\\,dx=-\\ln|\\cos x|+C$ and $\\int\\sec x\\,dx=\\ln|\\sec x+\\tan x|+C$.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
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
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      inventoryCode: "C9.6-C",
      kind: "computation",
      title: "C9.6 Logarithmic Differentiation",
      bodyMarkdown:
        "What this means:\nLogarithmic differentiation is used when $y$ is a product, quotient, power, or variable-base expression. The method is: assume $y>0$, take $\\ln$ of both sides, simplify using log laws, differentiate implicitly, then multiply by $y$. The positivity condition matters because logarithms are only defined for positive inputs.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\ln y\\text{ turns products into sums and powers into products}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "log-exp",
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
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      inventoryCode: "C9.7-A",
      kind: "application",
      title: "C9.7 Indeterminate Powers",
      bodyMarkdown:
        "What this means:\nPower limits of type $0^0$, $1^\\infty$, and $\\infty^0$ are indeterminate. The standard move is to take logs:\n\n$$a(x)^{b(x)}=\\exp(b(x)\\ln a(x)).$$\n\nThen evaluate the exponent limit, often using algebra or L'Hopital's rule, and finally exponentiate the result.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\lim a(x)^{b(x)}=\\exp\\left(\\lim b(x)\\ln a(x)\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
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
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      inventoryCode: "C9.7-C",
      kind: "computation",
      title: "C9.7 Indeterminate Power Examples",
      bodyMarkdown:
        "What this means:\nThe notes' model example evaluates $\\lim_{x\\to0^+}x^{2x}$. Taking logs gives $2x\\ln x=\\ln x/(1/(2x))$, an $\\infty/\\infty$ form after signs are considered. L'Hopital's rule reduces the exponent limit to $\\lim_{x\\to0^+}(-2x)=0$, so the original limit is $e^0=1$.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\lim_{x\\to0^+}x^{2x}=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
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
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      inventoryCode: "C9.P-Q",
      kind: "computation",
      title: "C9 Problems Log-Exp Review",
      bodyMarkdown:
        "What this means:\nThe Chapter 9 problem set mixes log laws, rigorous $\\ln$ and $\\exp$ definitions, derivatives and integrals involving logs/exponentials, other bases, logarithmic differentiation, and indeterminate power limits. The main exam habit is to convert everything back to $\\ln$ and $e^x$ when the base or exponent structure becomes complicated.\n\nWhy this matters:\nLogarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use log laws and inverse relationships before differentiating or solving.\n\nSmall example to anchor it:\nBefore using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.\n\nCommon trap:\nApplying log laws outside their domains.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\ln x\\text{ and }e^x\\text{ are inverses}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\text{laws}\\to\\ln\\text{ and }e^x\\to\\text{other bases}\\to\\text{log differentiation}\\to\\text{power limits}",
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
        "00000007-0000-4000-8000-000000003241",
        "00000007-0000-4000-8000-000000003242",
        "00000007-0000-4000-8000-000000003243",
        "00000007-0000-4000-8000-000000003244",
        "00000007-0000-4000-8000-000000003245"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      inventoryCode: "C9.1-T",
      title: "Use a logarithm law",
      promptMarkdown:
        "Goal: Simplify $\\log_b(x^3y)$ using log laws. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: power laws and logarithm laws as calculus prerequisites.",
        "Write the formal anchor before calculating: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Split the product using $\\log_b(xy)=\\log_bx+\\log_by$.",
        "Move the rational power down using $\\log_b(x^r)=r\\log_bx$.",
        "Keep the domain assumption $x>0$, $y>0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying log laws outside their domains."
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
      id: "00000005-0000-4000-8000-000000000312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      inventoryCode: "C9.2-D",
      title: "Read $\\ln x$ as signed area",
      promptMarkdown:
        "Goal: Explain why $\\ln 1=0$ from the definition. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: natural logarithm via integral/area viewpoint where introduced; domain/range.",
        "Write the formal anchor before calculating: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Set $x=1$ in $\\ln x=\\int_1^x1/t\\,dt$.",
        "The lower and upper limits are both $1$.",
        "An integral over a zero-width interval is $0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying log laws outside their domains."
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
      id: "00000005-0000-4000-8000-000000000313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      inventoryCode: "C9.2-H",
      title: "Prove a log law by differentiating",
      promptMarkdown:
        "Goal: Outline why $\\ln(xy)=\\ln x+\\ln y$ for fixed $y>0$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links.",
        "Write the formal anchor before calculating: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Differentiate $\\ln(xy)$ with respect to $x$.",
        "The derivative is $1/x$, the same as the derivative of $\\ln x$.",
        "Therefore the two functions differ by a constant; set $x=1$ to find the constant $\\ln y$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying log laws outside their domains."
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
      id: "00000005-0000-4000-8000-000000000314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      inventoryCode: "C9.2-C",
      title: "Differentiate a composite logarithm",
      promptMarkdown:
        "Goal: Differentiate $f(x)=\\ln(x^3+1)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: simplify logarithms and differentiate/integrate ln-related expressions.",
        "Write the formal anchor before calculating: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Identify the inside function $g(x)=x^3+1$.",
        "Compute $g'(x)=3x^2$.",
        "Use $g'(x)/g(x)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying log laws outside their domains."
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
      id: "00000005-0000-4000-8000-000000000315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      inventoryCode: "C9.3-D",
      title: "Use inverse identities",
      promptMarkdown:
        "Goal: Simplify $\\ln(\\exp(3))$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: exponential as inverse of ln; e^x.",
        "Write the formal anchor before calculating: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Recognise that $\\ln$ and $\\exp$ are inverse functions.",
        "The input $3$ is a real number, so $\\ln(\\exp3)=3$.",
        "No logarithm law is needed.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying log laws outside their domains."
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
      id: "00000005-0000-4000-8000-000000000316",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      inventoryCode: "C9.3-H",
      title: "Differentiate exp from the inverse identity",
      promptMarkdown:
        "Goal: Derive $\\frac{d}{dx}\\exp x=\\exp x$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x.",
        "Write the formal anchor before calculating: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Start with $\\ln(\\exp x)=x$.",
        "Differentiate both sides.",
        "Solve for $d(\\exp x)/dx$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying log laws outside their domains."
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
      id: "00000005-0000-4000-8000-000000000317",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      inventoryCode: "C9.3-C",
      title: "Integrate an exponential",
      promptMarkdown:
        "Goal: Find $\\int e^{2x}\\,dx$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: differentiate and integrate exponentials.",
        "Write the formal anchor before calculating: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The inside derivative of $2x$ is $2$.",
        "Divide by the inside derivative.",
        "Add the constant of integration.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying log laws outside their domains."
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
      id: "00000005-0000-4000-8000-000000000318",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      inventoryCode: "C9.4-D",
      title: "Rewrite an irrational power",
      promptMarkdown:
        "Goal: Rewrite $2^{\\sqrt3}$ using $e$ and $\\ln$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: exponentials and logarithms with other bases, including irrational powers and log_b(x).",
        "Write the formal anchor before calculating: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use the definition $b^x=e^{x\\ln b}$.",
        "Set $b=2$ and $x=\\sqrt3$.",
        "Keep the result exact.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying log laws outside their domains."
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
      id: "00000005-0000-4000-8000-000000000319",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      inventoryCode: "C9.4-H",
      title: "Differentiate another base",
      promptMarkdown:
        "Goal: Differentiate $2^x$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: a^x and log_a(x) definitions, laws, change of base, and differentiation rules.",
        "Write the formal anchor before calculating: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Rewrite $2^x=e^{x\\ln2}$.",
        "Differentiate using the chain rule.",
        "Substitute back to $2^x$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying log laws outside their domains."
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
      id: "00000005-0000-4000-8000-000000000320",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      inventoryCode: "C9.4-C",
      title: "Change base before differentiating",
      promptMarkdown:
        "Goal: Differentiate $\\log_3x$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: change base and differentiate other-base exponential/log functions.",
        "Write the formal anchor before calculating: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Write $\\log_3x=\\ln x/\\ln3$.",
        "Treat $1/\\ln3$ as a constant.",
        "Differentiate $\\ln x$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying log laws outside their domains."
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
      id: "00000005-0000-4000-8000-000000000321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      inventoryCode: "C9.5-C",
      title: "Integrate tangent",
      promptMarkdown:
        "Goal: Find $\\int\\tan x\\,dx$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: integrate forms leading to ln|u|.",
        "Write the formal anchor before calculating: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Rewrite $\\tan x=\\sin x/\\cos x$.",
        "Insert a minus sign so the numerator is the derivative of $\\cos x$.",
        "Apply the $f'/f$ logarithm rule.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying log laws outside their domains."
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
      id: "00000005-0000-4000-8000-000000000322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      inventoryCode: "C9.6-C",
      title: "Differentiate $10^x$ logarithmically",
      promptMarkdown:
        "Goal: Use logarithmic differentiation to find $d(10^x)/dx$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions.",
        "Write the formal anchor before calculating: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Set $y=10^x$ and take logs: $\\ln y=x\\ln10$.",
        "Differentiate implicitly to get $y'/y=\\ln10$.",
        "Multiply by $y=10^x$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying log laws outside their domains."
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
      id: "00000005-0000-4000-8000-000000000323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      inventoryCode: "C9.7-A",
      title: "Transform a power limit",
      promptMarkdown:
        "Goal: Set up $\\lim_{x\\to0^+}x^{2x}$ using logs. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials.",
        "Write the formal anchor before calculating: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Write $x^{2x}=\\exp(2x\\ln x)$.",
        "Evaluate $\\lim_{x\\to0^+}2x\\ln x$.",
        "Exponentiate the exponent limit.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying log laws outside their domains."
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
      id: "00000005-0000-4000-8000-000000000324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      inventoryCode: "C9.7-C",
      title: "Evaluate $x^{2x}$",
      promptMarkdown:
        "Goal: Evaluate $\\lim_{x\\to0^+}x^{2x}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: evaluate indeterminate power limits.",
        "Write the formal anchor before calculating: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Write the expression as $\\exp(2x\\ln x)$.",
        "Convert $2x\\ln x$ to $\\ln x/(1/(2x))$.",
        "Use L'Hopital to get exponent limit $0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying log laws outside their domains."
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
      id: "00000005-0000-4000-8000-000000000325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      inventoryCode: "C9.P-Q",
      title: "Choose a C9 method",
      promptMarkdown:
        "Goal: Give a decision order for a mixed logarithm/exponential problem. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers.",
        "Write the formal anchor before calculating: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use log laws first if the expression is a product, quotient, or power.",
        "Convert other bases using $b^x=e^{x\\ln b}$ and $\\log_bx=\\ln x/\\ln b$.",
        "For power limits, take logs before applying L'Hopital.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying log laws outside their domains."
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
      id: "00000006-0000-4000-8000-000000000311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      inventoryCode: "C9.1-T",
      title: "Practice set: C9.1-T",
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
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      inventoryCode: "C9.2-D",
      title: "Practice set: C9.2-D",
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
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      inventoryCode: "C9.2-H",
      title: "Practice set: C9.2-H",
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
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      inventoryCode: "C9.2-C",
      title: "Practice set: C9.2-C",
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
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      inventoryCode: "C9.3-D",
      title: "Practice set: C9.3-D",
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
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000316",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      inventoryCode: "C9.3-H",
      title: "Practice set: C9.3-H",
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
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000317",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      inventoryCode: "C9.3-C",
      title: "Practice set: C9.3-C",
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
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000318",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      inventoryCode: "C9.4-D",
      title: "Practice set: C9.4-D",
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
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000319",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      inventoryCode: "C9.4-H",
      title: "Practice set: C9.4-H",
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
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000320",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      inventoryCode: "C9.4-C",
      title: "Practice set: C9.4-C",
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
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      inventoryCode: "C9.5-C",
      title: "Practice set: C9.5-C",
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
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      inventoryCode: "C9.6-C",
      title: "Practice set: C9.6-C",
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
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      inventoryCode: "C9.7-A",
      title: "Practice set: C9.7-A",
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
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      inventoryCode: "C9.7-C",
      title: "Practice set: C9.7-C",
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
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      inventoryCode: "C9.P-Q",
      title: "Practice set: C9.P-Q",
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
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000003101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000311",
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
        "Use the C9 method from C9.1 Powers and logarithms: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000311",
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
        "Use the C9 method from C9.1 Powers and logarithms: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.1-T: Choose the caveat in Definition 9.1.2.",
      promptLatex: "\\log_ba",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003103-a",
          label: "A",
          bodyMarkdown:
            "The early definition of $\\log_ba$ only applies when $a=b^c$ for rational $c$."
        },
        {
          id: "00000007-0000-4000-8000-000000003103-b",
          label: "B",
          bodyMarkdown:
            "The early definition covers every positive real $a$ immediately."
        },
        {
          id: "00000007-0000-4000-8000-000000003103-c",
          label: "C",
          bodyMarkdown: "The early definition only works when $b=1$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003103-a"]
      },
      hints: [
        "Use the C9 method from C9.1 Powers and logarithms: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.1-T: Fill the log-law simplification.",
      promptLatex: "\\log_b(x^3y)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031191",
            promptMarkdown: "After product law.",
            acceptedLatex: ["\\log_b(x^3)+\\log_by"],
            hintMarkdown: "Split the product first."
          },
          {
            id: "00000012-0000-4000-8000-000000031192",
            promptMarkdown: "Simplified expression.",
            acceptedLatex: ["3\\log_bx+\\log_by"],
            hintMarkdown: "Move the power down."
          }
        ]
      },
      hints: [
        "Use the C9 method from C9.1 Powers and logarithms: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000311",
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
        "Use the C9 method from C9.1 Powers and logarithms: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000312",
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
        "Use the C9 method from C9.2 Natural logarithm: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000312",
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
        "Use the C9 method from C9.2 Natural logarithm: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.2-D: Choose the correct domain and range of $\\ln$.",
      promptLatex: "\\ln x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003113-a",
          label: "A",
          bodyMarkdown: "$\\ln:(0,\\infty)\\to\\mathbb R$."
        },
        {
          id: "00000007-0000-4000-8000-000000003113-b",
          label: "B",
          bodyMarkdown: "$\\ln:\\mathbb R\\to(0,\\infty)$."
        },
        {
          id: "00000007-0000-4000-8000-000000003113-c",
          label: "C",
          bodyMarkdown: "$\\ln:(-\\infty,\\infty)\\to(-1,1)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003113-a"]
      },
      hints: [
        "Use the C9 method from C9.2 Natural logarithm: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.2-D: Fill the FTC derivation of $d(\\ln x)/dx$.",
      promptLatex: "\\ln x=\\int_1^x\\frac1t\\,dt",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031291",
            promptMarkdown: "Integrand.",
            acceptedLatex: ["f(t)=\\frac1t"],
            hintMarkdown: "Identify the integrand."
          },
          {
            id: "00000012-0000-4000-8000-000000031292",
            promptMarkdown: "Upper limit.",
            acceptedLatex: ["x"],
            hintMarkdown: "The upper limit is the outer variable."
          },
          {
            id: "00000012-0000-4000-8000-000000031293",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac1x", "1/x"],
            hintMarkdown: "Substitute the upper limit into $1/t$."
          }
        ]
      },
      hints: [
        "Use the C9 method from C9.2 Natural logarithm: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000312",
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
        "Use the C9 method from C9.2 Natural logarithm: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000313",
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
        "Use the C9 method from C9.2 Natural logarithm: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000313",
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
        "Use the C9 method from C9.2 Natural logarithm: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.2-H: Choose the correct domain and range of $\\ln$.",
      promptLatex: "\\ln x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003123-a",
          label: "A",
          bodyMarkdown: "$\\ln:(0,\\infty)\\to\\mathbb R$."
        },
        {
          id: "00000007-0000-4000-8000-000000003123-b",
          label: "B",
          bodyMarkdown: "$\\ln:\\mathbb R\\to(0,\\infty)$."
        },
        {
          id: "00000007-0000-4000-8000-000000003123-c",
          label: "C",
          bodyMarkdown: "$\\ln:(-\\infty,\\infty)\\to(-1,1)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003123-a"]
      },
      hints: [
        "Use the C9 method from C9.2 Natural logarithm: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.2-H: Fill the FTC derivation of $d(\\ln x)/dx$.",
      promptLatex: "\\ln x=\\int_1^x\\frac1t\\,dt",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031391",
            promptMarkdown: "Integrand.",
            acceptedLatex: ["f(t)=\\frac1t"],
            hintMarkdown: "Identify the integrand."
          },
          {
            id: "00000012-0000-4000-8000-000000031392",
            promptMarkdown: "Upper limit.",
            acceptedLatex: ["x"],
            hintMarkdown: "The upper limit is the outer variable."
          },
          {
            id: "00000012-0000-4000-8000-000000031393",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac1x", "1/x"],
            hintMarkdown: "Substitute the upper limit into $1/t$."
          }
        ]
      },
      hints: [
        "Use the C9 method from C9.2 Natural logarithm: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000313",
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
        "Use the C9 method from C9.2 Natural logarithm: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000314",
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
        "Use the C9 method from C9.2 Natural logarithm: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000314",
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
        "Use the C9 method from C9.2 Natural logarithm: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.2-C: Choose the correct domain and range of $\\ln$.",
      promptLatex: "\\ln x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003133-a",
          label: "A",
          bodyMarkdown: "$\\ln:(0,\\infty)\\to\\mathbb R$."
        },
        {
          id: "00000007-0000-4000-8000-000000003133-b",
          label: "B",
          bodyMarkdown: "$\\ln:\\mathbb R\\to(0,\\infty)$."
        },
        {
          id: "00000007-0000-4000-8000-000000003133-c",
          label: "C",
          bodyMarkdown: "$\\ln:(-\\infty,\\infty)\\to(-1,1)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003133-a"]
      },
      hints: [
        "Use the C9 method from C9.2 Natural logarithm: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.2-C: Fill the FTC derivation of $d(\\ln x)/dx$.",
      promptLatex: "\\ln x=\\int_1^x\\frac1t\\,dt",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031491",
            promptMarkdown: "Integrand.",
            acceptedLatex: ["f(t)=\\frac1t"],
            hintMarkdown: "Identify the integrand."
          },
          {
            id: "00000012-0000-4000-8000-000000031492",
            promptMarkdown: "Upper limit.",
            acceptedLatex: ["x"],
            hintMarkdown: "The upper limit is the outer variable."
          },
          {
            id: "00000012-0000-4000-8000-000000031493",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac1x", "1/x"],
            hintMarkdown: "Substitute the upper limit into $1/t$."
          }
        ]
      },
      hints: [
        "Use the C9 method from C9.2 Natural logarithm: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000314",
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
        "Use the C9 method from C9.2 Natural logarithm: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000315",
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
        "Use the C9 method from C9.3 Exponential function: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000315",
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
        "Use the C9 method from C9.3 Exponential function: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.3-D: Choose the derivative of $\\exp x$.",
      promptLatex: "\\exp x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003143-a",
          label: "A",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=\\exp x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003143-b",
          label: "B",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=1/x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003143-c",
          label: "C",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=\\ln x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003143-a"]
      },
      hints: [
        "Use the C9 method from C9.3 Exponential function: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C9.3-D: Fill the inverse-function derivation of the exponential derivative.",
      promptLatex: "\\ln(\\exp x)=x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031591",
            promptMarkdown: "Differentiated identity.",
            acceptedLatex: [
              "\\frac1{\\exp x}\\frac{d}{dx}\\exp x=1",
              "\\frac{(\\exp x)'}{\\exp x}=1"
            ],
            hintMarkdown: "Differentiate $\\ln(\\exp x)$ by the chain rule."
          },
          {
            id: "00000012-0000-4000-8000-000000031592",
            promptMarkdown: "Solved derivative.",
            acceptedLatex: ["\\frac{d}{dx}\\exp x=\\exp x"],
            hintMarkdown: "Multiply by $\\exp x$."
          }
        ]
      },
      hints: [
        "Use the C9 method from C9.3 Exponential function: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000315",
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
        "Use the C9 method from C9.3 Exponential function: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000316",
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
        "Use the C9 method from C9.3 Exponential function: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000316",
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
        "Use the C9 method from C9.3 Exponential function: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.3-H: Choose the derivative of $\\exp x$.",
      promptLatex: "\\exp x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003153-a",
          label: "A",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=\\exp x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003153-b",
          label: "B",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=1/x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003153-c",
          label: "C",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=\\ln x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003153-a"]
      },
      hints: [
        "Use the C9 method from C9.3 Exponential function: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C9.3-H: Fill the inverse-function derivation of the exponential derivative.",
      promptLatex: "\\ln(\\exp x)=x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031691",
            promptMarkdown: "Differentiated identity.",
            acceptedLatex: [
              "\\frac1{\\exp x}\\frac{d}{dx}\\exp x=1",
              "\\frac{(\\exp x)'}{\\exp x}=1"
            ],
            hintMarkdown: "Differentiate $\\ln(\\exp x)$ by the chain rule."
          },
          {
            id: "00000012-0000-4000-8000-000000031692",
            promptMarkdown: "Solved derivative.",
            acceptedLatex: ["\\frac{d}{dx}\\exp x=\\exp x"],
            hintMarkdown: "Multiply by $\\exp x$."
          }
        ]
      },
      hints: [
        "Use the C9 method from C9.3 Exponential function: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000316",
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
        "Use the C9 method from C9.3 Exponential function: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000317",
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
        "Use the C9 method from C9.3 Exponential function: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000317",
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
        "Use the C9 method from C9.3 Exponential function: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.3-C: Choose the derivative of $\\exp x$.",
      promptLatex: "\\exp x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003163-a",
          label: "A",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=\\exp x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003163-b",
          label: "B",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=1/x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003163-c",
          label: "C",
          bodyMarkdown: "$\\frac{d}{dx}\\exp x=\\ln x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003163-a"]
      },
      hints: [
        "Use the C9 method from C9.3 Exponential function: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C9.3-C: Fill the inverse-function derivation of the exponential derivative.",
      promptLatex: "\\ln(\\exp x)=x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031791",
            promptMarkdown: "Differentiated identity.",
            acceptedLatex: [
              "\\frac1{\\exp x}\\frac{d}{dx}\\exp x=1",
              "\\frac{(\\exp x)'}{\\exp x}=1"
            ],
            hintMarkdown: "Differentiate $\\ln(\\exp x)$ by the chain rule."
          },
          {
            id: "00000012-0000-4000-8000-000000031792",
            promptMarkdown: "Solved derivative.",
            acceptedLatex: ["\\frac{d}{dx}\\exp x=\\exp x"],
            hintMarkdown: "Multiply by $\\exp x$."
          }
        ]
      },
      hints: [
        "Use the C9 method from C9.3 Exponential function: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000317",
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
        "Use the C9 method from C9.3 Exponential function: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000318",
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
        "Use the C9 method from C9.4 Other bases: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000318",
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
        "Use the C9 method from C9.4 Other bases: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.4-D: Choose the change-of-base formula.",
      promptLatex: "\\log_bx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003173-a",
          label: "A",
          bodyMarkdown: "$\\log_bx=\\frac{\\ln x}{\\ln b}$."
        },
        {
          id: "00000007-0000-4000-8000-000000003173-b",
          label: "B",
          bodyMarkdown: "$\\log_bx=\\ln x\\ln b$."
        },
        {
          id: "00000007-0000-4000-8000-000000003173-c",
          label: "C",
          bodyMarkdown: "$\\log_bx=\\frac{\\ln b}{\\ln x}$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003173-a"]
      },
      hints: [
        "Use the C9 method from C9.4 Other bases: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.4-D: Fill the derivative derivation for $b^x$.",
      promptLatex: "b^x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031891",
            promptMarkdown: "Exponential rewrite.",
            acceptedLatex: ["b^x=e^{x\\ln b}"],
            hintMarkdown: "Rewrite using the C9.4 definition."
          },
          {
            id: "00000012-0000-4000-8000-000000031892",
            promptMarkdown: "Derivative after differentiating $e^{x\\ln b}$.",
            acceptedLatex: ["(\\ln b)e^{x\\ln b}"],
            hintMarkdown: "Differentiate by the chain rule."
          },
          {
            id: "00000012-0000-4000-8000-000000031893",
            promptMarkdown: "Final derivative.",
            acceptedLatex: ["(\\ln b)b^x"],
            hintMarkdown: "Substitute back to $b^x$."
          }
        ]
      },
      hints: [
        "Use the C9 method from C9.4 Other bases: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000318",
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
        "Use the C9 method from C9.4 Other bases: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000319",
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
        "Use the C9 method from C9.4 Other bases: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000319",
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
        "Use the C9 method from C9.4 Other bases: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.4-H: Choose the change-of-base formula.",
      promptLatex: "\\log_bx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003183-a",
          label: "A",
          bodyMarkdown: "$\\log_bx=\\frac{\\ln x}{\\ln b}$."
        },
        {
          id: "00000007-0000-4000-8000-000000003183-b",
          label: "B",
          bodyMarkdown: "$\\log_bx=\\ln x\\ln b$."
        },
        {
          id: "00000007-0000-4000-8000-000000003183-c",
          label: "C",
          bodyMarkdown: "$\\log_bx=\\frac{\\ln b}{\\ln x}$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003183-a"]
      },
      hints: [
        "Use the C9 method from C9.4 Other bases: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.4-H: Fill the derivative derivation for $b^x$.",
      promptLatex: "b^x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000031991",
            promptMarkdown: "Exponential rewrite.",
            acceptedLatex: ["b^x=e^{x\\ln b}"],
            hintMarkdown: "Rewrite using the C9.4 definition."
          },
          {
            id: "00000012-0000-4000-8000-000000031992",
            promptMarkdown: "Derivative after differentiating $e^{x\\ln b}$.",
            acceptedLatex: ["(\\ln b)e^{x\\ln b}"],
            hintMarkdown: "Differentiate by the chain rule."
          },
          {
            id: "00000012-0000-4000-8000-000000031993",
            promptMarkdown: "Final derivative.",
            acceptedLatex: ["(\\ln b)b^x"],
            hintMarkdown: "Substitute back to $b^x$."
          }
        ]
      },
      hints: [
        "Use the C9 method from C9.4 Other bases: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000319",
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
        "Use the C9 method from C9.4 Other bases: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000320",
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
        "Use the C9 method from C9.4 Other bases: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000320",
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
        "Use the C9 method from C9.4 Other bases: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.4-C: Choose the change-of-base formula.",
      promptLatex: "\\log_bx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003193-a",
          label: "A",
          bodyMarkdown: "$\\log_bx=\\frac{\\ln x}{\\ln b}$."
        },
        {
          id: "00000007-0000-4000-8000-000000003193-b",
          label: "B",
          bodyMarkdown: "$\\log_bx=\\ln x\\ln b$."
        },
        {
          id: "00000007-0000-4000-8000-000000003193-c",
          label: "C",
          bodyMarkdown: "$\\log_bx=\\frac{\\ln b}{\\ln x}$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003193-a"]
      },
      hints: [
        "Use the C9 method from C9.4 Other bases: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.4-C: Fill the derivative derivation for $b^x$.",
      promptLatex: "b^x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032091",
            promptMarkdown: "Exponential rewrite.",
            acceptedLatex: ["b^x=e^{x\\ln b}"],
            hintMarkdown: "Rewrite using the C9.4 definition."
          },
          {
            id: "00000012-0000-4000-8000-000000032092",
            promptMarkdown: "Derivative after differentiating $e^{x\\ln b}$.",
            acceptedLatex: ["(\\ln b)e^{x\\ln b}"],
            hintMarkdown: "Differentiate by the chain rule."
          },
          {
            id: "00000012-0000-4000-8000-000000032093",
            promptMarkdown: "Final derivative.",
            acceptedLatex: ["(\\ln b)b^x"],
            hintMarkdown: "Substitute back to $b^x$."
          }
        ]
      },
      hints: [
        "Use the C9 method from C9.4 Other bases: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000320",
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
        "Use the C9 method from C9.4 Other bases: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000321",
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
        "Use the C9 method from C9.5 Integration and ln: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000321",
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
        "Use the C9 method from C9.5 Integration and ln: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.5-C: Choose the correct absolute-value warning.",
      promptLatex: "\\int\\frac{f'}{f}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003203-a",
          label: "A",
          bodyMarkdown: "Use $\\ln|f(x)|$ because $d(\\ln|x|)/dx=1/x$ away from zero."
        },
        {
          id: "00000007-0000-4000-8000-000000003203-b",
          label: "B",
          bodyMarkdown: "Use $\\ln f(x)$ even across zeros of $f$."
        },
        {
          id: "00000007-0000-4000-8000-000000003203-c",
          label: "C",
          bodyMarkdown: "Never use absolute values inside logarithms."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003203-a"]
      },
      hints: [
        "Use the C9 method from C9.5 Integration and ln: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.5-C: Fill the tangent integral calculation.",
      promptLatex: "\\int\\tan x\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032191",
            promptMarkdown: "Ratio form.",
            acceptedLatex: ["\\int\\frac{\\sin x}{\\cos x}\\,dx"],
            hintMarkdown: "Rewrite tangent using sine and cosine."
          },
          {
            id: "00000012-0000-4000-8000-000000032192",
            promptMarkdown: "Prepared $f'/f$ form.",
            acceptedLatex: ["-\\int\\frac{-\\sin x}{\\cos x}\\,dx"],
            hintMarkdown: "Create the derivative of $\\cos x$ in the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000032193",
            promptMarkdown: "Final antiderivative.",
            acceptedLatex: ["-\\ln|\\cos x|+C"],
            hintMarkdown: "Apply the logarithmic integral rule."
          }
        ]
      },
      hints: [
        "Use the C9 method from C9.5 Integration and ln: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000321",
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
        "Use the C9 method from C9.5 Integration and ln: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000322",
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
        "Use the C9 method from C9.6 Logarithmic differentiation: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000322",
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
        "Use the C9 method from C9.6 Logarithmic differentiation: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.6-C: Choose the correct domain warning.",
      promptLatex: "\\ln y",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003213-a",
          label: "A",
          bodyMarkdown:
            "Logarithmic differentiation assumes $y>0$ on the interval being considered."
        },
        {
          id: "00000007-0000-4000-8000-000000003213-b",
          label: "B",
          bodyMarkdown:
            "Logarithmic differentiation is valid for negative $y$ without modification."
        },
        {
          id: "00000007-0000-4000-8000-000000003213-c",
          label: "C",
          bodyMarkdown: "Taking logs removes all domain restrictions."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003213-a"]
      },
      hints: [
        "Use the C9 method from C9.6 Logarithmic differentiation: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.6-C: Fill the logarithmic differentiation of $10^x$.",
      promptLatex: "y=10^x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032291",
            promptMarkdown: "Logged equation.",
            acceptedLatex: ["\\ln y=x\\ln10"],
            hintMarkdown: "Take $\\ln$ of both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000032292",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["\\frac{1}{y}\\frac{dy}{dx}=\\ln10"],
            hintMarkdown: "Differentiate implicitly."
          },
          {
            id: "00000012-0000-4000-8000-000000032293",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac{dy}{dx}=(\\ln10)10^x"],
            hintMarkdown: "Multiply by $y$ and substitute $y=10^x$."
          }
        ]
      },
      hints: [
        "Use the C9 method from C9.6 Logarithmic differentiation: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000322",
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
        "Use the C9 method from C9.6 Logarithmic differentiation: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000323",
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
        "Use the C9 method from C9.7 Indeterminate powers: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000323",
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
        "Use the C9 method from C9.7 Indeterminate powers: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.7-A: Choose the correct power-limit warning.",
      promptLatex: "0^0,\\ 1^\\infty,\\ \\infty^0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003223-a",
          label: "A",
          bodyMarkdown:
            "$0^0$, $1^\\infty$, and $\\infty^0$ are indeterminate power forms."
        },
        {
          id: "00000007-0000-4000-8000-000000003223-b",
          label: "B",
          bodyMarkdown: "$0^0$ always equals $1$ in limit problems."
        },
        {
          id: "00000007-0000-4000-8000-000000003223-c",
          label: "C",
          bodyMarkdown: "$1^\\infty$ always equals $1$ in limit problems."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003223-a"]
      },
      hints: [
        "Use the C9 method from C9.7 Indeterminate powers: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.7-A: Fill the log-transform evaluation.",
      promptLatex: "\\lim_{x\\to0^+}x^{2x}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032391",
            promptMarkdown: "Transformed limit.",
            acceptedLatex: ["\\exp(\\lim_{x\\to0^+}2x\\ln x)"],
            hintMarkdown: "Rewrite $x^{2x}$ using $\\exp(\\ln(cdot))$."
          },
          {
            id: "00000012-0000-4000-8000-000000032392",
            promptMarkdown: "Quotient form.",
            acceptedLatex: ["\\lim_{x\\to0^+}\\frac{\\ln x}{1/(2x)}"],
            hintMarkdown: "Write $2x\\ln x$ as a quotient for L'Hopital."
          },
          {
            id: "00000012-0000-4000-8000-000000032393",
            promptMarkdown: "Final limit.",
            acceptedLatex: ["1"],
            hintMarkdown: "The exponent limit is $0$, so exponentiate."
          }
        ]
      },
      hints: [
        "Use the C9 method from C9.7 Indeterminate powers: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000323",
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
        "Use the C9 method from C9.7 Indeterminate powers: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000324",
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
        "Use the C9 method from C9.7 Indeterminate powers: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000324",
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
        "Use the C9 method from C9.7 Indeterminate powers: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.7-C: Choose the correct power-limit warning.",
      promptLatex: "0^0,\\ 1^\\infty,\\ \\infty^0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003233-a",
          label: "A",
          bodyMarkdown:
            "$0^0$, $1^\\infty$, and $\\infty^0$ are indeterminate power forms."
        },
        {
          id: "00000007-0000-4000-8000-000000003233-b",
          label: "B",
          bodyMarkdown: "$0^0$ always equals $1$ in limit problems."
        },
        {
          id: "00000007-0000-4000-8000-000000003233-c",
          label: "C",
          bodyMarkdown: "$1^\\infty$ always equals $1$ in limit problems."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003233-a"]
      },
      hints: [
        "Use the C9 method from C9.7 Indeterminate powers: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.7-C: Fill the log-transform evaluation.",
      promptLatex: "\\lim_{x\\to0^+}x^{2x}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032491",
            promptMarkdown: "Transformed limit.",
            acceptedLatex: ["\\exp(\\lim_{x\\to0^+}2x\\ln x)"],
            hintMarkdown: "Rewrite $x^{2x}$ using $\\exp(\\ln(cdot))$."
          },
          {
            id: "00000012-0000-4000-8000-000000032492",
            promptMarkdown: "Quotient form.",
            acceptedLatex: ["\\lim_{x\\to0^+}\\frac{\\ln x}{1/(2x)}"],
            hintMarkdown: "Write $2x\\ln x$ as a quotient for L'Hopital."
          },
          {
            id: "00000012-0000-4000-8000-000000032493",
            promptMarkdown: "Final limit.",
            acceptedLatex: ["1"],
            hintMarkdown: "The exponent limit is $0$, so exponentiate."
          }
        ]
      },
      hints: [
        "Use the C9 method from C9.7 Indeterminate powers: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000324",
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
        "Use the C9 method from C9.7 Indeterminate powers: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000325",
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
        "Use the C9 method from C9.P Problems for Chapter 9: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000325",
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
        "Use the C9 method from C9.P Problems for Chapter 9: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C9.P-Q: Choose the safest C9 exam habit.",
      promptLatex: "\\log_bx,\\ b^x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003243-a",
          label: "A",
          bodyMarkdown:
            "Convert other bases to $\\ln$ and $e^x$ before differentiating or taking limits."
        },
        {
          id: "00000007-0000-4000-8000-000000003243-b",
          label: "B",
          bodyMarkdown: "Avoid natural logarithms when bases are not $e$."
        },
        {
          id: "00000007-0000-4000-8000-000000003243-c",
          label: "C",
          bodyMarkdown: "Treat $a^x$ as if its derivative were always $a^x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003243-a"]
      },
      hints: [
        "Use the C9 method from C9.P Problems for Chapter 9: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C9.P-Q: Fill the C9 rewrite-and-differentiate review.",
      promptLatex: "y=2^x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032591",
            promptMarkdown: "Rewrite.",
            acceptedLatex: ["2^x=e^{x\\ln2}"],
            hintMarkdown: "Use $b^x=e^{x\\ln b}$."
          },
          {
            id: "00000012-0000-4000-8000-000000032592",
            promptMarkdown: "Derivative before substituting back.",
            acceptedLatex: ["(\\ln2)e^{x\\ln2}"],
            hintMarkdown: "Differentiate by the chain rule."
          },
          {
            id: "00000012-0000-4000-8000-000000032593",
            promptMarkdown: "Final derivative.",
            acceptedLatex: ["(\\ln2)2^x"],
            hintMarkdown: "Return to the original base."
          }
        ]
      },
      hints: [
        "Use the C9 method from C9.P Problems for Chapter 9: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000325",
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
        "Use the C9 method from C9.P Problems for Chapter 9: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.",
        "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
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
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000016",
      title: "C9 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000003101",
        "00000007-0000-4000-8000-000000003102",
        "00000007-0000-4000-8000-000000003103",
        "00000007-0000-4000-8000-000000003104",
        "00000007-0000-4000-8000-000000003105",
        "00000007-0000-4000-8000-000000003111"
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
      id: "00000014-0000-4000-8000-000000000066",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000016",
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
      id: "00000014-0000-4000-8000-000000000067",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "integration-technique",
      title: "C9: Integration Technique Trainer",
      promptMarkdown:
        "Use the integration technique trainer to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000068",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "function-inequality-refresher",
      title: "C9: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000069",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "proof-step-fill",
      title: "C9: Proof Step-Fill Trainer",
      promptMarkdown:
        "Use the proof step-fill trainer to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000070",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "limit-explorer",
      title: "C9: Limit Explorer",
      promptMarkdown:
        "Use the limit explorer to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000016",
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
      id: "00000010-0000-4000-8000-000000003101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003101",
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
      id: "00000010-0000-4000-8000-000000003102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003102",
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
      id: "00000010-0000-4000-8000-000000003103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003103",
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
      id: "00000010-0000-4000-8000-000000003104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003104",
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
      id: "00000010-0000-4000-8000-000000003105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003105",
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
      id: "00000010-0000-4000-8000-000000003111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003111",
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
      id: "00000010-0000-4000-8000-000000003112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003112",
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
      id: "00000010-0000-4000-8000-000000003113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003113",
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
      id: "00000010-0000-4000-8000-000000003114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003114",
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
      id: "00000010-0000-4000-8000-000000003115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003115",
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
      id: "00000010-0000-4000-8000-000000003121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003121",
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
      id: "00000010-0000-4000-8000-000000003122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003122",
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
      id: "00000010-0000-4000-8000-000000003123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003123",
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
      id: "00000010-0000-4000-8000-000000003124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003124",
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
      id: "00000010-0000-4000-8000-000000003125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003125",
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
      id: "00000010-0000-4000-8000-000000003131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003131",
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
      id: "00000010-0000-4000-8000-000000003132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003132",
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
      id: "00000010-0000-4000-8000-000000003133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003133",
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
      id: "00000010-0000-4000-8000-000000003134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003134",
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
      id: "00000010-0000-4000-8000-000000003135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003135",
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
      id: "00000010-0000-4000-8000-000000003141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003141",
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
      id: "00000010-0000-4000-8000-000000003142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003142",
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
      id: "00000010-0000-4000-8000-000000003143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003143",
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
      id: "00000010-0000-4000-8000-000000003144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003144",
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
      id: "00000010-0000-4000-8000-000000003145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003145",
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
      id: "00000010-0000-4000-8000-000000003151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003151",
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
      id: "00000010-0000-4000-8000-000000003152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003152",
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
      id: "00000010-0000-4000-8000-000000003153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003153",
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
      id: "00000010-0000-4000-8000-000000003154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003154",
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
      id: "00000010-0000-4000-8000-000000003155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003155",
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
      id: "00000010-0000-4000-8000-000000003161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003161",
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
      id: "00000010-0000-4000-8000-000000003162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003162",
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
      id: "00000010-0000-4000-8000-000000003163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003163",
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
      id: "00000010-0000-4000-8000-000000003164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003164",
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
      id: "00000010-0000-4000-8000-000000003165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003165",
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
      id: "00000010-0000-4000-8000-000000003171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003171",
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
      id: "00000010-0000-4000-8000-000000003172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003172",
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
      id: "00000010-0000-4000-8000-000000003173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003173",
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
      id: "00000010-0000-4000-8000-000000003174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003174",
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
      id: "00000010-0000-4000-8000-000000003175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003175",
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
      id: "00000010-0000-4000-8000-000000003181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003181",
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
      id: "00000010-0000-4000-8000-000000003182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003182",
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
      id: "00000010-0000-4000-8000-000000003183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003183",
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
      id: "00000010-0000-4000-8000-000000003184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003184",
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
      id: "00000010-0000-4000-8000-000000003185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003185",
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
      id: "00000010-0000-4000-8000-000000003191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003191",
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
      id: "00000010-0000-4000-8000-000000003192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003192",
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
      id: "00000010-0000-4000-8000-000000003193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003193",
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
      id: "00000010-0000-4000-8000-000000003194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003194",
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
      id: "00000010-0000-4000-8000-000000003195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003195",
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
      id: "00000010-0000-4000-8000-000000003201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003201",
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
      id: "00000010-0000-4000-8000-000000003202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003202",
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
      id: "00000010-0000-4000-8000-000000003203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003203",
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
      id: "00000010-0000-4000-8000-000000003204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003204",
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
      id: "00000010-0000-4000-8000-000000003205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003205",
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
      id: "00000010-0000-4000-8000-000000003211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003211",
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
      id: "00000010-0000-4000-8000-000000003212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003212",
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
      id: "00000010-0000-4000-8000-000000003213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003213",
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
      id: "00000010-0000-4000-8000-000000003214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003214",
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
      id: "00000010-0000-4000-8000-000000003215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003215",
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
      id: "00000010-0000-4000-8000-000000003221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003221",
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
      id: "00000010-0000-4000-8000-000000003222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003222",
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
      id: "00000010-0000-4000-8000-000000003223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003223",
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
      id: "00000010-0000-4000-8000-000000003224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003224",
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
      id: "00000010-0000-4000-8000-000000003225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003225",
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
      id: "00000010-0000-4000-8000-000000003231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003231",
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
      id: "00000010-0000-4000-8000-000000003232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003232",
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
      id: "00000010-0000-4000-8000-000000003233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003233",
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
      id: "00000010-0000-4000-8000-000000003234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003234",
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
      id: "00000010-0000-4000-8000-000000003235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003235",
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
      id: "00000010-0000-4000-8000-000000003241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003241",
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
      id: "00000010-0000-4000-8000-000000003242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003242",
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
      id: "00000010-0000-4000-8000-000000003243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003243",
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
      id: "00000010-0000-4000-8000-000000003244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003244",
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
      id: "00000010-0000-4000-8000-000000003245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003245",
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
    id: "00000008-0000-4000-8000-000000000016",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c9-boss",
    title: "C9 Boss Fight: Logarithmic and Exponential Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000016",
    questionIds: [
      "00000007-0000-4000-8000-000000003101",
      "00000007-0000-4000-8000-000000003102",
      "00000007-0000-4000-8000-000000003103",
      "00000007-0000-4000-8000-000000003105",
      "00000007-0000-4000-8000-000000003111",
      "00000007-0000-4000-8000-000000003112",
      "00000007-0000-4000-8000-000000003113",
      "00000007-0000-4000-8000-000000003115",
      "00000007-0000-4000-8000-000000003121",
      "00000007-0000-4000-8000-000000003122"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000017"],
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
      leafKey: "C9.1-T#311",
      code: "C9.1-T",
      chapterCode: "C9",
      sectionCode: "C9.1",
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
      widgetKey: "log-exp",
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
      leafKey: "C9.2-D#312",
      code: "C9.2-D",
      chapterCode: "C9",
      sectionCode: "C9.2",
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
      widgetKey: "integration-technique",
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
      leafKey: "C9.2-H#313",
      code: "C9.2-H",
      chapterCode: "C9",
      sectionCode: "C9.2",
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
      widgetKey: "function-inequality-refresher",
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
      leafKey: "C9.2-C#314",
      code: "C9.2-C",
      chapterCode: "C9",
      sectionCode: "C9.2",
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
      widgetKey: "log-exp",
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
      leafKey: "C9.3-D#315",
      code: "C9.3-D",
      chapterCode: "C9",
      sectionCode: "C9.3",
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
      widgetKey: "function-inequality-refresher",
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
      leafKey: "C9.3-H#316",
      code: "C9.3-H",
      chapterCode: "C9",
      sectionCode: "C9.3",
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
      widgetKey: "function-inequality-refresher",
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
      leafKey: "C9.3-C#317",
      code: "C9.3-C",
      chapterCode: "C9",
      sectionCode: "C9.3",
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
      widgetKey: "function-inequality-refresher",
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
      leafKey: "C9.4-D#318",
      code: "C9.4-D",
      chapterCode: "C9",
      sectionCode: "C9.4",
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
      widgetKey: "log-exp",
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
    },
    {
      leafKey: "C9.4-H#319",
      code: "C9.4-H",
      chapterCode: "C9",
      sectionCode: "C9.4",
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
      widgetKey: "proof-step-fill",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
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
      leafKey: "C9.4-C#320",
      code: "C9.4-C",
      chapterCode: "C9",
      sectionCode: "C9.4",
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
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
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
      leafKey: "C9.5-C#321",
      code: "C9.5-C",
      chapterCode: "C9",
      sectionCode: "C9.5",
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
      widgetKey: "integration-technique",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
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
      leafKey: "C9.6-C#322",
      code: "C9.6-C",
      chapterCode: "C9",
      sectionCode: "C9.6",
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
      widgetKey: "log-exp",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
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
      leafKey: "C9.7-A#323",
      code: "C9.7-A",
      chapterCode: "C9",
      sectionCode: "C9.7",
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
      widgetKey: "limit-explorer",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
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
      leafKey: "C9.7-C#324",
      code: "C9.7-C",
      chapterCode: "C9",
      sectionCode: "C9.7",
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
      widgetKey: "limit-explorer",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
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
      leafKey: "C9.P-Q#325",
      code: "C9.P-Q",
      chapterCode: "C9",
      sectionCode: "C9.P",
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
      widgetKey: "secant-tangent",
      authoredOverlay: true,
      authoredReview: "C9 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003241",
        "00000007-0000-4000-8000-000000003242",
        "00000007-0000-4000-8000-000000003243",
        "00000007-0000-4000-8000-000000003245"
      ]
    }
  ]
};
