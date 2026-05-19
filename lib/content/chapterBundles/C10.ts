import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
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
  topic: {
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
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000326",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.1-D",
      title:
        "Definitions: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials",
      order: 326,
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
        "00000007-0000-4000-8000-000000003251",
        "00000007-0000-4000-8000-000000003252",
        "00000007-0000-4000-8000-000000003253",
        "00000007-0000-4000-8000-000000003254",
        "00000007-0000-4000-8000-000000003255"
      ],
      lessonMarkdown:
        "What this means:\nHyperbolic sine and cosine are exponential combinations:\n\n$$\\sinh x=\\frac{e^x-e^{-x}}2,\\qquad \\cosh x=\\frac{e^x+e^{-x}}2.$$\n\nThey are not periodic trig functions. Their names come from the identity $\\cosh^2x-\\sinh^2x=1$, which parametrises a hyperbola in the same way $\\cos^2t+\\sin^2t=1$ parametrises a circle.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000327",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.1-H",
      title:
        "Theorem/proposition family: basic cosh/sinh properties and graph behaviour",
      order: 327,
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
        "00000007-0000-4000-8000-000000003261",
        "00000007-0000-4000-8000-000000003262",
        "00000007-0000-4000-8000-000000003263",
        "00000007-0000-4000-8000-000000003264",
        "00000007-0000-4000-8000-000000003265"
      ],
      lessonMarkdown:
        "What this means:\nDifferentiating the definitions gives\n\n$$\\frac{d}{dx}\\sinh x=\\cosh x,\\qquad \\frac{d}{dx}\\cosh x=\\sinh x.$$\n\nThe function $\\sinh$ is odd and increasing. The function $\\cosh$ is even, satisfies $\\cosh0=1$, has minimum value $1$, and decreases on $(-\\infty,0)$ then increases on $(0,\\infty)$. The key identity is $\\cosh^2x-\\sinh^2x=1$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000328",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.1-C",
      title: "Worked examples: evaluate and graph sinh/cosh",
      order: 328,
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
        "00000007-0000-4000-8000-000000003271",
        "00000007-0000-4000-8000-000000003272",
        "00000007-0000-4000-8000-000000003273",
        "00000007-0000-4000-8000-000000003274",
        "00000007-0000-4000-8000-000000003275"
      ],
      lessonMarkdown:
        "What this means:\nThe graph of $\\sinh x$ is odd, increasing, and behaves like $e^x/2$ for large positive $x$. The graph of $\\cosh x$ is even, has vertex $(0,1)$, and also behaves like $e^x/2$ for large positive $x$. The parametric curve $x=\\cosh t$, $y=\\sinh t$ lies on $x^2-y^2=1$, the right branch of a hyperbola.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000329",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.2-D",
      title: "Definitions: tanh, coth, sech, csch",
      order: 329,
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
        "00000007-0000-4000-8000-000000003281",
        "00000007-0000-4000-8000-000000003282",
        "00000007-0000-4000-8000-000000003283",
        "00000007-0000-4000-8000-000000003284",
        "00000007-0000-4000-8000-000000003285"
      ],
      lessonMarkdown:
        "What this means:\nThe remaining hyperbolic functions are defined by analogy with trig ratios:\n\n$$\\tanh x=\\frac{\\sinh x}{\\cosh x},\\qquad \\coth x=\\frac{\\cosh x}{\\sinh x},$$\n\n$$\\operatorname{sech}x=\\frac1{\\cosh x},\\qquad \\operatorname{csch}x=\\frac1{\\sinh x}.$$\n\nThe domain restrictions come from the denominators: $\\coth x$ and $\\operatorname{csch}x$ are not defined at $x=0$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000330",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.2-C",
      title: "Worked examples: manipulate and evaluate hyperbolic functions",
      order: 330,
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
        "00000007-0000-4000-8000-000000003291",
        "00000007-0000-4000-8000-000000003292",
        "00000007-0000-4000-8000-000000003293",
        "00000007-0000-4000-8000-000000003294",
        "00000007-0000-4000-8000-000000003295"
      ],
      lessonMarkdown:
        "What this means:\nBecause $\\tanh x=\\sinh x/\\cosh x$, the quotient rule and $\\cosh^2x-\\sinh^2x=1$ give\n\n$$\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x.$$\n\nThe graph of $\\tanh x$ is odd, increasing, has slope $1$ at the origin, and approaches horizontal asymptotes $y=1$ and $y=-1$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.3-H",
      title:
        "Theorem/formula family: hyperbolic identities and analogies/differences from trig identities",
      order: 331,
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
        "00000007-0000-4000-8000-000000003301",
        "00000007-0000-4000-8000-000000003302",
        "00000007-0000-4000-8000-000000003303",
        "00000007-0000-4000-8000-000000003304",
        "00000007-0000-4000-8000-000000003305"
      ],
      lessonMarkdown:
        "What this means:\nThe main hyperbolic identities mirror trigonometry with sign changes:\n\n$$\\cosh^2x-\\sinh^2x=1,$$\n\n$$1-\\tanh^2x=\\operatorname{sech}^2x,$$\n\n$$\\coth^2x-1=\\operatorname{csch}^2x.$$\n\nThe addition formulas are $\\sinh(x\\pm y)=\\sinh x\\cosh y\\pm\\cosh x\\sinh y$ and $\\cosh(x\\pm y)=\\cosh x\\cosh y\\pm\\sinh x\\sinh y$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.3-C",
      title: "Worked examples: prove and use hyperbolic identities",
      order: 332,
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
        "00000007-0000-4000-8000-000000003311",
        "00000007-0000-4000-8000-000000003312",
        "00000007-0000-4000-8000-000000003313",
        "00000007-0000-4000-8000-000000003314",
        "00000007-0000-4000-8000-000000003315"
      ],
      lessonMarkdown:
        "What this means:\nHyperbolic identities can be proved directly from the exponential definitions or by adapting trig identities with the sign changes noted in the course. The common double-angle identities are\n\n$$\\sinh(2x)=2\\sinh x\\cosh x,$$\n\n$$\\cosh(2x)=\\cosh^2x+\\sinh^2x,$$\n\n$$\\tanh(2x)=\\frac{2\\tanh x}{1+\\tanh^2x}.$$\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.4-H",
      title:
        "Theorem/formula family: hyperbolic derivatives and integrals table for hyperbolic functions",
      order: 333,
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
        "00000007-0000-4000-8000-000000003321",
        "00000007-0000-4000-8000-000000003322",
        "00000007-0000-4000-8000-000000003323",
        "00000007-0000-4000-8000-000000003324",
        "00000007-0000-4000-8000-000000003325"
      ],
      lessonMarkdown:
        "What this means:\nThe most important derivatives are\n\n$$\\frac{d}{dx}\\sinh x=\\cosh x,$$\n\n$$\\frac{d}{dx}\\cosh x=\\sinh x,$$\n\n$$\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x.$$\n\nOther useful derivatives include $\\coth' x=-\\operatorname{csch}^2x$, $\\operatorname{sech}'x=-\\operatorname{sech}x\\tanh x$, and $\\operatorname{csch}'x=-\\operatorname{csch}x\\coth x$. Integrals follow by reversing these derivative rules.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.4-C",
      title: "Worked examples: differentiate and integrate hyperbolic expressions",
      order: 334,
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
        "00000007-0000-4000-8000-000000003331",
        "00000007-0000-4000-8000-000000003332",
        "00000007-0000-4000-8000-000000003333",
        "00000007-0000-4000-8000-000000003334",
        "00000007-0000-4000-8000-000000003335"
      ],
      lessonMarkdown:
        "What this means:\nHyperbolic integration usually reverses a derivative and then accounts for the chain rule. For example,\n\n$$\\int\\sinh(5x)\\,dx=\\frac15\\cosh(5x)+C.$$\n\nFor products such as $\\int x\\cosh x\\,dx$, use integration by parts. For mixed exponential-hyperbolic expressions, expand $\\sinh x$ or $\\cosh x$ into exponentials.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.5-D",
      title: "Definitions: inverse hyperbolic functions and logarithmic forms",
      order: 335,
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
        "00000007-0000-4000-8000-000000003341",
        "00000007-0000-4000-8000-000000003342",
        "00000007-0000-4000-8000-000000003343",
        "00000007-0000-4000-8000-000000003344",
        "00000007-0000-4000-8000-000000003345"
      ],
      lessonMarkdown:
        "What this means:\n$\\sinh$ is increasing on all of $\\mathbb R$, so $\\sinh^{-1}$ is defined on all real numbers. $\\tanh$ maps $\\mathbb R$ to $(-1,1)$, so $\\tanh^{-1}$ has domain $(-1,1)$. Since $\\cosh$ is not one-to-one on all of $\\mathbb R$, the inverse $\\cosh^{-1}$ uses the restricted function $\\cosh:[0,\\infty)\\to[1,\\infty)$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000336",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.5-H",
      title:
        "Theorem/proposition family: logarithmic identities for inverse hyperbolic functions and derivatives of invers...",
      order: 336,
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
        "00000007-0000-4000-8000-000000003351",
        "00000007-0000-4000-8000-000000003352",
        "00000007-0000-4000-8000-000000003353",
        "00000007-0000-4000-8000-000000003354",
        "00000007-0000-4000-8000-000000003355"
      ],
      lessonMarkdown:
        "What this means:\nThe inverse hyperbolic functions have logarithmic forms:\n\n$$\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1}),$$\n\n$$\\cosh^{-1}x=\\ln(x+\\sqrt{x^2-1}),$$\n\n$$\\tanh^{-1}x=\\frac12\\ln\\left(\\frac{1+x}{1-x}\\right).$$\n\nTheir derivatives are $1/\\sqrt{1+x^2}$, $1/\\sqrt{x^2-1}$, and $1/(1-x^2)$ respectively, on the appropriate domains.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000337",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.5-C",
      title:
        "Worked examples: evaluate, rewrite, and differentiate inverse hyperbolic functions",
      order: 337,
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
        "00000007-0000-4000-8000-000000003361",
        "00000007-0000-4000-8000-000000003362",
        "00000007-0000-4000-8000-000000003363",
        "00000007-0000-4000-8000-000000003364",
        "00000007-0000-4000-8000-000000003365"
      ],
      lessonMarkdown:
        "What this means:\nInverse-hyperbolic simplification uses identities plus domain signs. For $\\sinh(\\cosh^{-1}(4/3))$, set $t=\\cosh^{-1}(4/3)$. Then $t\\ge0$ and $\\cosh t=4/3$. From $\\cosh^2t-\\sinh^2t=1$, we get $\\sinh^2t=7/9$, and the positive sign gives $\\sqrt7/3$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000338",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.6-C",
      title:
        "Worked examples: recognize integrals that produce inverse hyperbolic functions",
      order: 338,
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
        "00000007-0000-4000-8000-000000003371",
        "00000007-0000-4000-8000-000000003372",
        "00000007-0000-4000-8000-000000003373",
        "00000007-0000-4000-8000-000000003374",
        "00000007-0000-4000-8000-000000003375"
      ],
      lessonMarkdown:
        "What this means:\nThe inverse hyperbolic derivative table gives standard integrals:\n\n$$\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\sinh^{-1}\\left(\\frac xa\\right)+C,$$\n\n$$\\int\\frac{dx}{\\sqrt{x^2-a^2}}=\\cosh^{-1}\\left(\\frac xa\\right)+C,$$\n\nand, for $|x|<a$,\n\n$$\\int\\frac{dx}{a^2-x^2}=\\frac1a\\tanh^{-1}\\left(\\frac xa\\right)+C.$$\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000339",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.7-T",
      title:
        "Topic: consolidated identity, derivative, integral, and inverse formula reference",
      order: 339,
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
        "00000007-0000-4000-8000-000000003381",
        "00000007-0000-4000-8000-000000003382",
        "00000007-0000-4000-8000-000000003383",
        "00000007-0000-4000-8000-000000003384",
        "00000007-0000-4000-8000-000000003385"
      ],
      lessonMarkdown:
        "What this means:\nThe formulas students should know first are the definitions of $\\sinh$ and $\\cosh$, their derivatives, $\\tanh x=\\sinh x/\\cosh x$, the identity $\\cosh^2x-\\sinh^2x=1$, the derivative $d(\\sinh^{-1}x)/dx=1/\\sqrt{1+x^2}$, and $d(\\tanh x)/dx=\\operatorname{sech}^2x$. Less central identities can be recovered from definitions or the standard-integrals table.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000340",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.8-A",
      title: "Application: catenary as a hyperbolic-cosine model",
      order: 340,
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
        "00000007-0000-4000-8000-000000003391",
        "00000007-0000-4000-8000-000000003392",
        "00000007-0000-4000-8000-000000003393"
      ],
      lessonMarkdown:
        "What this means:\nThe catenary appendix explains why a suspended cable is modelled by a hyperbolic cosine. With horizontal tension $H$ and weight per unit length $w$, a suitable coordinate choice gives\n\n$$y=\\frac Hw\\cosh\\left(\\frac{wx}{H}\\right).$$\n\nThis is application material: the main study goal is to recognise why $\\cosh$ appears and how the differential equation comes from force balance and arc length.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.8-H",
      title:
        "Theorem/lemma family: catenary equation theorem and supporting arc-length/differential-equation lemmas",
      order: 341,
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
        "00000007-0000-4000-8000-000000003401",
        "00000007-0000-4000-8000-000000003402"
      ],
      lessonMarkdown:
        "What this means:\nThe catenary proof uses two supporting facts. The arc-length function satisfies\n\n$$\\ell'(x)=\\sqrt{1+(f'(x))^2}.$$\n\nForce balance gives $f'(x)=w\\ell(x)/H$, and differentiating this gives\n\n$$f''(x)=\\frac wH\\sqrt{1+(f'(x))^2}.$$\n\nSolving this differential equation produces the hyperbolic-cosine curve.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.9-A",
      title:
        "Application: Maple syntax for hyperbolic functions and inverse hyperbolic functions",
      order: 342,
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
        "00000007-0000-4000-8000-000000003411",
        "00000007-0000-4000-8000-000000003412",
        "00000007-0000-4000-8000-000000003413"
      ],
      lessonMarkdown:
        "What this means:\nThe Maple notes use names such as $\\texttt{sinh}$, $\\texttt{cosh}$, $\\texttt{tanh}$, $\\texttt{csch}$, $\\texttt{sech}$, and $\\texttt{coth}$, with inverse names $\\texttt{arcsinh}$, $\\texttt{arccosh}$, $\\texttt{arctanh}$, $\\texttt{arccsch}$, $\\texttt{arcsech}$, and $\\texttt{arccoth}$. The local sandbox teaches these names as course syntax; it does not require external Maple.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.P-Q",
      title:
        "Practice categories: hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic fu...",
      order: 343,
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
        "00000007-0000-4000-8000-000000003421",
        "00000007-0000-4000-8000-000000003422",
        "00000007-0000-4000-8000-000000003423"
      ],
      lessonMarkdown:
        "What this means:\nThe Chapter 10 problem set combines definitions, identities, graphs, derivatives, integrals, inverse hyperbolic functions, catenary context, and Maple syntax. The fastest exam path is to reduce questions to definitions in terms of $e^x$, the identity $\\cosh^2x-\\sinh^2x=1$, or the inverse-hyperbolic derivative table.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000326",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      inventoryCode: "C10.1-D",
      kind: "definition",
      title: "C10.1 Hyperbolic Sine And Cosine Definitions",
      bodyMarkdown:
        "What this means:\nHyperbolic sine and cosine are exponential combinations:\n\n$$\\sinh x=\\frac{e^x-e^{-x}}2,\\qquad \\cosh x=\\frac{e^x+e^{-x}}2.$$\n\nThey are not periodic trig functions. Their names come from the identity $\\cosh^2x-\\sinh^2x=1$, which parametrises a hyperbola in the same way $\\cos^2t+\\sin^2t=1$ parametrises a circle.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\sinh x=\\frac{e^x-e^{-x}}2,\\qquad \\cosh x=\\frac{e^x+e^{-x}}2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      inventoryCode: "C10.1-H",
      kind: "theorem",
      title: "C10.1 Basic Properties Of $\\sinh$ And $\\cosh$",
      bodyMarkdown:
        "What this means:\nDifferentiating the definitions gives\n\n$$\\frac{d}{dx}\\sinh x=\\cosh x,\\qquad \\frac{d}{dx}\\cosh x=\\sinh x.$$\n\nThe function $\\sinh$ is odd and increasing. The function $\\cosh$ is even, satisfies $\\cosh0=1$, has minimum value $1$, and decreases on $(-\\infty,0)$ then increases on $(0,\\infty)$. The key identity is $\\cosh^2x-\\sinh^2x=1$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\frac{d}{dx}\\sinh x=\\cosh x,\\qquad \\frac{d}{dx}\\cosh x=\\sinh x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "hyperbolic",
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
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      inventoryCode: "C10.1-C",
      kind: "computation",
      title: "C10.1 Evaluating And Graphing $\\sinh$ And $\\cosh$",
      bodyMarkdown:
        "What this means:\nThe graph of $\\sinh x$ is odd, increasing, and behaves like $e^x/2$ for large positive $x$. The graph of $\\cosh x$ is even, has vertex $(0,1)$, and also behaves like $e^x/2$ for large positive $x$. The parametric curve $x=\\cosh t$, $y=\\sinh t$ lies on $x^2-y^2=1$, the right branch of a hyperbola.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "x(t)=\\cosh t,\\qquad y(t)=\\sinh t\\quad\\Rightarrow\\quad x^2-y^2=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "hyperbolic",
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
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      inventoryCode: "C10.2-D",
      kind: "definition",
      title: "C10.2 Other Hyperbolic Function Definitions",
      bodyMarkdown:
        "What this means:\nThe remaining hyperbolic functions are defined by analogy with trig ratios:\n\n$$\\tanh x=\\frac{\\sinh x}{\\cosh x},\\qquad \\coth x=\\frac{\\cosh x}{\\sinh x},$$\n\n$$\\operatorname{sech}x=\\frac1{\\cosh x},\\qquad \\operatorname{csch}x=\\frac1{\\sinh x}.$$\n\nThe domain restrictions come from the denominators: $\\coth x$ and $\\operatorname{csch}x$ are not defined at $x=0$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\tanh x=\\frac{\\sinh x}{\\cosh x},\\quad \\operatorname{sech}x=\\frac1{\\cosh x}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      inventoryCode: "C10.2-C",
      kind: "computation",
      title: "C10.2 Manipulating Hyperbolic Ratios",
      bodyMarkdown:
        "What this means:\nBecause $\\tanh x=\\sinh x/\\cosh x$, the quotient rule and $\\cosh^2x-\\sinh^2x=1$ give\n\n$$\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x.$$\n\nThe graph of $\\tanh x$ is odd, increasing, has slope $1$ at the origin, and approaches horizontal asymptotes $y=1$ and $y=-1$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      inventoryCode: "C10.3-H",
      kind: "theorem",
      title: "C10.3 Hyperbolic Identities",
      bodyMarkdown:
        "What this means:\nThe main hyperbolic identities mirror trigonometry with sign changes:\n\n$$\\cosh^2x-\\sinh^2x=1,$$\n\n$$1-\\tanh^2x=\\operatorname{sech}^2x,$$\n\n$$\\coth^2x-1=\\operatorname{csch}^2x.$$\n\nThe addition formulas are $\\sinh(x\\pm y)=\\sinh x\\cosh y\\pm\\cosh x\\sinh y$ and $\\cosh(x\\pm y)=\\cosh x\\cosh y\\pm\\sinh x\\sinh y$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\cosh^2x-\\sinh^2x=1,\\qquad 1-\\tanh^2x=\\operatorname{sech}^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      inventoryCode: "C10.3-C",
      kind: "computation",
      title: "C10.3 Proving And Using Hyperbolic Identities",
      bodyMarkdown:
        "What this means:\nHyperbolic identities can be proved directly from the exponential definitions or by adapting trig identities with the sign changes noted in the course. The common double-angle identities are\n\n$$\\sinh(2x)=2\\sinh x\\cosh x,$$\n\n$$\\cosh(2x)=\\cosh^2x+\\sinh^2x,$$\n\n$$\\tanh(2x)=\\frac{2\\tanh x}{1+\\tanh^2x}.$$\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\cosh(2x)=\\cosh^2x+\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "hyperbolic",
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
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      inventoryCode: "C10.4-H",
      kind: "theorem",
      title: "C10.4 Hyperbolic Derivatives And Integrals",
      bodyMarkdown:
        "What this means:\nThe most important derivatives are\n\n$$\\frac{d}{dx}\\sinh x=\\cosh x,$$\n\n$$\\frac{d}{dx}\\cosh x=\\sinh x,$$\n\n$$\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x.$$\n\nOther useful derivatives include $\\coth' x=-\\operatorname{csch}^2x$, $\\operatorname{sech}'x=-\\operatorname{sech}x\\tanh x$, and $\\operatorname{csch}'x=-\\operatorname{csch}x\\coth x$. Integrals follow by reversing these derivative rules.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\frac{d}{dx}\\sinh x=\\cosh x,\\quad \\frac{d}{dx}\\cosh x=\\sinh x,\\quad \\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003321",
        "00000007-0000-4000-8000-000000003322",
        "00000007-0000-4000-8000-000000003323",
        "00000007-0000-4000-8000-000000003324",
        "00000007-0000-4000-8000-000000003325"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      inventoryCode: "C10.4-C",
      kind: "computation",
      title: "C10.4 Hyperbolic Differentiation And Integration Examples",
      bodyMarkdown:
        "What this means:\nHyperbolic integration usually reverses a derivative and then accounts for the chain rule. For example,\n\n$$\\int\\sinh(5x)\\,dx=\\frac15\\cosh(5x)+C.$$\n\nFor products such as $\\int x\\cosh x\\,dx$, use integration by parts. For mixed exponential-hyperbolic expressions, expand $\\sinh x$ or $\\cosh x$ into exponentials.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int\\sinh(5x)\\,dx=\\frac15\\cosh(5x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000003331",
        "00000007-0000-4000-8000-000000003332",
        "00000007-0000-4000-8000-000000003333",
        "00000007-0000-4000-8000-000000003334",
        "00000007-0000-4000-8000-000000003335"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      inventoryCode: "C10.5-D",
      kind: "definition",
      title: "C10.5 Inverse Hyperbolic Functions",
      bodyMarkdown:
        "What this means:\n$\\sinh$ is increasing on all of $\\mathbb R$, so $\\sinh^{-1}$ is defined on all real numbers. $\\tanh$ maps $\\mathbb R$ to $(-1,1)$, so $\\tanh^{-1}$ has domain $(-1,1)$. Since $\\cosh$ is not one-to-one on all of $\\mathbb R$, the inverse $\\cosh^{-1}$ uses the restricted function $\\cosh:[0,\\infty)\\to[1,\\infty)$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\sinh^{-1}:\\mathbb R\\to\\mathbb R,\\quad \\tanh^{-1}:(-1,1)\\to\\mathbb R",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003341",
        "00000007-0000-4000-8000-000000003342",
        "00000007-0000-4000-8000-000000003343",
        "00000007-0000-4000-8000-000000003344",
        "00000007-0000-4000-8000-000000003345"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000336",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      inventoryCode: "C10.5-H",
      kind: "theorem",
      title: "C10.5 Logarithmic Forms And Inverse Hyperbolic Derivatives",
      bodyMarkdown:
        "What this means:\nThe inverse hyperbolic functions have logarithmic forms:\n\n$$\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1}),$$\n\n$$\\cosh^{-1}x=\\ln(x+\\sqrt{x^2-1}),$$\n\n$$\\tanh^{-1}x=\\frac12\\ln\\left(\\frac{1+x}{1-x}\\right).$$\n\nTheir derivatives are $1/\\sqrt{1+x^2}$, $1/\\sqrt{x^2-1}$, and $1/(1-x^2)$ respectively, on the appropriate domains.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1}),\\qquad \\frac{d}{dx}\\sinh^{-1}x=\\frac1{\\sqrt{1+x^2}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003351",
        "00000007-0000-4000-8000-000000003352",
        "00000007-0000-4000-8000-000000003353",
        "00000007-0000-4000-8000-000000003354",
        "00000007-0000-4000-8000-000000003355"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000337",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      inventoryCode: "C10.5-C",
      kind: "computation",
      title: "C10.5 Inverse Hyperbolic Worked Examples",
      bodyMarkdown:
        "What this means:\nInverse-hyperbolic simplification uses identities plus domain signs. For $\\sinh(\\cosh^{-1}(4/3))$, set $t=\\cosh^{-1}(4/3)$. Then $t\\ge0$ and $\\cosh t=4/3$. From $\\cosh^2t-\\sinh^2t=1$, we get $\\sinh^2t=7/9$, and the positive sign gives $\\sqrt7/3$.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\sinh(\\cosh^{-1}(4/3))=\\frac{\\sqrt7}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003361",
        "00000007-0000-4000-8000-000000003362",
        "00000007-0000-4000-8000-000000003363",
        "00000007-0000-4000-8000-000000003364",
        "00000007-0000-4000-8000-000000003365"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000338",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      inventoryCode: "C10.6-C",
      kind: "computation",
      title: "C10.6 Integrals Leading To Inverse Hyperbolic Functions",
      bodyMarkdown:
        "What this means:\nThe inverse hyperbolic derivative table gives standard integrals:\n\n$$\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\sinh^{-1}\\left(\\frac xa\\right)+C,$$\n\n$$\\int\\frac{dx}{\\sqrt{x^2-a^2}}=\\cosh^{-1}\\left(\\frac xa\\right)+C,$$\n\nand, for $|x|<a$,\n\n$$\\int\\frac{dx}{a^2-x^2}=\\frac1a\\tanh^{-1}\\left(\\frac xa\\right)+C.$$\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\sinh^{-1}\\left(\\frac xa\\right)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003371",
        "00000007-0000-4000-8000-000000003372",
        "00000007-0000-4000-8000-000000003373",
        "00000007-0000-4000-8000-000000003374",
        "00000007-0000-4000-8000-000000003375"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000339",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      inventoryCode: "C10.7-T",
      kind: "definition",
      title: "C10.7 Hyperbolic Formula Summary",
      bodyMarkdown:
        "What this means:\nThe formulas students should know first are the definitions of $\\sinh$ and $\\cosh$, their derivatives, $\\tanh x=\\sinh x/\\cosh x$, the identity $\\cosh^2x-\\sinh^2x=1$, the derivative $d(\\sinh^{-1}x)/dx=1/\\sqrt{1+x^2}$, and $d(\\tanh x)/dx=\\operatorname{sech}^2x$. Less central identities can be recovered from definitions or the standard-integrals table.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\sinh x=\\frac{e^x-e^{-x}}2,\\quad \\cosh x=\\frac{e^x+e^{-x}}2,\\quad \\cosh^2x-\\sinh^2x=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000003381",
        "00000007-0000-4000-8000-000000003382",
        "00000007-0000-4000-8000-000000003383",
        "00000007-0000-4000-8000-000000003384",
        "00000007-0000-4000-8000-000000003385"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000340",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      inventoryCode: "C10.8-A",
      kind: "application",
      title: "C10.8 Catenary Application",
      bodyMarkdown:
        "What this means:\nThe catenary appendix explains why a suspended cable is modelled by a hyperbolic cosine. With horizontal tension $H$ and weight per unit length $w$, a suitable coordinate choice gives\n\n$$y=\\frac Hw\\cosh\\left(\\frac{wx}{H}\\right).$$\n\nThis is application material: the main study goal is to recognise why $\\cosh$ appears and how the differential equation comes from force balance and arc length.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex: "y=\\frac Hw\\cosh\\left(\\frac{wx}{H}\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "hyperbolic",
      questionIds: [
        "00000007-0000-4000-8000-000000003391",
        "00000007-0000-4000-8000-000000003392",
        "00000007-0000-4000-8000-000000003393"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000341",
      inventoryCode: "C10.8-H",
      kind: "theorem",
      title: "C10.8 Catenary Supporting Lemmas",
      bodyMarkdown:
        "What this means:\nThe catenary proof uses two supporting facts. The arc-length function satisfies\n\n$$\\ell'(x)=\\sqrt{1+(f'(x))^2}.$$\n\nForce balance gives $f'(x)=w\\ell(x)/H$, and differentiating this gives\n\n$$f''(x)=\\frac wH\\sqrt{1+(f'(x))^2}.$$\n\nSolving this differential equation produces the hyperbolic-cosine curve.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\ell'(x)=\\sqrt{1+(f'(x))^2},\\qquad f''(x)=\\frac wH\\sqrt{1+(f'(x))^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "hyperbolic",
      questionIds: [
        "00000007-0000-4000-8000-000000003401",
        "00000007-0000-4000-8000-000000003402"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      inventoryCode: "C10.9-A",
      kind: "application",
      title: "C10.9 Maple Hyperbolic Syntax",
      bodyMarkdown:
        "What this means:\nThe Maple notes use names such as $\\texttt{sinh}$, $\\texttt{cosh}$, $\\texttt{tanh}$, $\\texttt{csch}$, $\\texttt{sech}$, and $\\texttt{coth}$, with inverse names $\\texttt{arcsinh}$, $\\texttt{arccosh}$, $\\texttt{arctanh}$, $\\texttt{arccsch}$, $\\texttt{arcsech}$, and $\\texttt{arccoth}$. The local sandbox teaches these names as course syntax; it does not require external Maple.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\texttt{sinh},\\ \\texttt{cosh},\\ \\texttt{tanh},\\ \\texttt{arcsinh},\\ \\texttt{arccosh},\\ \\texttt{arctanh}",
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
        "00000007-0000-4000-8000-000000003411",
        "00000007-0000-4000-8000-000000003412",
        "00000007-0000-4000-8000-000000003413"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      inventoryCode: "C10.P-Q",
      kind: "computation",
      title: "C10 Problems Hyperbolic Review",
      bodyMarkdown:
        "What this means:\nThe Chapter 10 problem set combines definitions, identities, graphs, derivatives, integrals, inverse hyperbolic functions, catenary context, and Maple syntax. The fastest exam path is to reduce questions to definitions in terms of $e^x$, the identity $\\cosh^2x-\\sinh^2x=1$, or the inverse-hyperbolic derivative table.\n\nWhy this matters:\nHyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use exponential definitions to derive identities, derivatives, integrals, and inverses.\n\nSmall example to anchor it:\nUse $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.\n\nCommon trap:\nCopying circular trig signs into hyperbolic identities.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\cosh^2x-\\sinh^2x=1$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\text{definitions}\\to\\text{identities}\\to\\text{derivatives}\\to\\text{inverse forms}\\to\\text{integrals}",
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
        "00000007-0000-4000-8000-000000003421",
        "00000007-0000-4000-8000-000000003422",
        "00000007-0000-4000-8000-000000003423"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000326",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      inventoryCode: "C10.1-D",
      title: "Evaluate at zero",
      promptMarkdown:
        "Goal: Evaluate $\\sinh0$ and $\\cosh0$ from the definitions. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $e^0=1$ and $e^{-0}=1$.",
        "$\\sinh0=(1-1)/2$.",
        "$\\cosh0=(1+1)/2$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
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
      id: "00000005-0000-4000-8000-000000000327",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      inventoryCode: "C10.1-H",
      title: "Prove the main identity",
      promptMarkdown:
        "Goal: Use definitions to prove $\\cosh^2x-\\sinh^2x=1$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: basic cosh/sinh properties and graph behaviour.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Write $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$.",
        "Use difference of squares.",
        "Simplify $e^xe^{-x}=1$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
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
      id: "00000005-0000-4000-8000-000000000328",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      inventoryCode: "C10.1-C",
      title: "Eliminate the parameter",
      promptMarkdown:
        "Goal: For $x(t)=\\cosh t$, $y(t)=\\sinh t$, find the Cartesian equation. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: evaluate and graph sinh/cosh.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use the identity $\\cosh^2t-\\sinh^2t=1$.",
        "Substitute $x=\\cosh t$ and $y=\\sinh t$.",
        "Note that $x>0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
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
      id: "00000005-0000-4000-8000-000000000329",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      inventoryCode: "C10.2-D",
      title: "Evaluate $\\tanh0$",
      promptMarkdown:
        "Goal: Use the definition to evaluate $\\tanh0$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: tanh, coth, sech, csch.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$\\sinh0=0$.",
        "$\\cosh0=1$.",
        "Divide $\\sinh0$ by $\\cosh0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
      ],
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
      id: "00000005-0000-4000-8000-000000000330",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      inventoryCode: "C10.2-C",
      title: "Differentiate $\\tanh x$",
      promptMarkdown:
        "Goal: Differentiate $\\tanh x=\\sinh x/\\cosh x$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: manipulate and evaluate hyperbolic functions.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Apply the quotient rule.",
        "Use $\\sinh' x=\\cosh x$ and $\\cosh' x=\\sinh x$.",
        "Simplify with $\\cosh^2x-\\sinh^2x=1$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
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
      id: "00000005-0000-4000-8000-000000000331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      inventoryCode: "C10.3-H",
      title: "Derive a ratio identity",
      promptMarkdown:
        "Goal: Derive $1-\\tanh^2x=\\operatorname{sech}^2x$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: hyperbolic identities and analogies/differences from trig identities.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Start from $\\cosh^2x-\\sinh^2x=1$.",
        "Divide by $\\cosh^2x$.",
        "Use the definitions of $\\tanh$ and $\\operatorname{sech}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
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
      id: "00000005-0000-4000-8000-000000000332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      inventoryCode: "C10.3-C",
      title: "Use a double-angle identity",
      promptMarkdown:
        "Goal: Simplify $\\cosh(2\\sinh^{-1}3)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: prove and use hyperbolic identities.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $\\cosh(2t)=1+2\\sinh^2t$.",
        "Let $t=\\sinh^{-1}3$.",
        "Then $\\sinh t=3$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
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
      id: "00000005-0000-4000-8000-000000000333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      inventoryCode: "C10.4-H",
      title: "Differentiate a composite hyperbolic expression",
      promptMarkdown:
        "Goal: Differentiate $f(x)=\\ln(\\operatorname{sech}(2x))$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: hyperbolic derivatives and integrals table for hyperbolic functions.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Differentiate $\\operatorname{sech}(2x)$ using the chain rule.",
        "Divide by $\\operatorname{sech}(2x)$ because $f=\\ln u$.",
        "Cancel the common factor.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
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
      id: "00000005-0000-4000-8000-000000000334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      inventoryCode: "C10.4-C",
      title: "Integrate a scaled hyperbolic sine",
      promptMarkdown:
        "Goal: Find $\\int\\sinh(5x)\\,dx$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: differentiate and integrate hyperbolic expressions.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The antiderivative of $\\sinh u$ is $\\cosh u$.",
        "Here $u=5x$ and $du/dx=5$.",
        "Divide by $5$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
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
      id: "00000005-0000-4000-8000-000000000335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      inventoryCode: "C10.5-D",
      title: "Use the restricted inverse of $\\cosh$",
      promptMarkdown:
        "Goal: Simplify $\\cosh^{-1}(\\cosh(-7))$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: inverse hyperbolic functions and logarithmic forms.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use evenness: $\\cosh(-7)=\\cosh7$.",
        "$\\cosh^{-1}$ returns the non-negative input on the restricted domain.",
        "Therefore the result is $7$, not $-7$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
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
      id: "00000005-0000-4000-8000-000000000336",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      inventoryCode: "C10.5-H",
      title: "Derive $\\sinh^{-1}$ as a logarithm",
      promptMarkdown:
        "Goal: Outline the derivation of $\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1})$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Set $y=\\sinh^{-1}x$, so $\\sinh y=x$.",
        "Write $(e^y-e^{-y})/2=x$ and multiply by $2e^y$.",
        "Solve the quadratic for $e^y$ and take logs.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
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
      id: "00000005-0000-4000-8000-000000000337",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      inventoryCode: "C10.5-C",
      title: "Simplify a mixed inverse expression",
      promptMarkdown:
        "Goal: Simplify $\\sinh(\\cosh^{-1}(4/3))$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: evaluate, rewrite, and differentiate inverse hyperbolic functions.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Let $t=\\cosh^{-1}(4/3)$.",
        "Use $\\sinh^2t=\\cosh^2t-1$.",
        "Choose the positive root because $t\\ge0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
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
      id: "00000005-0000-4000-8000-000000000338",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      inventoryCode: "C10.6-C",
      title: "Complete the square into an inverse hyperbolic form",
      promptMarkdown:
        "Goal: Rewrite $\\int\\frac{dx}{\\sqrt{x^2-2x+10}}$ in inverse-hyperbolic form. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: recognize integrals that produce inverse hyperbolic functions.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Complete the square: $x^2-2x+10=(x-1)^2+3^2$.",
        "Set $u=x-1$.",
        "Use the $\\sinh^{-1}(u/a)$ integral.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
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
      id: "00000005-0000-4000-8000-000000000339",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      inventoryCode: "C10.7-T",
      title: "Build a minimal formula card",
      promptMarkdown:
        "Goal: List the first three C10 formulas to memorise. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: consolidated identity, derivative, integral, and inverse formula reference.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Start with definitions of $\\sinh$ and $\\cosh$.",
        "Add $\\sinh' x=\\cosh x$ and $\\cosh' x=\\sinh x$.",
        "Add $\\cosh^2x-\\sinh^2x=1$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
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
      id: "00000005-0000-4000-8000-000000000340",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      inventoryCode: "C10.8-A",
      title: "Read the catenary equation",
      promptMarkdown:
        "Goal: State the catenary model from Theorem 10.8.1. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: catenary as a hyperbolic-cosine model.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Identify the constants $H$ and $w$.",
        "The argument of $\\cosh$ is $wx/H$.",
        "The vertical scale is $H/w$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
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
      id: "00000005-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000341",
      inventoryCode: "C10.8-H",
      title: "Connect arc length to force balance",
      promptMarkdown:
        "Goal: Explain how the differential equation for the catenary begins. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: catenary equation theorem and supporting arc-length/differential-equation lemmas.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use vertical force balance to get $T\\sin\\theta=w\\ell(x)$.",
        "Use horizontal force balance to get $T\\cos\\theta=H$.",
        "Divide to obtain $f'(x)=\\tan\\theta=w\\ell(x)/H$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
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
      id: "00000005-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      inventoryCode: "C10.9-A",
      title: "Name an inverse hyperbolic function in Maple style",
      promptMarkdown:
        "Goal: Give Maple-style syntax for $\\sinh^{-1}x$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Maple syntax for hyperbolic functions and inverse hyperbolic functions.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Maple uses the `arc` prefix for inverse hyperbolic functions.",
        "The base function is `sinh`.",
        "Apply it to the argument `x`.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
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
      id: "00000005-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      inventoryCode: "C10.P-Q",
      title: "Choose a C10 strategy",
      promptMarkdown:
        "Goal: Give a decision order for a mixed hyperbolic-functions question. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic functions, catenary, Maple.",
        "Write the formal anchor before calculating: $\\cosh^2x-\\sinh^2x=1$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Start from definitions if the expression involves $\\sinh$ or $\\cosh$ directly.",
        "Use identities for simplification and inverse compositions.",
        "Use derivative/integral tables for calculus questions.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Copying circular trig signs into hyperbolic identities."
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
      id: "00000006-0000-4000-8000-000000000326",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      inventoryCode: "C10.1-D",
      title: "Practice set: C10.1-D",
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
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000327",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      inventoryCode: "C10.1-H",
      title: "Practice set: C10.1-H",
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
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000328",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      inventoryCode: "C10.1-C",
      title: "Practice set: C10.1-C",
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
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000329",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      inventoryCode: "C10.2-D",
      title: "Practice set: C10.2-D",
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
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000330",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      inventoryCode: "C10.2-C",
      title: "Practice set: C10.2-C",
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
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      inventoryCode: "C10.3-H",
      title: "Practice set: C10.3-H",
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
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      inventoryCode: "C10.3-C",
      title: "Practice set: C10.3-C",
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
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      inventoryCode: "C10.4-H",
      title: "Practice set: C10.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003321",
        "00000007-0000-4000-8000-000000003322",
        "00000007-0000-4000-8000-000000003323",
        "00000007-0000-4000-8000-000000003324",
        "00000007-0000-4000-8000-000000003325"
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
      id: "00000006-0000-4000-8000-000000000334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      inventoryCode: "C10.4-C",
      title: "Practice set: C10.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003331",
        "00000007-0000-4000-8000-000000003332",
        "00000007-0000-4000-8000-000000003333",
        "00000007-0000-4000-8000-000000003334",
        "00000007-0000-4000-8000-000000003335"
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
      id: "00000006-0000-4000-8000-000000000335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      inventoryCode: "C10.5-D",
      title: "Practice set: C10.5-D",
      questionIds: [
        "00000007-0000-4000-8000-000000003341",
        "00000007-0000-4000-8000-000000003342",
        "00000007-0000-4000-8000-000000003343",
        "00000007-0000-4000-8000-000000003344",
        "00000007-0000-4000-8000-000000003345"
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
      id: "00000006-0000-4000-8000-000000000336",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      inventoryCode: "C10.5-H",
      title: "Practice set: C10.5-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003351",
        "00000007-0000-4000-8000-000000003352",
        "00000007-0000-4000-8000-000000003353",
        "00000007-0000-4000-8000-000000003354",
        "00000007-0000-4000-8000-000000003355"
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
      id: "00000006-0000-4000-8000-000000000337",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      inventoryCode: "C10.5-C",
      title: "Practice set: C10.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003361",
        "00000007-0000-4000-8000-000000003362",
        "00000007-0000-4000-8000-000000003363",
        "00000007-0000-4000-8000-000000003364",
        "00000007-0000-4000-8000-000000003365"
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
      id: "00000006-0000-4000-8000-000000000338",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      inventoryCode: "C10.6-C",
      title: "Practice set: C10.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003371",
        "00000007-0000-4000-8000-000000003372",
        "00000007-0000-4000-8000-000000003373",
        "00000007-0000-4000-8000-000000003374",
        "00000007-0000-4000-8000-000000003375"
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
      id: "00000006-0000-4000-8000-000000000339",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      inventoryCode: "C10.7-T",
      title: "Practice set: C10.7-T",
      questionIds: [
        "00000007-0000-4000-8000-000000003381",
        "00000007-0000-4000-8000-000000003382",
        "00000007-0000-4000-8000-000000003383",
        "00000007-0000-4000-8000-000000003384",
        "00000007-0000-4000-8000-000000003385"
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
      id: "00000006-0000-4000-8000-000000000340",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      inventoryCode: "C10.8-A",
      title: "Practice set: C10.8-A",
      questionIds: [
        "00000007-0000-4000-8000-000000003391",
        "00000007-0000-4000-8000-000000003392",
        "00000007-0000-4000-8000-000000003393"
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
      id: "00000006-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000341",
      inventoryCode: "C10.8-H",
      title: "Practice set: C10.8-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003401",
        "00000007-0000-4000-8000-000000003402"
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
      id: "00000006-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      inventoryCode: "C10.9-A",
      title: "Practice set: C10.9-A",
      questionIds: [
        "00000007-0000-4000-8000-000000003411",
        "00000007-0000-4000-8000-000000003412",
        "00000007-0000-4000-8000-000000003413"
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
      id: "00000006-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      inventoryCode: "C10.P-Q",
      title: "Practice set: C10.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003421",
        "00000007-0000-4000-8000-000000003422",
        "00000007-0000-4000-8000-000000003423"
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
      id: "00000007-0000-4000-8000-000000003251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000326",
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
        "Use the C10 method from C10.1 Hyperbolic sine and cosine: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000326",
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
        "Use the C10 method from C10.1 Hyperbolic sine and cosine: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.1-D: Choose the correct parity statement.",
      promptLatex: "\\sinh,\\ \\cosh",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003253-a",
          label: "A",
          bodyMarkdown: "$\\sinh$ is odd and $\\cosh$ is even."
        },
        {
          id: "00000007-0000-4000-8000-000000003253-b",
          label: "B",
          bodyMarkdown: "$\\sinh$ is even and $\\cosh$ is odd."
        },
        {
          id: "00000007-0000-4000-8000-000000003253-c",
          label: "C",
          bodyMarkdown: "Both $\\sinh$ and $\\cosh$ are periodic."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003253-a"]
      },
      hints: [
        "Use the C10 method from C10.1 Hyperbolic sine and cosine: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.1-D: Fill the proof of the main hyperbolic identity.",
      promptLatex: "\\cosh^2x-\\sinh^2x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032691",
            promptMarkdown: "Expression after substituting definitions.",
            acceptedLatex: [
              "\\left(\\frac{e^x+e^{-x}}2\\right)^2-\\left(\\frac{e^x-e^{-x}}2\\right)^2"
            ],
            hintMarkdown: "Substitute the two definitions."
          },
          {
            id: "00000012-0000-4000-8000-000000032692",
            promptMarkdown: "Simplified value.",
            acceptedLatex: ["1"],
            hintMarkdown: "Use difference of squares and $e^xe^{-x}=1$."
          }
        ]
      },
      hints: [
        "Use the C10 method from C10.1 Hyperbolic sine and cosine: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000326",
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
        "Use the C10 method from C10.1 Hyperbolic sine and cosine: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000327",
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
        "Use the C10 method from C10.1 Hyperbolic sine and cosine: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000327",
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
        "Use the C10 method from C10.1 Hyperbolic sine and cosine: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.1-H: Choose the correct parity statement.",
      promptLatex: "\\sinh,\\ \\cosh",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003263-a",
          label: "A",
          bodyMarkdown: "$\\sinh$ is odd and $\\cosh$ is even."
        },
        {
          id: "00000007-0000-4000-8000-000000003263-b",
          label: "B",
          bodyMarkdown: "$\\sinh$ is even and $\\cosh$ is odd."
        },
        {
          id: "00000007-0000-4000-8000-000000003263-c",
          label: "C",
          bodyMarkdown: "Both $\\sinh$ and $\\cosh$ are periodic."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003263-a"]
      },
      hints: [
        "Use the C10 method from C10.1 Hyperbolic sine and cosine: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.1-H: Fill the proof of the main hyperbolic identity.",
      promptLatex: "\\cosh^2x-\\sinh^2x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032791",
            promptMarkdown: "Expression after substituting definitions.",
            acceptedLatex: [
              "\\left(\\frac{e^x+e^{-x}}2\\right)^2-\\left(\\frac{e^x-e^{-x}}2\\right)^2"
            ],
            hintMarkdown: "Substitute the two definitions."
          },
          {
            id: "00000012-0000-4000-8000-000000032792",
            promptMarkdown: "Simplified value.",
            acceptedLatex: ["1"],
            hintMarkdown: "Use difference of squares and $e^xe^{-x}=1$."
          }
        ]
      },
      hints: [
        "Use the C10 method from C10.1 Hyperbolic sine and cosine: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000327",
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
        "Use the C10 method from C10.1 Hyperbolic sine and cosine: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000328",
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
        "Use the C10 method from C10.1 Hyperbolic sine and cosine: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000328",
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
        "Use the C10 method from C10.1 Hyperbolic sine and cosine: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.1-C: Choose the correct parity statement.",
      promptLatex: "\\sinh,\\ \\cosh",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003273-a",
          label: "A",
          bodyMarkdown: "$\\sinh$ is odd and $\\cosh$ is even."
        },
        {
          id: "00000007-0000-4000-8000-000000003273-b",
          label: "B",
          bodyMarkdown: "$\\sinh$ is even and $\\cosh$ is odd."
        },
        {
          id: "00000007-0000-4000-8000-000000003273-c",
          label: "C",
          bodyMarkdown: "Both $\\sinh$ and $\\cosh$ are periodic."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003273-a"]
      },
      hints: [
        "Use the C10 method from C10.1 Hyperbolic sine and cosine: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.1-C: Fill the proof of the main hyperbolic identity.",
      promptLatex: "\\cosh^2x-\\sinh^2x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032891",
            promptMarkdown: "Expression after substituting definitions.",
            acceptedLatex: [
              "\\left(\\frac{e^x+e^{-x}}2\\right)^2-\\left(\\frac{e^x-e^{-x}}2\\right)^2"
            ],
            hintMarkdown: "Substitute the two definitions."
          },
          {
            id: "00000012-0000-4000-8000-000000032892",
            promptMarkdown: "Simplified value.",
            acceptedLatex: ["1"],
            hintMarkdown: "Use difference of squares and $e^xe^{-x}=1$."
          }
        ]
      },
      hints: [
        "Use the C10 method from C10.1 Hyperbolic sine and cosine: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000328",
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
        "Use the C10 method from C10.1 Hyperbolic sine and cosine: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000329",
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
        "Use the C10 method from C10.2 Other hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000329",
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
        "Use the C10 method from C10.2 Other hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.2-D: Choose the correct graph feature.",
      promptLatex: "\\tanh x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003283-a",
          label: "A",
          bodyMarkdown: "$\\tanh x\\to1$ as $x\\to\\infty$."
        },
        {
          id: "00000007-0000-4000-8000-000000003283-b",
          label: "B",
          bodyMarkdown: "$\\tanh x\\to\\infty$ as $x\\to\\infty$."
        },
        {
          id: "00000007-0000-4000-8000-000000003283-c",
          label: "C",
          bodyMarkdown: "$\\tanh x$ is undefined at $x=0$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003283-a"]
      },
      hints: [
        "Use the C10 method from C10.2 Other hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.2-D: Fill the derivative of $\\tanh x$.",
      promptLatex: "\\frac{d}{dx}\\tanh x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000032991",
            promptMarkdown: "Derivative before using the identity.",
            acceptedLatex: ["\\frac{\\cosh^2x-\\sinh^2x}{\\cosh^2x}"],
            hintMarkdown: "Apply the quotient rule to $\\sinh x/\\cosh x$."
          },
          {
            id: "00000012-0000-4000-8000-000000032992",
            promptMarkdown: "Simplified derivative.",
            acceptedLatex: ["\\operatorname{sech}^2x"],
            hintMarkdown: "Use $\\cosh^2x-\\sinh^2x=1$."
          }
        ]
      },
      hints: [
        "Use the C10 method from C10.2 Other hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000329",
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
        "Use the C10 method from C10.2 Other hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000330",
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
        "Use the C10 method from C10.2 Other hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000330",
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
        "Use the C10 method from C10.2 Other hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.2-C: Choose the correct graph feature.",
      promptLatex: "\\tanh x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003293-a",
          label: "A",
          bodyMarkdown: "$\\tanh x\\to1$ as $x\\to\\infty$."
        },
        {
          id: "00000007-0000-4000-8000-000000003293-b",
          label: "B",
          bodyMarkdown: "$\\tanh x\\to\\infty$ as $x\\to\\infty$."
        },
        {
          id: "00000007-0000-4000-8000-000000003293-c",
          label: "C",
          bodyMarkdown: "$\\tanh x$ is undefined at $x=0$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003293-a"]
      },
      hints: [
        "Use the C10 method from C10.2 Other hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.2-C: Fill the derivative of $\\tanh x$.",
      promptLatex: "\\frac{d}{dx}\\tanh x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000033091",
            promptMarkdown: "Derivative before using the identity.",
            acceptedLatex: ["\\frac{\\cosh^2x-\\sinh^2x}{\\cosh^2x}"],
            hintMarkdown: "Apply the quotient rule to $\\sinh x/\\cosh x$."
          },
          {
            id: "00000012-0000-4000-8000-000000033092",
            promptMarkdown: "Simplified derivative.",
            acceptedLatex: ["\\operatorname{sech}^2x"],
            hintMarkdown: "Use $\\cosh^2x-\\sinh^2x=1$."
          }
        ]
      },
      hints: [
        "Use the C10 method from C10.2 Other hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000330",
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
        "Use the C10 method from C10.2 Other hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000331",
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
        "Use the C10 method from C10.3 Hyperbolic identities: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000331",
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
        "Use the C10 method from C10.3 Hyperbolic identities: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.3-H: Choose the hyperbolic addition formula.",
      promptLatex: "\\cosh(x+y)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003303-a",
          label: "A",
          bodyMarkdown: "$\\cosh(x+y)=\\cosh x\\cosh y+\\sinh x\\sinh y$."
        },
        {
          id: "00000007-0000-4000-8000-000000003303-b",
          label: "B",
          bodyMarkdown: "$\\cosh(x+y)=\\cosh x\\cosh y-\\sinh x\\sinh y$."
        },
        {
          id: "00000007-0000-4000-8000-000000003303-c",
          label: "C",
          bodyMarkdown: "$\\cosh(x+y)=\\sinh x\\cosh y+\\cosh x\\sinh y$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003303-a"]
      },
      hints: [
        "Use the C10 method from C10.3 Hyperbolic identities: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.3-H: Fill the identity proof.",
      promptLatex: "1-\\tanh^2x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000033191",
            promptMarkdown: "Rewrite using $\\sinh$ and $\\cosh$.",
            acceptedLatex: ["1-\\frac{\\sinh^2x}{\\cosh^2x}"],
            hintMarkdown: "Use the definition of $\\tanh$."
          },
          {
            id: "00000012-0000-4000-8000-000000033192",
            promptMarkdown: "Single fraction.",
            acceptedLatex: ["\\frac{\\cosh^2x-\\sinh^2x}{\\cosh^2x}"],
            hintMarkdown: "Use a common denominator."
          },
          {
            id: "00000012-0000-4000-8000-000000033193",
            promptMarkdown: "Final identity.",
            acceptedLatex: ["\\operatorname{sech}^2x"],
            hintMarkdown: "Use the main identity and reciprocal definition."
          }
        ]
      },
      hints: [
        "Use the C10 method from C10.3 Hyperbolic identities: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000331",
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
        "Use the C10 method from C10.3 Hyperbolic identities: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000332",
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
        "Use the C10 method from C10.3 Hyperbolic identities: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000332",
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
        "Use the C10 method from C10.3 Hyperbolic identities: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.3-C: Choose the hyperbolic addition formula.",
      promptLatex: "\\cosh(x+y)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003313-a",
          label: "A",
          bodyMarkdown: "$\\cosh(x+y)=\\cosh x\\cosh y+\\sinh x\\sinh y$."
        },
        {
          id: "00000007-0000-4000-8000-000000003313-b",
          label: "B",
          bodyMarkdown: "$\\cosh(x+y)=\\cosh x\\cosh y-\\sinh x\\sinh y$."
        },
        {
          id: "00000007-0000-4000-8000-000000003313-c",
          label: "C",
          bodyMarkdown: "$\\cosh(x+y)=\\sinh x\\cosh y+\\cosh x\\sinh y$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003313-a"]
      },
      hints: [
        "Use the C10 method from C10.3 Hyperbolic identities: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.3-C: Fill the identity proof.",
      promptLatex: "1-\\tanh^2x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000033291",
            promptMarkdown: "Rewrite using $\\sinh$ and $\\cosh$.",
            acceptedLatex: ["1-\\frac{\\sinh^2x}{\\cosh^2x}"],
            hintMarkdown: "Use the definition of $\\tanh$."
          },
          {
            id: "00000012-0000-4000-8000-000000033292",
            promptMarkdown: "Single fraction.",
            acceptedLatex: ["\\frac{\\cosh^2x-\\sinh^2x}{\\cosh^2x}"],
            hintMarkdown: "Use a common denominator."
          },
          {
            id: "00000012-0000-4000-8000-000000033293",
            promptMarkdown: "Final identity.",
            acceptedLatex: ["\\operatorname{sech}^2x"],
            hintMarkdown: "Use the main identity and reciprocal definition."
          }
        ]
      },
      hints: [
        "Use the C10 method from C10.3 Hyperbolic identities: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000332",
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
        "Use the C10 method from C10.3 Hyperbolic identities: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000333",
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
        "Use the C10 method from C10.4 Hyperbolic derivatives and integrals: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000333",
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
        "Use the C10 method from C10.4 Hyperbolic derivatives and integrals: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.4-H: Choose the derivative of $\\operatorname{sech}x$.",
      promptLatex: "\\operatorname{sech}x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003323-a",
          label: "A",
          bodyMarkdown:
            "$\\frac{d}{dx}\\operatorname{sech}x=-\\operatorname{sech}x\\tanh x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003323-b",
          label: "B",
          bodyMarkdown: "$\\frac{d}{dx}\\operatorname{sech}x=\\operatorname{sech}^2x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003323-c",
          label: "C",
          bodyMarkdown: "$\\frac{d}{dx}\\operatorname{sech}x=\\tanh x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003323-a"]
      },
      hints: [
        "Use the C10 method from C10.4 Hyperbolic derivatives and integrals: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.4-H: Fill the derivative calculation.",
      promptLatex: "f(x)=\\ln(\\operatorname{sech}(2x))",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000033391",
            promptMarkdown: "Derivative of the inside function.",
            acceptedLatex: ["-2\\operatorname{sech}(2x)\\tanh(2x)"],
            hintMarkdown: "Differentiate $\\operatorname{sech}(2x)$."
          },
          {
            id: "00000012-0000-4000-8000-000000033392",
            promptMarkdown: "Log derivative before cancellation.",
            acceptedLatex: [
              "\\frac{-2\\operatorname{sech}(2x)\\tanh(2x)}{\\operatorname{sech}(2x)}"
            ],
            hintMarkdown: "Use $d(\\ln u)/dx=u'/u$."
          },
          {
            id: "00000012-0000-4000-8000-000000033393",
            promptMarkdown: "Final derivative.",
            acceptedLatex: ["-2\\tanh(2x)"],
            hintMarkdown: "Cancel $\\operatorname{sech}(2x)$."
          }
        ]
      },
      hints: [
        "Use the C10 method from C10.4 Hyperbolic derivatives and integrals: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000333",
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
        "Use the C10 method from C10.4 Hyperbolic derivatives and integrals: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000334",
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
        "Use the C10 method from C10.4 Hyperbolic derivatives and integrals: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000334",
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
        "Use the C10 method from C10.4 Hyperbolic derivatives and integrals: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.4-C: Choose the derivative of $\\operatorname{sech}x$.",
      promptLatex: "\\operatorname{sech}x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003333-a",
          label: "A",
          bodyMarkdown:
            "$\\frac{d}{dx}\\operatorname{sech}x=-\\operatorname{sech}x\\tanh x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003333-b",
          label: "B",
          bodyMarkdown: "$\\frac{d}{dx}\\operatorname{sech}x=\\operatorname{sech}^2x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003333-c",
          label: "C",
          bodyMarkdown: "$\\frac{d}{dx}\\operatorname{sech}x=\\tanh x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003333-a"]
      },
      hints: [
        "Use the C10 method from C10.4 Hyperbolic derivatives and integrals: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.4-C: Fill the derivative calculation.",
      promptLatex: "f(x)=\\ln(\\operatorname{sech}(2x))",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000033491",
            promptMarkdown: "Derivative of the inside function.",
            acceptedLatex: ["-2\\operatorname{sech}(2x)\\tanh(2x)"],
            hintMarkdown: "Differentiate $\\operatorname{sech}(2x)$."
          },
          {
            id: "00000012-0000-4000-8000-000000033492",
            promptMarkdown: "Log derivative before cancellation.",
            acceptedLatex: [
              "\\frac{-2\\operatorname{sech}(2x)\\tanh(2x)}{\\operatorname{sech}(2x)}"
            ],
            hintMarkdown: "Use $d(\\ln u)/dx=u'/u$."
          },
          {
            id: "00000012-0000-4000-8000-000000033493",
            promptMarkdown: "Final derivative.",
            acceptedLatex: ["-2\\tanh(2x)"],
            hintMarkdown: "Cancel $\\operatorname{sech}(2x)$."
          }
        ]
      },
      hints: [
        "Use the C10 method from C10.4 Hyperbolic derivatives and integrals: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000334",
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
        "Use the C10 method from C10.4 Hyperbolic derivatives and integrals: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000335",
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
        "Use the C10 method from C10.5 Inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000335",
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
        "Use the C10 method from C10.5 Inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.5-D: Choose the correct restriction for inverse cosh.",
      promptLatex: "\\cosh^{-1}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003343-a",
          label: "A",
          bodyMarkdown:
            "$\\cosh^{-1}$ is the inverse of $\\cosh$ restricted to $[0,\\infty)$."
        },
        {
          id: "00000007-0000-4000-8000-000000003343-b",
          label: "B",
          bodyMarkdown: "$\\cosh^{-1}$ is the inverse of $\\cosh$ on all real numbers."
        },
        {
          id: "00000007-0000-4000-8000-000000003343-c",
          label: "C",
          bodyMarkdown: "$\\cosh^{-1}$ has domain $(-1,1)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003343-a"]
      },
      hints: [
        "Use the C10 method from C10.5 Inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.5-D: Fill the derivative derivation.",
      promptLatex: "y=\\sinh^{-1}x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000033591",
            promptMarkdown: "Implicit equation.",
            acceptedLatex: ["\\sinh y=x"],
            hintMarkdown: "Apply $\\sinh$ to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000033592",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["\\cosh y\\frac{dy}{dx}=1"],
            hintMarkdown: "Differentiate implicitly."
          },
          {
            id: "00000012-0000-4000-8000-000000033593",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac1{\\sqrt{1+x^2}}"],
            hintMarkdown: "Use $\\cosh^2y=1+\\sinh^2y=1+x^2$."
          }
        ]
      },
      hints: [
        "Use the C10 method from C10.5 Inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000335",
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
        "Use the C10 method from C10.5 Inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000336",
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
        "Use the C10 method from C10.5 Inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000336",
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
        "Use the C10 method from C10.5 Inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.5-H: Choose the correct restriction for inverse cosh.",
      promptLatex: "\\cosh^{-1}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003353-a",
          label: "A",
          bodyMarkdown:
            "$\\cosh^{-1}$ is the inverse of $\\cosh$ restricted to $[0,\\infty)$."
        },
        {
          id: "00000007-0000-4000-8000-000000003353-b",
          label: "B",
          bodyMarkdown: "$\\cosh^{-1}$ is the inverse of $\\cosh$ on all real numbers."
        },
        {
          id: "00000007-0000-4000-8000-000000003353-c",
          label: "C",
          bodyMarkdown: "$\\cosh^{-1}$ has domain $(-1,1)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003353-a"]
      },
      hints: [
        "Use the C10 method from C10.5 Inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.5-H: Fill the derivative derivation.",
      promptLatex: "y=\\sinh^{-1}x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000033691",
            promptMarkdown: "Implicit equation.",
            acceptedLatex: ["\\sinh y=x"],
            hintMarkdown: "Apply $\\sinh$ to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000033692",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["\\cosh y\\frac{dy}{dx}=1"],
            hintMarkdown: "Differentiate implicitly."
          },
          {
            id: "00000012-0000-4000-8000-000000033693",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac1{\\sqrt{1+x^2}}"],
            hintMarkdown: "Use $\\cosh^2y=1+\\sinh^2y=1+x^2$."
          }
        ]
      },
      hints: [
        "Use the C10 method from C10.5 Inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000336",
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
        "Use the C10 method from C10.5 Inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003361",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000337",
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
        "Use the C10 method from C10.5 Inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003362",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000337",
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
        "Use the C10 method from C10.5 Inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003363",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.5-C: Choose the correct restriction for inverse cosh.",
      promptLatex: "\\cosh^{-1}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003363-a",
          label: "A",
          bodyMarkdown:
            "$\\cosh^{-1}$ is the inverse of $\\cosh$ restricted to $[0,\\infty)$."
        },
        {
          id: "00000007-0000-4000-8000-000000003363-b",
          label: "B",
          bodyMarkdown: "$\\cosh^{-1}$ is the inverse of $\\cosh$ on all real numbers."
        },
        {
          id: "00000007-0000-4000-8000-000000003363-c",
          label: "C",
          bodyMarkdown: "$\\cosh^{-1}$ has domain $(-1,1)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003363-a"]
      },
      hints: [
        "Use the C10 method from C10.5 Inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003364",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.5-C: Fill the derivative derivation.",
      promptLatex: "y=\\sinh^{-1}x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000033791",
            promptMarkdown: "Implicit equation.",
            acceptedLatex: ["\\sinh y=x"],
            hintMarkdown: "Apply $\\sinh$ to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000033792",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["\\cosh y\\frac{dy}{dx}=1"],
            hintMarkdown: "Differentiate implicitly."
          },
          {
            id: "00000012-0000-4000-8000-000000033793",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac1{\\sqrt{1+x^2}}"],
            hintMarkdown: "Use $\\cosh^2y=1+\\sinh^2y=1+x^2$."
          }
        ]
      },
      hints: [
        "Use the C10 method from C10.5 Inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000337",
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
        "Use the C10 method from C10.5 Inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000338",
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
        "Use the C10 method from C10.6 Integration leading to inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003372",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000338",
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
        "Use the C10 method from C10.6 Integration leading to inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003373",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.6-C: Choose the matching inverse hyperbolic function.",
      promptLatex: "\\sqrt{x^2+a^2}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003373-a",
          label: "A",
          bodyMarkdown: "$\\int dx/\\sqrt{x^2+a^2}$ leads to $\\sinh^{-1}(x/a)+C$."
        },
        {
          id: "00000007-0000-4000-8000-000000003373-b",
          label: "B",
          bodyMarkdown: "$\\int dx/\\sqrt{x^2+a^2}$ leads to $\\cosh^{-1}(x/a)+C$."
        },
        {
          id: "00000007-0000-4000-8000-000000003373-c",
          label: "C",
          bodyMarkdown: "$\\int dx/\\sqrt{x^2+a^2}$ leads to $\\tanh^{-1}(x/a)+C$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003373-a"]
      },
      hints: [
        "Use the C10 method from C10.6 Integration leading to inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.6-C: Fill the inverse-hyperbolic setup.",
      promptLatex: "\\int\\frac{dx}{\\sqrt{x^2-2x+10}}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000033891",
            promptMarkdown: "Quadratic rewrite.",
            acceptedLatex: ["(x-1)^2+3^2"],
            hintMarkdown: "Complete the square."
          },
          {
            id: "00000012-0000-4000-8000-000000033892",
            promptMarkdown: "Substitution.",
            acceptedLatex: ["u=x-1"],
            hintMarkdown: "Shift the variable."
          },
          {
            id: "00000012-0000-4000-8000-000000033893",
            promptMarkdown: "Final antiderivative.",
            acceptedLatex: ["\\sinh^{-1}\\left(\\frac{x-1}{3}\\right)+C"],
            hintMarkdown: "Use the $\\sqrt{u^2+a^2}$ formula with $a=3$."
          }
        ]
      },
      hints: [
        "Use the C10 method from C10.6 Integration leading to inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003375",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000338",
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
        "Use the C10 method from C10.6 Integration leading to inverse hyperbolic functions: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003381",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000339",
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
        "Use the C10 method from C10.7 Hyperbolic formula summary: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003382",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000339",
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
        "Use the C10 method from C10.7 Hyperbolic formula summary: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003383",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C10.7-T: Choose the correct formula-priority habit.",
      promptLatex: "C10\\text{ formula priority}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003383-a",
          label: "A",
          bodyMarkdown:
            "Know $\\sinh$, $\\cosh$, their derivatives, $\\tanh$, and $\\cosh^2-\\sinh^2=1$ first."
        },
        {
          id: "00000007-0000-4000-8000-000000003383-b",
          label: "B",
          bodyMarkdown: "Memorise only Maple syntax."
        },
        {
          id: "00000007-0000-4000-8000-000000003383-c",
          label: "C",
          bodyMarkdown: "Treat hyperbolic functions as periodic trig functions."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003383-a"]
      },
      hints: [
        "Use the C10 method from C10.7 Hyperbolic formula summary: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003384",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C10.7-T: Fill the core formula card.",
      promptLatex: "\\sinh,\\cosh\\text{ formula card}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000033991",
            promptMarkdown: "$\\sinh$ definition.",
            acceptedLatex: ["\\sinh x=\\frac{e^x-e^{-x}}2"],
            hintMarkdown: "Start with the definition of $\\sinh$."
          },
          {
            id: "00000012-0000-4000-8000-000000033992",
            promptMarkdown: "$\\cosh$ definition.",
            acceptedLatex: ["\\cosh x=\\frac{e^x+e^{-x}}2"],
            hintMarkdown: "Then write the definition of $\\cosh$."
          },
          {
            id: "00000012-0000-4000-8000-000000033993",
            promptMarkdown: "$\\sinh$ derivative.",
            acceptedLatex: ["\\frac{d}{dx}\\sinh x=\\cosh x"],
            hintMarkdown: "Add the first derivative rule."
          }
        ]
      },
      hints: [
        "Use the C10 method from C10.7 Hyperbolic formula summary: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003385",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000339",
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
        "Use the C10 method from C10.7 Hyperbolic formula summary: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000340",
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
        "Use the C10 method from C10.8 Catenary appendix: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000340",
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
        "Use the C10 method from C10.8 Catenary appendix: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C10.8-A: Choose the correct role of the catenary appendix.",
      promptLatex: "f''(x)=\\frac wH\\sqrt{1+(f'(x))^2}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003393-a",
          label: "A",
          bodyMarkdown:
            "The catenary proof uses arc length and force balance to produce a differential equation."
        },
        {
          id: "00000007-0000-4000-8000-000000003393-b",
          label: "B",
          bodyMarkdown:
            "The catenary is assumed to be a parabola and then fitted to data."
        },
        {
          id: "00000007-0000-4000-8000-000000003393-c",
          label: "C",
          bodyMarkdown: "The catenary theorem is a Maple plotting convention."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003393-a"]
      },
      hints: [
        "Use the C10 method from C10.8 Catenary appendix: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000341",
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
        "Use the C10 method from C10.8 Catenary appendix: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000003402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000341",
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
        "Use the C10 method from C10.8 Catenary appendix: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000003411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000342",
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
        "Use the C10 method from C10.9 Maple notes: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000342",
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
        "Use the C10 method from C10.9 Maple notes: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "C10.9-A: Choose the Maple-note warning about hyperbolic/trig analogy.",
      promptLatex: "\\texttt{int(sech(x),x)}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003413-a",
          label: "A",
          bodyMarkdown:
            "$\\texttt{int}(\\texttt{sech}(x),x)$ returns $\\arctan(\\sinh x)$ in the notes."
        },
        {
          id: "00000007-0000-4000-8000-000000003413-b",
          label: "B",
          bodyMarkdown:
            "$\\texttt{int}(\\texttt{sech}(x),x)$ returns $\\operatorname{sech}^2x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003413-c",
          label: "C",
          bodyMarkdown:
            "$\\texttt{int}(\\texttt{sech}(x),x)$ is not recognised by Maple."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003413-a"]
      },
      hints: [
        "Use the C10 method from C10.9 Maple notes: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000343",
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
        "Use the C10 method from C10.P Problems for Chapter 10: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000343",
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
        "Use the C10 method from C10.P Problems for Chapter 10: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003423",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C10.P-Q: Choose the safest C10 exam habit.",
      promptLatex: "\\sinh x,\\ \\cosh x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003423-a",
          label: "A",
          bodyMarkdown: "When unsure, rewrite $\\sinh$ and $\\cosh$ using exponentials."
        },
        {
          id: "00000007-0000-4000-8000-000000003423-b",
          label: "B",
          bodyMarkdown:
            "When unsure, assume the exact trig identity with no sign changes."
        },
        {
          id: "00000007-0000-4000-8000-000000003423-c",
          label: "C",
          bodyMarkdown: "When unsure, ignore domains of inverse hyperbolic functions."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003423-a"]
      },
      hints: [
        "Use the C10 method from C10.P Problems for Chapter 10: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.",
        "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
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
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000017",
      title: "C10 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000003251",
        "00000007-0000-4000-8000-000000003252",
        "00000007-0000-4000-8000-000000003253",
        "00000007-0000-4000-8000-000000003254",
        "00000007-0000-4000-8000-000000003255",
        "00000007-0000-4000-8000-000000003261"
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
      id: "00000014-0000-4000-8000-000000000072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000017",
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
      id: "00000014-0000-4000-8000-000000000073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000017",
      widgetKey: "function-inequality-refresher",
      title: "C10: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000017",
      widgetKey: "secant-tangent",
      title: "C10: Secant to Tangent Explorer",
      promptMarkdown:
        "Use the secant to tangent explorer to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000017",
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
      id: "00000010-0000-4000-8000-000000003251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003251",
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
      id: "00000010-0000-4000-8000-000000003252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003252",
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
      id: "00000010-0000-4000-8000-000000003253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003253",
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
      id: "00000010-0000-4000-8000-000000003254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003254",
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
      id: "00000010-0000-4000-8000-000000003255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003255",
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
      id: "00000010-0000-4000-8000-000000003261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003261",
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
      id: "00000010-0000-4000-8000-000000003262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003262",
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
      id: "00000010-0000-4000-8000-000000003263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003263",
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
      id: "00000010-0000-4000-8000-000000003264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003264",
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
      id: "00000010-0000-4000-8000-000000003265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003265",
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
      id: "00000010-0000-4000-8000-000000003271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003271",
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
      id: "00000010-0000-4000-8000-000000003272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003272",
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
      id: "00000010-0000-4000-8000-000000003273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003273",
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
      id: "00000010-0000-4000-8000-000000003274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003274",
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
      id: "00000010-0000-4000-8000-000000003275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003275",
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
      id: "00000010-0000-4000-8000-000000003281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003281",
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
      id: "00000010-0000-4000-8000-000000003282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003282",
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
      id: "00000010-0000-4000-8000-000000003283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003283",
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
      id: "00000010-0000-4000-8000-000000003284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003284",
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
      id: "00000010-0000-4000-8000-000000003285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003285",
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
      id: "00000010-0000-4000-8000-000000003291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003291",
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
      id: "00000010-0000-4000-8000-000000003292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003292",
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
      id: "00000010-0000-4000-8000-000000003293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003293",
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
      id: "00000010-0000-4000-8000-000000003294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003294",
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
      id: "00000010-0000-4000-8000-000000003295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003295",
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
      id: "00000010-0000-4000-8000-000000003301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003301",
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
      id: "00000010-0000-4000-8000-000000003302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003302",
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
      id: "00000010-0000-4000-8000-000000003303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003303",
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
      id: "00000010-0000-4000-8000-000000003304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003304",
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
      id: "00000010-0000-4000-8000-000000003305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003305",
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
      id: "00000010-0000-4000-8000-000000003311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003311",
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
      id: "00000010-0000-4000-8000-000000003312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003312",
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
      id: "00000010-0000-4000-8000-000000003313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003313",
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
      id: "00000010-0000-4000-8000-000000003314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003314",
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
      id: "00000010-0000-4000-8000-000000003315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003315",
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
      id: "00000010-0000-4000-8000-000000003321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003321",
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
      id: "00000010-0000-4000-8000-000000003322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003322",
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
      id: "00000010-0000-4000-8000-000000003323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003323",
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
      id: "00000010-0000-4000-8000-000000003324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003324",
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
      id: "00000010-0000-4000-8000-000000003325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003325",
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
      id: "00000010-0000-4000-8000-000000003331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003331",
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
      id: "00000010-0000-4000-8000-000000003332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003332",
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
      id: "00000010-0000-4000-8000-000000003333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003333",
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
      id: "00000010-0000-4000-8000-000000003334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003334",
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
      id: "00000010-0000-4000-8000-000000003335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003335",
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
      id: "00000010-0000-4000-8000-000000003341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003341",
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
      id: "00000010-0000-4000-8000-000000003342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003342",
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
      id: "00000010-0000-4000-8000-000000003343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003343",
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
      id: "00000010-0000-4000-8000-000000003344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003344",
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
      id: "00000010-0000-4000-8000-000000003345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003345",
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
      id: "00000010-0000-4000-8000-000000003351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003351",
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
      id: "00000010-0000-4000-8000-000000003352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003352",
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
      id: "00000010-0000-4000-8000-000000003353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003353",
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
      id: "00000010-0000-4000-8000-000000003354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003354",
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
      id: "00000010-0000-4000-8000-000000003355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003355",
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
      id: "00000010-0000-4000-8000-000000003361",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003361",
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
      id: "00000010-0000-4000-8000-000000003362",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003362",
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
      id: "00000010-0000-4000-8000-000000003363",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003363",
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
      id: "00000010-0000-4000-8000-000000003364",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003364",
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
      id: "00000010-0000-4000-8000-000000003365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003365",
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
      id: "00000010-0000-4000-8000-000000003371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003371",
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
      id: "00000010-0000-4000-8000-000000003372",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003372",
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
      id: "00000010-0000-4000-8000-000000003373",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003373",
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
      id: "00000010-0000-4000-8000-000000003374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003374",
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
      id: "00000010-0000-4000-8000-000000003375",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003375",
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
      id: "00000010-0000-4000-8000-000000003381",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003381",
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
      id: "00000010-0000-4000-8000-000000003382",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003382",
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
      id: "00000010-0000-4000-8000-000000003383",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003383",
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
      id: "00000010-0000-4000-8000-000000003384",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003384",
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
      id: "00000010-0000-4000-8000-000000003385",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003385",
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
      id: "00000010-0000-4000-8000-000000003391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003391",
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
      id: "00000010-0000-4000-8000-000000003392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003392",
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
      id: "00000010-0000-4000-8000-000000003393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003393",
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
      id: "00000010-0000-4000-8000-000000003401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003401",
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
      id: "00000010-0000-4000-8000-000000003402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003402",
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
      id: "00000010-0000-4000-8000-000000003411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003411",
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
      id: "00000010-0000-4000-8000-000000003412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003412",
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
      id: "00000010-0000-4000-8000-000000003413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003413",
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
      id: "00000010-0000-4000-8000-000000003421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003421",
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
      id: "00000010-0000-4000-8000-000000003422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003422",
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
      id: "00000010-0000-4000-8000-000000003423",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003423",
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
    id: "00000008-0000-4000-8000-000000000017",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c10-boss",
    title: "C10 Boss Fight: Hyperbolic Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000017",
    questionIds: [
      "00000007-0000-4000-8000-000000003251",
      "00000007-0000-4000-8000-000000003252",
      "00000007-0000-4000-8000-000000003253",
      "00000007-0000-4000-8000-000000003255",
      "00000007-0000-4000-8000-000000003261",
      "00000007-0000-4000-8000-000000003262",
      "00000007-0000-4000-8000-000000003263",
      "00000007-0000-4000-8000-000000003265",
      "00000007-0000-4000-8000-000000003271",
      "00000007-0000-4000-8000-000000003272"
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
      leafKey: "C10.1-D#326",
      code: "C10.1-D",
      chapterCode: "C10",
      sectionCode: "C10.1",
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
      widgetKey: "function-inequality-refresher",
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
      leafKey: "C10.1-H#327",
      code: "C10.1-H",
      chapterCode: "C10",
      sectionCode: "C10.1",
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
      widgetKey: "hyperbolic",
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
      leafKey: "C10.1-C#328",
      code: "C10.1-C",
      chapterCode: "C10",
      sectionCode: "C10.1",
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
      widgetKey: "hyperbolic",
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
      leafKey: "C10.2-D#329",
      code: "C10.2-D",
      chapterCode: "C10",
      sectionCode: "C10.2",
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
      widgetKey: "function-inequality-refresher",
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
      leafKey: "C10.2-C#330",
      code: "C10.2-C",
      chapterCode: "C10",
      sectionCode: "C10.2",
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
      widgetKey: "function-inequality-refresher",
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
      leafKey: "C10.3-H#331",
      code: "C10.3-H",
      chapterCode: "C10",
      sectionCode: "C10.3",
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
      widgetKey: "function-inequality-refresher",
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
      leafKey: "C10.3-C#332",
      code: "C10.3-C",
      chapterCode: "C10",
      sectionCode: "C10.3",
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
      widgetKey: "hyperbolic",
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
      leafKey: "C10.4-H#333",
      code: "C10.4-H",
      chapterCode: "C10",
      sectionCode: "C10.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003321",
        "00000007-0000-4000-8000-000000003322",
        "00000007-0000-4000-8000-000000003323",
        "00000007-0000-4000-8000-000000003324",
        "00000007-0000-4000-8000-000000003325"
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
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003321",
        "00000007-0000-4000-8000-000000003322",
        "00000007-0000-4000-8000-000000003323",
        "00000007-0000-4000-8000-000000003325"
      ]
    },
    {
      leafKey: "C10.4-C#334",
      code: "C10.4-C",
      chapterCode: "C10",
      sectionCode: "C10.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003331",
        "00000007-0000-4000-8000-000000003332",
        "00000007-0000-4000-8000-000000003333",
        "00000007-0000-4000-8000-000000003334",
        "00000007-0000-4000-8000-000000003335"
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
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003331",
        "00000007-0000-4000-8000-000000003332",
        "00000007-0000-4000-8000-000000003333",
        "00000007-0000-4000-8000-000000003335"
      ]
    },
    {
      leafKey: "C10.5-D#335",
      code: "C10.5-D",
      chapterCode: "C10",
      sectionCode: "C10.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003341",
        "00000007-0000-4000-8000-000000003342",
        "00000007-0000-4000-8000-000000003343",
        "00000007-0000-4000-8000-000000003344",
        "00000007-0000-4000-8000-000000003345"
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
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003341",
        "00000007-0000-4000-8000-000000003342",
        "00000007-0000-4000-8000-000000003343",
        "00000007-0000-4000-8000-000000003345"
      ]
    },
    {
      leafKey: "C10.5-H#336",
      code: "C10.5-H",
      chapterCode: "C10",
      sectionCode: "C10.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003351",
        "00000007-0000-4000-8000-000000003352",
        "00000007-0000-4000-8000-000000003353",
        "00000007-0000-4000-8000-000000003354",
        "00000007-0000-4000-8000-000000003355"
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
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003351",
        "00000007-0000-4000-8000-000000003352",
        "00000007-0000-4000-8000-000000003353",
        "00000007-0000-4000-8000-000000003355"
      ]
    },
    {
      leafKey: "C10.5-C#337",
      code: "C10.5-C",
      chapterCode: "C10",
      sectionCode: "C10.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003361",
        "00000007-0000-4000-8000-000000003362",
        "00000007-0000-4000-8000-000000003363",
        "00000007-0000-4000-8000-000000003364",
        "00000007-0000-4000-8000-000000003365"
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
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003361",
        "00000007-0000-4000-8000-000000003362",
        "00000007-0000-4000-8000-000000003363",
        "00000007-0000-4000-8000-000000003365"
      ]
    },
    {
      leafKey: "C10.6-C#338",
      code: "C10.6-C",
      chapterCode: "C10",
      sectionCode: "C10.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003371",
        "00000007-0000-4000-8000-000000003372",
        "00000007-0000-4000-8000-000000003373",
        "00000007-0000-4000-8000-000000003374",
        "00000007-0000-4000-8000-000000003375"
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
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003371",
        "00000007-0000-4000-8000-000000003372",
        "00000007-0000-4000-8000-000000003373",
        "00000007-0000-4000-8000-000000003375"
      ]
    },
    {
      leafKey: "C10.7-T#339",
      code: "C10.7-T",
      chapterCode: "C10",
      sectionCode: "C10.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003381",
        "00000007-0000-4000-8000-000000003382",
        "00000007-0000-4000-8000-000000003383",
        "00000007-0000-4000-8000-000000003384",
        "00000007-0000-4000-8000-000000003385"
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
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003381",
        "00000007-0000-4000-8000-000000003382",
        "00000007-0000-4000-8000-000000003383",
        "00000007-0000-4000-8000-000000003385"
      ]
    },
    {
      leafKey: "C10.8-A#340",
      code: "C10.8-A",
      chapterCode: "C10",
      sectionCode: "C10.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003391",
        "00000007-0000-4000-8000-000000003392",
        "00000007-0000-4000-8000-000000003393"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "hyperbolic",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003391",
        "00000007-0000-4000-8000-000000003392",
        "00000007-0000-4000-8000-000000003393"
      ]
    },
    {
      leafKey: "C10.8-H#341",
      code: "C10.8-H",
      chapterCode: "C10",
      sectionCode: "C10.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003401",
        "00000007-0000-4000-8000-000000003402"
      ],
      questionKinds: ["free-form-latex", "numeric"],
      questionCount: 2,
      widgetKey: "hyperbolic",
      authoredOverlay: true,
      authoredReview: "C10 manual authored exam-quality pass",
      authoredQuestionCount: 2,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003401",
        "00000007-0000-4000-8000-000000003402"
      ]
    },
    {
      leafKey: "C10.9-A#342",
      code: "C10.9-A",
      chapterCode: "C10",
      sectionCode: "C10.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003411",
        "00000007-0000-4000-8000-000000003412",
        "00000007-0000-4000-8000-000000003413"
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
        "00000007-0000-4000-8000-000000003411",
        "00000007-0000-4000-8000-000000003412",
        "00000007-0000-4000-8000-000000003413"
      ]
    },
    {
      leafKey: "C10.P-Q#343",
      code: "C10.P-Q",
      chapterCode: "C10",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003421",
        "00000007-0000-4000-8000-000000003422",
        "00000007-0000-4000-8000-000000003423"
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
        "00000007-0000-4000-8000-000000003421",
        "00000007-0000-4000-8000-000000003422",
        "00000007-0000-4000-8000-000000003423"
      ]
    }
  ]
};
