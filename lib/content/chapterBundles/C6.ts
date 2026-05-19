import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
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
  topic: {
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
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000247",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.1-T",
      title: "Topic: undoing functions and graphical intuition for inverses",
      order: 247,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463",
        "00000007-0000-4000-8000-000000002464",
        "00000007-0000-4000-8000-000000002465"
      ],
      lessonMarkdown:
        "What this means:\nAn inverse function undoes another function. If $f$ sends an input $x$ to an output $y$, then its inverse $g$ sends that output back to the original input:\n\n$$y=f(x)\\quad\\Longleftrightarrow\\quad x=g(y).$$\n\nFor $f(x)=x^2$, the inverse depends on the domain. On $[0,\\infty)$ the inverse is $g(x)=\\sqrt{x}$; on $(-\\infty,0]$ the inverse is $g(x)=-\\sqrt{x}$. On all of $\\mathbb{R}$, $x^2$ has no inverse function because most outputs come from two inputs.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000248",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.2-D",
      title: "Definitions: one-to-one/injective function and horizontal-line test",
      order: 248,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002471",
        "00000007-0000-4000-8000-000000002472",
        "00000007-0000-4000-8000-000000002473",
        "00000007-0000-4000-8000-000000002474",
        "00000007-0000-4000-8000-000000002475"
      ],
      lessonMarkdown:
        "What this means:\nA function is one-to-one, or injective, when each output comes from at most one input. Algebraically,\n\n$$f(x_1)=f(x_2)\\Rightarrow x_1=x_2.$$\n\nEquivalently, different inputs must give different outputs. This is exactly the condition needed before a function can have an inverse function.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000249",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.2-H",
      title: "Theorem/proposition family: horizontal line test",
      order: 249,
      contentType: "theorem",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002481",
        "00000007-0000-4000-8000-000000002482",
        "00000007-0000-4000-8000-000000002483",
        "00000007-0000-4000-8000-000000002484",
        "00000007-0000-4000-8000-000000002485"
      ],
      lessonMarkdown:
        "What this means:\nFor real-valued functions, the horizontal line test says that $f$ is one-to-one exactly when every horizontal line meets the graph at most once. A useful sufficient test is monotonicity:\n\n$$f\\text{ increasing or decreasing}\\Rightarrow f\\text{ one-to-one}.$$\n\nThe domain must be a single interval for derivative-sign monotonicity arguments. The tangent function has positive derivative on its pieces but is not one-to-one on its disconnected full domain.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000250",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.2-C",
      title: "Worked examples: test one-to-one behaviour and restrict domains",
      order: 250,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002491",
        "00000007-0000-4000-8000-000000002492",
        "00000007-0000-4000-8000-000000002493",
        "00000007-0000-4000-8000-000000002494",
        "00000007-0000-4000-8000-000000002495"
      ],
      lessonMarkdown:
        "What this means:\nTo disprove one-to-one behaviour, find two different inputs with the same output. For $f(x)=x^2$ on $\\mathbb{R}$,\n\n$$f(-2)=4=f(2),\\qquad -2\\ne2,$$\n\nso $f$ is not one-to-one. Restricting the domain to $[0,\\infty)$ or $(-\\infty,0]$ makes $x^2$ one-to-one.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.3-D",
      title:
        "Definitions: inverse function, inverse domain/range relationship, composition identity",
      order: 251,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002501",
        "00000007-0000-4000-8000-000000002502",
        "00000007-0000-4000-8000-000000002503",
        "00000007-0000-4000-8000-000000002504",
        "00000007-0000-4000-8000-000000002505"
      ],
      lessonMarkdown:
        "What this means:\nIf $f$ is one-to-one, its inverse is written $f^{-1}$. The inverse has domain equal to the range of $f$ and range equal to the domain of $f$. The composition identities are\n\n$$f^{-1}(f(x))=x\\quad(x\\in\\operatorname{Dom}(f)),$$\n\n$$f(f^{-1}(y))=y\\quad(y\\in\\operatorname{Range}(f)).$$\n\nThe notation $f^{-1}$ means inverse function, not reciprocal.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.3-H",
      title:
        "Theorem: a one-to-one function has a unique inverse with swapped domain/range and composit...",
      order: 252,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002511",
        "00000007-0000-4000-8000-000000002512",
        "00000007-0000-4000-8000-000000002513",
        "00000007-0000-4000-8000-000000002514",
        "00000007-0000-4000-8000-000000002515"
      ],
      lessonMarkdown:
        "What this means:\nThe inverse-existence theorem says that a one-to-one function has a unique inverse function. For every output $y$ in the range of $f$, there is a unique input $x$ in the domain with $f(x)=y$. Define $f^{-1}(y)=x$. This is why one-to-one behaviour is the exact condition needed for inverse functions.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.3-C",
      title: "Worked examples: find inverse formulae and graph inverse functions",
      order: 253,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002521",
        "00000007-0000-4000-8000-000000002522",
        "00000007-0000-4000-8000-000000002523",
        "00000007-0000-4000-8000-000000002524",
        "00000007-0000-4000-8000-000000002525"
      ],
      lessonMarkdown:
        "What this means:\nTo find an inverse formula, write $y=f(x)$, solve for $x$ in terms of $y$, then rename the input. For $f(x)=3x+1$,\n\n$$y=3x+1\\Longrightarrow x=\\frac{y-1}{3},$$\n\nso\n\n$$f^{-1}(x)=\\frac{x-1}{3}.$$\n\nGraphs of inverse functions are reflections of each other in the line $y=x$.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.4-H",
      title:
        "Theorem: derivative of an inverse function and hypotheses for local inverse behaviour",
      order: 254,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002531",
        "00000007-0000-4000-8000-000000002532",
        "00000007-0000-4000-8000-000000002533"
      ],
      lessonMarkdown:
        "What this means:\nIf $I$ is an open interval, $f:I\\to\\mathbb{R}$ is differentiable, and $f'(x)\\ne0$ on $I$, then $f$ is one-to-one and its inverse $g$ is differentiable on $\\operatorname{Range}(f)$. The derivative is\n\n$$g'(x)=\\frac{1}{f'(g(x))}.$$\n\nThe formula comes from differentiating $f(g(x))=x$ and solving for $g'(x)$.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.4-C",
      title:
        "Worked examples: compute inverse derivatives without explicitly finding the inverse",
      order: 255,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002541",
        "00000007-0000-4000-8000-000000002542",
        "00000007-0000-4000-8000-000000002543",
        "00000007-0000-4000-8000-000000002544",
        "00000007-0000-4000-8000-000000002545"
      ],
      lessonMarkdown:
        "What this means:\nTo compute an inverse derivative at a target output $a$, first find the input $u$ such that $f(u)=a$. Then\n\n$$g'(a)=\\frac{1}{f'(u)}.$$\n\nFor $f(x)=4x+\\cos x$, the inverse value at $2\\pi$ is $g(2\\pi)=\\frac{\\pi}{2}$ because $f(\\frac{\\pi}{2})=2\\pi$. Since $f'(x)=4-\\sin x$, $f'(\\frac{\\pi}{2})=3$, so $g'(2\\pi)=\\frac13$.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000256",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.5-D",
      title: "Definitions: arcsin, arccos, arctan and their restricted domains/ranges",
      order: 256,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002551",
        "00000007-0000-4000-8000-000000002552",
        "00000007-0000-4000-8000-000000002553",
        "00000007-0000-4000-8000-000000002554",
        "00000007-0000-4000-8000-000000002555"
      ],
      lessonMarkdown:
        "What this means:\nThe ordinary sine, cosine, and tangent functions must be restricted before they have inverses. The principal inverse trig functions are\n\n$$\\sin^{-1}:[-1,1]\\to[-\\pi/2,\\pi/2],$$\n\n$$\\cos^{-1}:[-1,1]\\to[0,\\pi],$$\n\n$$\\tan^{-1}:\\mathbb{R}\\to(-\\pi/2,\\pi/2).$$\n\nThese ranges determine the correct signs in exact-value questions.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000257",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.5-H",
      title: "Theorem/formula family: applications to the trigonometric functions",
      order: 257,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002561",
        "00000007-0000-4000-8000-000000002562",
        "00000007-0000-4000-8000-000000002563",
        "00000007-0000-4000-8000-000000002564",
        "00000007-0000-4000-8000-000000002565"
      ],
      lessonMarkdown:
        "What this means:\nThe inverse trig derivatives are\n\n$$\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}},$$\n\n$$\\frac{d}{dx}\\cos^{-1}x=-\\frac1{\\sqrt{1-x^2}},$$\n\n$$\\frac{d}{dx}\\tan^{-1}x=\\frac1{1+x^2}.$$\n\nThey can be derived using implicit differentiation and the principal ranges. A key identity is $\\sin^{-1}x+\\cos^{-1}x=\\frac{\\pi}{2}$ for $-1\\le x\\le1$.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000258",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.5-C",
      title:
        "Worked examples: evaluate inverse trig expressions and differentiate inverse trig functions",
      order: 258,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002571",
        "00000007-0000-4000-8000-000000002572",
        "00000007-0000-4000-8000-000000002573",
        "00000007-0000-4000-8000-000000002574",
        "00000007-0000-4000-8000-000000002575"
      ],
      lessonMarkdown:
        "What this means:\nFor mixed inverse trig expressions, introduce an angle in the principal range. If $\\theta=\\cos^{-1}(3/5)$, then $\\cos\\theta=3/5$ and $0\\le\\theta\\le\\pi$. Since the sine is non-negative in this range,\n\n$$\\sin\\theta=\\sqrt{1-(3/5)^2}=4/5.$$\n\nFor derivatives, combine the inverse trig derivative with the chain rule.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000259",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.6-A",
      title: "Application: Maple inverse-function and inverse-trig syntax",
      order: 259,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002581",
        "00000007-0000-4000-8000-000000002582",
        "00000007-0000-4000-8000-000000002583"
      ],
      lessonMarkdown:
        "What this means:\nMaple writes inverse trigonometric functions with arc names:\n\n$$\\sin^{-1}x\\leftrightarrow\\texttt{arcsin}(x),\\quad \\cos^{-1}x\\leftrightarrow\\texttt{arccos}(x),\\quad \\tan^{-1}x\\leftrightarrow\\texttt{arctan}(x).$$\n\nIt also recognises $\\texttt{arccsc}$, $\\texttt{arcsec}$, and $\\texttt{arccot}$. The notes' plot example compares $\\texttt{arctan}(x)$ and $\\texttt{arccsc}(x)$ and asks students to explain the gap around zero in $\\texttt{arccsc}(x)$.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000260",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.P-Q",
      title:
        "Practice categories: injectivity, inverse functions, inverse derivatives, inverse trig, Maple",
      order: 260,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002591",
        "00000007-0000-4000-8000-000000002592",
        "00000007-0000-4000-8000-000000002593"
      ],
      lessonMarkdown:
        "What this means:\nC6 questions usually ask for one of four moves: prove one-to-one, find or interpret an inverse, compute an inverse derivative, or handle inverse trig principal ranges. A complete answer tracks the domain and range at every step. The common trap is treating $f^{-1}$ as $1/f$ or ignoring a required domain restriction.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000247",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      inventoryCode: "C6.1-T",
      kind: "definition",
      title: "C6.1 Undoing Functions",
      bodyMarkdown:
        "What this means:\nAn inverse function undoes another function. If $f$ sends an input $x$ to an output $y$, then its inverse $g$ sends that output back to the original input:\n\n$$y=f(x)\\quad\\Longleftrightarrow\\quad x=g(y).$$\n\nFor $f(x)=x^2$, the inverse depends on the domain. On $[0,\\infty)$ the inverse is $g(x)=\\sqrt{x}$; on $(-\\infty,0]$ the inverse is $g(x)=-\\sqrt{x}$. On all of $\\mathbb{R}$, $x^2$ has no inverse function because most outputs come from two inputs.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "g(f(x))=x,\\qquad f(g(y))=y",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463",
        "00000007-0000-4000-8000-000000002464",
        "00000007-0000-4000-8000-000000002465"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000248",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      inventoryCode: "C6.2-D",
      kind: "definition",
      title: "C6.2 One-to-One Functions",
      bodyMarkdown:
        "What this means:\nA function is one-to-one, or injective, when each output comes from at most one input. Algebraically,\n\n$$f(x_1)=f(x_2)\\Rightarrow x_1=x_2.$$\n\nEquivalently, different inputs must give different outputs. This is exactly the condition needed before a function can have an inverse function.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f(x_1)=f(x_2)\\Rightarrow x_1=x_2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002471",
        "00000007-0000-4000-8000-000000002472",
        "00000007-0000-4000-8000-000000002473",
        "00000007-0000-4000-8000-000000002474",
        "00000007-0000-4000-8000-000000002475"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000249",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      inventoryCode: "C6.2-H",
      kind: "theorem",
      title: "C6.2 Horizontal Line Test and Monotonicity",
      bodyMarkdown:
        "What this means:\nFor real-valued functions, the horizontal line test says that $f$ is one-to-one exactly when every horizontal line meets the graph at most once. A useful sufficient test is monotonicity:\n\n$$f\\text{ increasing or decreasing}\\Rightarrow f\\text{ one-to-one}.$$\n\nThe domain must be a single interval for derivative-sign monotonicity arguments. The tangent function has positive derivative on its pieces but is not one-to-one on its disconnected full domain.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\text{one-to-one}\\Longleftrightarrow\\text{every horizontal line cuts the graph at most once}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002481",
        "00000007-0000-4000-8000-000000002482",
        "00000007-0000-4000-8000-000000002483",
        "00000007-0000-4000-8000-000000002484",
        "00000007-0000-4000-8000-000000002485"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000250",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      inventoryCode: "C6.2-C",
      kind: "computation",
      title: "C6.2 Testing and Restricting Domains",
      bodyMarkdown:
        "What this means:\nTo disprove one-to-one behaviour, find two different inputs with the same output. For $f(x)=x^2$ on $\\mathbb{R}$,\n\n$$f(-2)=4=f(2),\\qquad -2\\ne2,$$\n\nso $f$ is not one-to-one. Restricting the domain to $[0,\\infty)$ or $(-\\infty,0]$ makes $x^2$ one-to-one.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f(-2)=f(2)\\text{ but }-2\\ne2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002491",
        "00000007-0000-4000-8000-000000002492",
        "00000007-0000-4000-8000-000000002493",
        "00000007-0000-4000-8000-000000002494",
        "00000007-0000-4000-8000-000000002495"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      inventoryCode: "C6.3-D",
      kind: "definition",
      title: "C6.3 Inverse Function Definition",
      bodyMarkdown:
        "What this means:\nIf $f$ is one-to-one, its inverse is written $f^{-1}$. The inverse has domain equal to the range of $f$ and range equal to the domain of $f$. The composition identities are\n\n$$f^{-1}(f(x))=x\\quad(x\\in\\operatorname{Dom}(f)),$$\n\n$$f(f^{-1}(y))=y\\quad(y\\in\\operatorname{Range}(f)).$$\n\nThe notation $f^{-1}$ means inverse function, not reciprocal.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f^{-1}(f(x))=x,\\qquad f(f^{-1}(y))=y",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002501",
        "00000007-0000-4000-8000-000000002502",
        "00000007-0000-4000-8000-000000002503",
        "00000007-0000-4000-8000-000000002504",
        "00000007-0000-4000-8000-000000002505"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      inventoryCode: "C6.3-H",
      kind: "theorem",
      title: "C6.3 Existence and Uniqueness of Inverses",
      bodyMarkdown:
        "What this means:\nThe inverse-existence theorem says that a one-to-one function has a unique inverse function. For every output $y$ in the range of $f$, there is a unique input $x$ in the domain with $f(x)=y$. Define $f^{-1}(y)=x$. This is why one-to-one behaviour is the exact condition needed for inverse functions.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "f\\text{ one-to-one}\\Rightarrow \\exists!\\ f^{-1}:\\operatorname{Range}(f)\\to\\operatorname{Dom}(f)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002511",
        "00000007-0000-4000-8000-000000002512",
        "00000007-0000-4000-8000-000000002513",
        "00000007-0000-4000-8000-000000002514",
        "00000007-0000-4000-8000-000000002515"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      inventoryCode: "C6.3-C",
      kind: "computation",
      title: "C6.3 Finding Inverse Formulae",
      bodyMarkdown:
        "What this means:\nTo find an inverse formula, write $y=f(x)$, solve for $x$ in terms of $y$, then rename the input. For $f(x)=3x+1$,\n\n$$y=3x+1\\Longrightarrow x=\\frac{y-1}{3},$$\n\nso\n\n$$f^{-1}(x)=\\frac{x-1}{3}.$$\n\nGraphs of inverse functions are reflections of each other in the line $y=x$.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "y=3x+1\\quad\\Longrightarrow\\quad x=\\frac{y-1}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002521",
        "00000007-0000-4000-8000-000000002522",
        "00000007-0000-4000-8000-000000002523",
        "00000007-0000-4000-8000-000000002524",
        "00000007-0000-4000-8000-000000002525"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      inventoryCode: "C6.4-H",
      kind: "theorem",
      title: "C6.4 Inverse Function Theorem",
      bodyMarkdown:
        "What this means:\nIf $I$ is an open interval, $f:I\\to\\mathbb{R}$ is differentiable, and $f'(x)\\ne0$ on $I$, then $f$ is one-to-one and its inverse $g$ is differentiable on $\\operatorname{Range}(f)$. The derivative is\n\n$$g'(x)=\\frac{1}{f'(g(x))}.$$\n\nThe formula comes from differentiating $f(g(x))=x$ and solving for $g'(x)$.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "g'(x)=\\frac{1}{f'(g(x))}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002531",
        "00000007-0000-4000-8000-000000002532",
        "00000007-0000-4000-8000-000000002533"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      inventoryCode: "C6.4-C",
      kind: "computation",
      title: "C6.4 Computing Inverse Derivatives",
      bodyMarkdown:
        "What this means:\nTo compute an inverse derivative at a target output $a$, first find the input $u$ such that $f(u)=a$. Then\n\n$$g'(a)=\\frac{1}{f'(u)}.$$\n\nFor $f(x)=4x+\\cos x$, the inverse value at $2\\pi$ is $g(2\\pi)=\\frac{\\pi}{2}$ because $f(\\frac{\\pi}{2})=2\\pi$. Since $f'(x)=4-\\sin x$, $f'(\\frac{\\pi}{2})=3$, so $g'(2\\pi)=\\frac13$.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "g'(a)=\\frac{1}{f'(g(a))}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002541",
        "00000007-0000-4000-8000-000000002542",
        "00000007-0000-4000-8000-000000002543",
        "00000007-0000-4000-8000-000000002544",
        "00000007-0000-4000-8000-000000002545"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000256",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      inventoryCode: "C6.5-D",
      kind: "definition",
      title: "C6.5 Inverse Trigonometric Functions",
      bodyMarkdown:
        "What this means:\nThe ordinary sine, cosine, and tangent functions must be restricted before they have inverses. The principal inverse trig functions are\n\n$$\\sin^{-1}:[-1,1]\\to[-\\pi/2,\\pi/2],$$\n\n$$\\cos^{-1}:[-1,1]\\to[0,\\pi],$$\n\n$$\\tan^{-1}:\\mathbb{R}\\to(-\\pi/2,\\pi/2).$$\n\nThese ranges determine the correct signs in exact-value questions.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\sin^{-1}:[-1,1]\\to[-\\pi/2,\\pi/2],\\quad \\cos^{-1}:[-1,1]\\to[0,\\pi]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002551",
        "00000007-0000-4000-8000-000000002552",
        "00000007-0000-4000-8000-000000002553",
        "00000007-0000-4000-8000-000000002554",
        "00000007-0000-4000-8000-000000002555"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000257",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      inventoryCode: "C6.5-H",
      kind: "theorem",
      title: "C6.5 Inverse Trig Derivatives and Identities",
      bodyMarkdown:
        "What this means:\nThe inverse trig derivatives are\n\n$$\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}},$$\n\n$$\\frac{d}{dx}\\cos^{-1}x=-\\frac1{\\sqrt{1-x^2}},$$\n\n$$\\frac{d}{dx}\\tan^{-1}x=\\frac1{1+x^2}.$$\n\nThey can be derived using implicit differentiation and the principal ranges. A key identity is $\\sin^{-1}x+\\cos^{-1}x=\\frac{\\pi}{2}$ for $-1\\le x\\le1$.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}},\\quad \\frac{d}{dx}\\cos^{-1}x=-\\frac1{\\sqrt{1-x^2}},\\quad \\frac{d}{dx}\\tan^{-1}x=\\frac1{1+x^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002561",
        "00000007-0000-4000-8000-000000002562",
        "00000007-0000-4000-8000-000000002563",
        "00000007-0000-4000-8000-000000002564",
        "00000007-0000-4000-8000-000000002565"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000258",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      inventoryCode: "C6.5-C",
      kind: "computation",
      title: "C6.5 Exact Values and Differentiation",
      bodyMarkdown:
        "What this means:\nFor mixed inverse trig expressions, introduce an angle in the principal range. If $\\theta=\\cos^{-1}(3/5)$, then $\\cos\\theta=3/5$ and $0\\le\\theta\\le\\pi$. Since the sine is non-negative in this range,\n\n$$\\sin\\theta=\\sqrt{1-(3/5)^2}=4/5.$$\n\nFor derivatives, combine the inverse trig derivative with the chain rule.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\sin(\\cos^{-1}(3/5))=4/5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002571",
        "00000007-0000-4000-8000-000000002572",
        "00000007-0000-4000-8000-000000002573",
        "00000007-0000-4000-8000-000000002574",
        "00000007-0000-4000-8000-000000002575"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000259",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      inventoryCode: "C6.6-A",
      kind: "application",
      title: "C6.6 Maple Inverse-Function Syntax",
      bodyMarkdown:
        "What this means:\nMaple writes inverse trigonometric functions with arc names:\n\n$$\\sin^{-1}x\\leftrightarrow\\texttt{arcsin}(x),\\quad \\cos^{-1}x\\leftrightarrow\\texttt{arccos}(x),\\quad \\tan^{-1}x\\leftrightarrow\\texttt{arctan}(x).$$\n\nIt also recognises $\\texttt{arccsc}$, $\\texttt{arcsec}$, and $\\texttt{arccot}$. The notes' plot example compares $\\texttt{arctan}(x)$ and $\\texttt{arccsc}(x)$ and asks students to explain the gap around zero in $\\texttt{arccsc}(x)$.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\texttt{arcsin},\\ \\texttt{arccos},\\ \\texttt{arctan}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000002581",
        "00000007-0000-4000-8000-000000002582",
        "00000007-0000-4000-8000-000000002583"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000260",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      inventoryCode: "C6.P-Q",
      kind: "computation",
      title: "C6 Practice Strategy",
      bodyMarkdown:
        "What this means:\nC6 questions usually ask for one of four moves: prove one-to-one, find or interpret an inverse, compute an inverse derivative, or handle inverse trig principal ranges. A complete answer tracks the domain and range at every step. The common trap is treating $f^{-1}$ as $1/f$ or ignoring a required domain restriction.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\text{one-to-one}\\to\\text{inverse}\\to\\text{domain/range}\\to\\text{derivative}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000002591",
        "00000007-0000-4000-8000-000000002592",
        "00000007-0000-4000-8000-000000002593"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000247",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      inventoryCode: "C6.1-T",
      title: "Verify that square and square root undo each other",
      promptMarkdown:
        "Goal: Let $f:[0,\\infty)\\to[0,\\infty)$ be $f(x)=x^2$ and $g(x)=\\sqrt{x}$. Verify that $g$ is the inverse of $f$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: undoing functions and graphical intuition for inverses.",
        "Write the formal anchor before calculating: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "For $x\\ge0$, $g(f(x))=\\sqrt{x^2}=x$.",
        "For $y\\ge0$, $f(g(y))=(\\sqrt{y})^2=y$.",
        "Both compositions return the starting input on the relevant domain.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting the domain restriction for inverse trig functions."
      ],
      conclusionMarkdown: "The functions are inverses on the stated domains.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000248",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      inventoryCode: "C6.2-D",
      title: "Prove a linear function is one-to-one",
      promptMarkdown:
        "Goal: Show that $f(x)=2x-3$ is one-to-one. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: one-to-one/injective function and horizontal-line test.",
        "Write the formal anchor before calculating: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Assume $f(x_1)=f(x_2)$.",
        "Then $2x_1-3=2x_2-3$.",
        "Add $3$ and divide by $2$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting the domain restriction for inverse trig functions."
      ],
      conclusionMarkdown: "Since $x_1=x_2$, the function is one-to-one.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000249",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      inventoryCode: "C6.2-H",
      title: "Use a derivative to prove injectivity",
      promptMarkdown:
        "Goal: Show that $f(x)=2x^5+x^3+x-10$ is one-to-one. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: horizontal line test; monotone increasing or decreasing functions are one-to-one.",
        "Write the formal anchor before calculating: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute $f'(x)=10x^4+3x^2+1$.",
        "Since $f'(x)\\ge1$ for all $x$, the function is increasing on $\\mathbb{R}$.",
        "An increasing function is one-to-one.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting the domain restriction for inverse trig functions."
      ],
      conclusionMarkdown: "Therefore $f$ has an inverse function on its range.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000250",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      inventoryCode: "C6.2-C",
      title: "Diagnose a failed inverse",
      promptMarkdown:
        "Goal: Explain why $f:\\mathbb{R}\\to[0,\\infty)$, $f(x)=x^2$, has no inverse function. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: test one-to-one behaviour and restrict domains.",
        "Write the formal anchor before calculating: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Find two different inputs with the same output.",
        "$f(-2)=f(2)=4$.",
        "An inverse would need to send $4$ to both $-2$ and $2$, which is impossible for a function.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting the domain restriction for inverse trig functions."
      ],
      conclusionMarkdown: "The unrestricted square function is not one-to-one.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      inventoryCode: "C6.3-D",
      title: "Use the inverse identities",
      promptMarkdown:
        "Goal: State the two composition identities for an inverse function. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: inverse function, inverse domain/range relationship, composition identity.",
        "Write the formal anchor before calculating: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Start with an input of $f$, apply $f$, then apply $f^{-1}$.",
        "Start with an input in the range of $f$, apply $f^{-1}$, then apply $f$.",
        "Both routes return the starting value.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting the domain restriction for inverse trig functions."
      ],
      conclusionMarkdown:
        "$f^{-1}(f(x))=x$ and $f(f^{-1}(y))=y$ on the appropriate domains.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      inventoryCode: "C6.3-H",
      title: "Build the inverse from unique preimages",
      promptMarkdown:
        "Goal: Explain why one-to-one behaviour makes the inverse well-defined. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: a one-to-one function has a unique inverse with swapped domain/range and composition identities.",
        "Write the formal anchor before calculating: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Every $y$ in the range has at least one preimage because it is in the range.",
        "One-to-one behaviour says that preimage is unique.",
        "So assigning $f^{-1}(y)$ to that preimage gives a genuine function.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting the domain restriction for inverse trig functions."
      ],
      conclusionMarkdown: "The inverse exists uniquely on $\\operatorname{Range}(f)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      inventoryCode: "C6.3-C",
      title: "Find a linear inverse",
      promptMarkdown:
        "Goal: Find $f^{-1}(x)$ for $f(x)=3x+1$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: find inverse formulae and graph inverse functions.",
        "Write the formal anchor before calculating: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Write $y=3x+1$.",
        "Solve for $x$: $x=\\frac{y-1}{3}$.",
        "Swap the input letter to write the inverse function.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting the domain restriction for inverse trig functions."
      ],
      conclusionMarkdown: "$f^{-1}(x)=\\frac{x-1}{3}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      inventoryCode: "C6.4-H",
      title: "Derive the inverse derivative formula",
      promptMarkdown:
        "Goal: Derive $g'(x)=\\frac1{f'(g(x))}$ from $f(g(x))=x$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: derivative of an inverse function and hypotheses for local inverse behaviour.",
        "Write the formal anchor before calculating: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Differentiate both sides of $f(g(x))=x$.",
        "The chain rule gives $f'(g(x))g'(x)=1$.",
        "Divide by $f'(g(x))$, which is non-zero under the theorem hypotheses.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting the domain restriction for inverse trig functions."
      ],
      conclusionMarkdown: "$g'(x)=\\frac1{f'(g(x))}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      inventoryCode: "C6.4-C",
      title: "Use the theorem without solving the whole inverse",
      promptMarkdown:
        "Goal: Let $f(x)=4x+\\cos x$ and let $g=f^{-1}$. Find $g'(2\\pi)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: compute inverse derivatives without explicitly finding the inverse.",
        "Write the formal anchor before calculating: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Find the preimage: $f(\\frac{\\pi}{2})=2\\pi$.",
        "Differentiate: $f'(x)=4-\\sin x$.",
        "Use $g'(2\\pi)=1/f'(\\frac{\\pi}{2})$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting the domain restriction for inverse trig functions."
      ],
      conclusionMarkdown: "$g'(2\\pi)=\\frac13$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000256",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      inventoryCode: "C6.5-D",
      title: "Use the principal range",
      promptMarkdown:
        "Goal: Evaluate $\\sin^{-1}(\\sin(5\\pi/4))$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: arcsin, arccos, arctan and their restricted domains/ranges.",
        "Write the formal anchor before calculating: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$5\\pi/4$ is not in the principal range $[-\\pi/2,\\pi/2]$.",
        "$\\sin(5\\pi/4)=-\\sqrt{2}/2$.",
        "The principal angle with sine $-\\sqrt{2}/2$ is $-\\pi/4$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting the domain restriction for inverse trig functions."
      ],
      conclusionMarkdown: "$\\sin^{-1}(\\sin(5\\pi/4))=-\\pi/4$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000257",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      inventoryCode: "C6.5-H",
      title: "Derive the derivative of arcsine",
      promptMarkdown:
        "Goal: Derive $\\frac{d}{dx}\\sin^{-1}x$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions.",
        "Write the formal anchor before calculating: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Let $y=\\sin^{-1}x$, so $\\sin y=x$.",
        "Differentiate implicitly: $\\cos y\\,dy/dx=1$.",
        "Use $\\cos y=\\sqrt{1-x^2}$ on the principal range.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting the domain restriction for inverse trig functions."
      ],
      conclusionMarkdown: "$\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000258",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      inventoryCode: "C6.5-C",
      title: "Evaluate a mixed inverse trig expression",
      promptMarkdown:
        "Goal: Evaluate $\\sin(\\cos^{-1}(3/5))$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: evaluate inverse trig expressions and differentiate inverse trig functions.",
        "Write the formal anchor before calculating: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Let $\\theta=\\cos^{-1}(3/5)$.",
        "Then $\\cos\\theta=3/5$ and $\\theta\\in[0,\\pi]$.",
        "Use $\\sin^2\\theta=1-\\cos^2\\theta$ and choose the non-negative sine.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting the domain restriction for inverse trig functions."
      ],
      conclusionMarkdown: "$\\sin(\\cos^{-1}(3/5))=4/5$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000259",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      inventoryCode: "C6.6-A",
      title: "Translate inverse trig into Maple syntax",
      promptMarkdown:
        "Goal: Write a Maple-style expression for $\\tan^{-1}x$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Maple inverse-function and inverse-trig syntax.",
        "Write the formal anchor before calculating: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use the arc prefix for inverse trig functions.",
        "Use ordinary function-call parentheses.",
        "Keep the variable inside the parentheses.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting the domain restriction for inverse trig functions."
      ],
      conclusionMarkdown: "Maple-style syntax is $\\texttt{arctan}(x)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000260",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      inventoryCode: "C6.P-Q",
      title: "Choose the correct C6 workflow",
      promptMarkdown:
        "Goal: Build a checklist for inverse-function exam questions. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: injectivity, inverse functions, inverse derivatives, inverse trig, Maple.",
        "Write the formal anchor before calculating: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Check one-to-one behaviour before claiming an inverse.",
        "Swap domain and range when writing the inverse.",
        "Use the inverse function theorem only after identifying the relevant preimage.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting the domain restriction for inverse trig functions."
      ],
      conclusionMarkdown:
        "The safe workflow is one-to-one, inverse relation, domain/range, then derivative or exact-value work.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000247",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      inventoryCode: "C6.1-T",
      title: "Practice set: C6.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463",
        "00000007-0000-4000-8000-000000002464",
        "00000007-0000-4000-8000-000000002465"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000248",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      inventoryCode: "C6.2-D",
      title: "Practice set: C6.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002471",
        "00000007-0000-4000-8000-000000002472",
        "00000007-0000-4000-8000-000000002473",
        "00000007-0000-4000-8000-000000002474",
        "00000007-0000-4000-8000-000000002475"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000249",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      inventoryCode: "C6.2-H",
      title: "Practice set: C6.2-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002481",
        "00000007-0000-4000-8000-000000002482",
        "00000007-0000-4000-8000-000000002483",
        "00000007-0000-4000-8000-000000002484",
        "00000007-0000-4000-8000-000000002485"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000250",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      inventoryCode: "C6.2-C",
      title: "Practice set: C6.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002491",
        "00000007-0000-4000-8000-000000002492",
        "00000007-0000-4000-8000-000000002493",
        "00000007-0000-4000-8000-000000002494",
        "00000007-0000-4000-8000-000000002495"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      inventoryCode: "C6.3-D",
      title: "Practice set: C6.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002501",
        "00000007-0000-4000-8000-000000002502",
        "00000007-0000-4000-8000-000000002503",
        "00000007-0000-4000-8000-000000002504",
        "00000007-0000-4000-8000-000000002505"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      inventoryCode: "C6.3-H",
      title: "Practice set: C6.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002511",
        "00000007-0000-4000-8000-000000002512",
        "00000007-0000-4000-8000-000000002513",
        "00000007-0000-4000-8000-000000002514",
        "00000007-0000-4000-8000-000000002515"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      inventoryCode: "C6.3-C",
      title: "Practice set: C6.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002521",
        "00000007-0000-4000-8000-000000002522",
        "00000007-0000-4000-8000-000000002523",
        "00000007-0000-4000-8000-000000002524",
        "00000007-0000-4000-8000-000000002525"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      inventoryCode: "C6.4-H",
      title: "Practice set: C6.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002531",
        "00000007-0000-4000-8000-000000002532",
        "00000007-0000-4000-8000-000000002533"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      inventoryCode: "C6.4-C",
      title: "Practice set: C6.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002541",
        "00000007-0000-4000-8000-000000002542",
        "00000007-0000-4000-8000-000000002543",
        "00000007-0000-4000-8000-000000002544",
        "00000007-0000-4000-8000-000000002545"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000256",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      inventoryCode: "C6.5-D",
      title: "Practice set: C6.5-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002551",
        "00000007-0000-4000-8000-000000002552",
        "00000007-0000-4000-8000-000000002553",
        "00000007-0000-4000-8000-000000002554",
        "00000007-0000-4000-8000-000000002555"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000257",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      inventoryCode: "C6.5-H",
      title: "Practice set: C6.5-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002561",
        "00000007-0000-4000-8000-000000002562",
        "00000007-0000-4000-8000-000000002563",
        "00000007-0000-4000-8000-000000002564",
        "00000007-0000-4000-8000-000000002565"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000258",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      inventoryCode: "C6.5-C",
      title: "Practice set: C6.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002571",
        "00000007-0000-4000-8000-000000002572",
        "00000007-0000-4000-8000-000000002573",
        "00000007-0000-4000-8000-000000002574",
        "00000007-0000-4000-8000-000000002575"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000259",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      inventoryCode: "C6.6-A",
      title: "Practice set: C6.6-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002581",
        "00000007-0000-4000-8000-000000002582",
        "00000007-0000-4000-8000-000000002583"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000260",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      inventoryCode: "C6.P-Q",
      title: "Practice set: C6.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000002591",
        "00000007-0000-4000-8000-000000002592",
        "00000007-0000-4000-8000-000000002593"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000002461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C6.1-T: Type one composition identity showing that $g$ undoes $f$.",
      promptLatex: "g=f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["g(f(x))=x"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.1 Preliminary examples: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown:
        "On the domain of $f$, applying $f$ then $g$ returns the original input.",
      solutionLatex: "g(f(x))=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      tags: [
        "C6",
        "C6.1",
        "definition",
        "C6.1-T",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.1-T: A positive number squares to $49$. Enter the original number.",
      promptLatex: "x^2=49,\\quad x>0",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "Use the C6 method from C6.1 Preliminary examples: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown:
        "On the positive domain, the inverse of squaring is the positive square root.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      tags: [
        "C6",
        "C6.1",
        "definition",
        "C6.1-T",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "C6.1-T: Choose the correct domain warning for inverse functions.",
      promptLatex: "f(x)=x^2",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002463-a",
          label: "A",
          bodyMarkdown:
            "The inverse of $x^2$ depends on whether the domain is positive, negative, or all real numbers."
        },
        {
          id: "00000007-0000-4000-8000-000000002463-b",
          label: "B",
          bodyMarkdown: "$x^2$ has the same inverse on every possible domain."
        },
        {
          id: "00000007-0000-4000-8000-000000002463-c",
          label: "C",
          bodyMarkdown: "$x^2$ has no inverse on any restricted domain."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002463-a"]
      },
      hints: [
        "Use the C6 method from C6.1 Preliminary examples: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown:
        "Restricting the domain can turn a non-injective function into an invertible one.",
      solutionLatex: "\\text{domain matters}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      tags: [
        "C6",
        "C6.1",
        "definition",
        "C6.1-T",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C6.1-T: Fill the verification that $f$ and $g$ are inverses on $[0,\\infty)$.",
      promptLatex: "f(x)=x^2,\\quad g(x)=\\sqrt{x}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024791",
            promptMarkdown: "Expression for $g(f(x))$.",
            acceptedLatex: ["\\sqrt{x^2}"],
            hintMarkdown: "Substitute $f(x)=x^2$ into $g$."
          },
          {
            id: "00000012-0000-4000-8000-000000024792",
            promptMarkdown: "Simplified $g(f(x))$.",
            acceptedLatex: ["x"],
            hintMarkdown: "Use $x\\ge0$."
          },
          {
            id: "00000012-0000-4000-8000-000000024793",
            promptMarkdown: "Simplified $f(g(x))$.",
            acceptedLatex: ["x"],
            hintMarkdown: "Compute $(\\sqrt{x})^2$."
          }
        ]
      },
      hints: [
        "Use the C6 method from C6.1 Preliminary examples: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "Both identities hold on the stated domains.",
      solutionLatex: "g(f(x))=x,\\quad f(g(x))=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      tags: [
        "C6",
        "C6.1",
        "definition",
        "C6.1-T",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C6.1-T: If $y=f(x)$ and $g=f^{-1}$, type $x$ as a function of $y$.",
      promptLatex: "y=f(x)",
      validation: {
        kind: "latex",
        acceptedLatex: ["x=g(y)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.1 Preliminary examples: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The inverse reverses the input-output relationship.",
      solutionLatex: "x=g(y)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      tags: [
        "C6",
        "C6.1",
        "definition",
        "C6.1-T",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.2-D: Type the algebraic definition of one-to-one.",
      promptLatex: "\\text{one-to-one}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(x_1)=f(x_2)\\Rightarrow x_1=x_2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.2 One-to-one functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "Equal outputs must force equal inputs.",
      solutionLatex: "f(x_1)=f(x_2)\\Rightarrow x_1=x_2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "definition",
        "C6.2-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.2-D: Enter $1$ if $f(x)=x^2$ is one-to-one on $\\mathbb{R}$, and $0$ if it is not.",
      promptLatex: "f:\\mathbb{R}\\to\\mathbb{R},\\quad f(x)=x^2",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the C6 method from C6.2 One-to-one functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "$f(-2)=f(2)$, so the function is not one-to-one.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "definition",
        "C6.2-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.2-D: Choose the correct one-to-one graph test.",
      promptLatex: "\\text{horizontal line test}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002473-a",
          label: "A",
          bodyMarkdown: "Every horizontal line must meet the graph at most once."
        },
        {
          id: "00000007-0000-4000-8000-000000002473-b",
          label: "B",
          bodyMarkdown: "Every vertical line must meet the graph at most once."
        },
        {
          id: "00000007-0000-4000-8000-000000002473-c",
          label: "C",
          bodyMarkdown: "Every tangent line must have positive slope."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002473-a"]
      },
      hints: [
        "Use the C6 method from C6.2 One-to-one functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown:
        "Two intersections on one horizontal line would mean one output has two inputs.",
      solutionLatex: "\\text{horizontal lines cut at most once}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "definition",
        "C6.2-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002474",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.2-D: Fill the proof that $f(x)=2x-3$ is one-to-one.",
      promptLatex: "f(x)=2x-3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024891",
            promptMarkdown: "Equation after substitution.",
            acceptedLatex: ["2x_1-3=2x_2-3"],
            hintMarkdown: "Start from $f(x_1)=f(x_2)$."
          },
          {
            id: "00000012-0000-4000-8000-000000024892",
            promptMarkdown: "Equation after adding $3$.",
            acceptedLatex: ["2x_1=2x_2"],
            hintMarkdown: "Add $3$ to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000024893",
            promptMarkdown: "Final equality.",
            acceptedLatex: ["x_1=x_2"],
            hintMarkdown: "Divide by $2$."
          }
        ]
      },
      hints: [
        "Use the C6 method from C6.2 One-to-one functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The definition of one-to-one is satisfied.",
      solutionLatex: "x_1=x_2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "definition",
        "C6.2-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002475",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C6.2-D: Type the monotonicity implication used to prove injectivity.",
      promptLatex: "f\\text{ increasing}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f\\text{ increasing}\\Rightarrow f\\text{ one-to-one}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.2 One-to-one functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "A decreasing function is also one-to-one.",
      solutionLatex: "f\\text{ increasing}\\Rightarrow f\\text{ one-to-one}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "definition",
        "C6.2-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.2-H: Type the algebraic definition of one-to-one.",
      promptLatex: "\\text{one-to-one}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(x_1)=f(x_2)\\Rightarrow x_1=x_2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.2 One-to-one functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "Equal outputs must force equal inputs.",
      solutionLatex: "f(x_1)=f(x_2)\\Rightarrow x_1=x_2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      tags: ["C6", "C6.2", "theorem", "C6.2-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.2-H: Enter $1$ if $f(x)=x^2$ is one-to-one on $\\mathbb{R}$, and $0$ if it is not.",
      promptLatex: "f:\\mathbb{R}\\to\\mathbb{R},\\quad f(x)=x^2",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the C6 method from C6.2 One-to-one functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "$f(-2)=f(2)$, so the function is not one-to-one.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      tags: ["C6", "C6.2", "theorem", "C6.2-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.2-H: Choose the correct one-to-one graph test.",
      promptLatex: "\\text{horizontal line test}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002483-a",
          label: "A",
          bodyMarkdown: "Every horizontal line must meet the graph at most once."
        },
        {
          id: "00000007-0000-4000-8000-000000002483-b",
          label: "B",
          bodyMarkdown: "Every vertical line must meet the graph at most once."
        },
        {
          id: "00000007-0000-4000-8000-000000002483-c",
          label: "C",
          bodyMarkdown: "Every tangent line must have positive slope."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002483-a"]
      },
      hints: [
        "Use the C6 method from C6.2 One-to-one functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown:
        "Two intersections on one horizontal line would mean one output has two inputs.",
      solutionLatex: "\\text{horizontal lines cut at most once}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      tags: ["C6", "C6.2", "theorem", "C6.2-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.2-H: Fill the proof that $f(x)=2x-3$ is one-to-one.",
      promptLatex: "f(x)=2x-3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024991",
            promptMarkdown: "Equation after substitution.",
            acceptedLatex: ["2x_1-3=2x_2-3"],
            hintMarkdown: "Start from $f(x_1)=f(x_2)$."
          },
          {
            id: "00000012-0000-4000-8000-000000024992",
            promptMarkdown: "Equation after adding $3$.",
            acceptedLatex: ["2x_1=2x_2"],
            hintMarkdown: "Add $3$ to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000024993",
            promptMarkdown: "Final equality.",
            acceptedLatex: ["x_1=x_2"],
            hintMarkdown: "Divide by $2$."
          }
        ]
      },
      hints: [
        "Use the C6 method from C6.2 One-to-one functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The definition of one-to-one is satisfied.",
      solutionLatex: "x_1=x_2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      tags: ["C6", "C6.2", "theorem", "C6.2-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C6.2-H: Type the monotonicity implication used to prove injectivity.",
      promptLatex: "f\\text{ increasing}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f\\text{ increasing}\\Rightarrow f\\text{ one-to-one}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.2 One-to-one functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "A decreasing function is also one-to-one.",
      solutionLatex: "f\\text{ increasing}\\Rightarrow f\\text{ one-to-one}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      tags: ["C6", "C6.2", "theorem", "C6.2-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.2-C: Type the algebraic definition of one-to-one.",
      promptLatex: "\\text{one-to-one}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(x_1)=f(x_2)\\Rightarrow x_1=x_2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.2 One-to-one functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "Equal outputs must force equal inputs.",
      solutionLatex: "f(x_1)=f(x_2)\\Rightarrow x_1=x_2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "computation",
        "C6.2-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.2-C: Enter $1$ if $f(x)=x^2$ is one-to-one on $\\mathbb{R}$, and $0$ if it is not.",
      promptLatex: "f:\\mathbb{R}\\to\\mathbb{R},\\quad f(x)=x^2",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the C6 method from C6.2 One-to-one functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "$f(-2)=f(2)$, so the function is not one-to-one.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "computation",
        "C6.2-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.2-C: Choose the correct one-to-one graph test.",
      promptLatex: "\\text{horizontal line test}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002493-a",
          label: "A",
          bodyMarkdown: "Every horizontal line must meet the graph at most once."
        },
        {
          id: "00000007-0000-4000-8000-000000002493-b",
          label: "B",
          bodyMarkdown: "Every vertical line must meet the graph at most once."
        },
        {
          id: "00000007-0000-4000-8000-000000002493-c",
          label: "C",
          bodyMarkdown: "Every tangent line must have positive slope."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002493-a"]
      },
      hints: [
        "Use the C6 method from C6.2 One-to-one functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown:
        "Two intersections on one horizontal line would mean one output has two inputs.",
      solutionLatex: "\\text{horizontal lines cut at most once}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "computation",
        "C6.2-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002494",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.2-C: Fill the proof that $f(x)=2x-3$ is one-to-one.",
      promptLatex: "f(x)=2x-3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000025091",
            promptMarkdown: "Equation after substitution.",
            acceptedLatex: ["2x_1-3=2x_2-3"],
            hintMarkdown: "Start from $f(x_1)=f(x_2)$."
          },
          {
            id: "00000012-0000-4000-8000-000000025092",
            promptMarkdown: "Equation after adding $3$.",
            acceptedLatex: ["2x_1=2x_2"],
            hintMarkdown: "Add $3$ to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000025093",
            promptMarkdown: "Final equality.",
            acceptedLatex: ["x_1=x_2"],
            hintMarkdown: "Divide by $2$."
          }
        ]
      },
      hints: [
        "Use the C6 method from C6.2 One-to-one functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The definition of one-to-one is satisfied.",
      solutionLatex: "x_1=x_2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "computation",
        "C6.2-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002495",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C6.2-C: Type the monotonicity implication used to prove injectivity.",
      promptLatex: "f\\text{ increasing}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f\\text{ increasing}\\Rightarrow f\\text{ one-to-one}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.2 One-to-one functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "A decreasing function is also one-to-one.",
      solutionLatex: "f\\text{ increasing}\\Rightarrow f\\text{ one-to-one}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "computation",
        "C6.2-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.3-D: Type the identity for applying $f$ then $f^{-1}$.",
      promptLatex: "f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f^{-1}(f(x))=x"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.3 Inverse functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The identity holds for $x$ in the domain of $f$.",
      solutionLatex: "f^{-1}(f(x))=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "definition",
        "C6.3-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C6.3-D: For $f(x)=3x+1$, enter $f^{-1}(10)$.",
      promptLatex: "f(x)=3x+1",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Use the C6 method from C6.3 Inverse functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "$f^{-1}(x)=(x-1)/3$, so $f^{-1}(10)=3$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "definition",
        "C6.3-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.3-D: Choose the correct inverse-notation warning.",
      promptLatex: "f^{-1}(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002503-a",
          label: "A",
          bodyMarkdown:
            "$f^{-1}$ means the inverse function, not the reciprocal $1/f(x)$."
        },
        {
          id: "00000007-0000-4000-8000-000000002503-b",
          label: "B",
          bodyMarkdown: "$f^{-1}(x)$ always means $1/f(x)$."
        },
        {
          id: "00000007-0000-4000-8000-000000002503-c",
          label: "C",
          bodyMarkdown: "$f^{-1}$ is defined even when $f$ is not one-to-one."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002503-a"]
      },
      hints: [
        "Use the C6 method from C6.3 Inverse functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "Use $[f(x)]^{-1}$ for a reciprocal.",
      solutionLatex: "f^{-1}\\ne 1/f",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "definition",
        "C6.3-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002504",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.3-D: Fill the inverse formula calculation for $f(x)=3x+1$.",
      promptLatex: "f(x)=3x+1",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000025191",
            promptMarkdown: "Initial equation.",
            acceptedLatex: ["y=3x+1"],
            hintMarkdown: "Start with $y=f(x)$."
          },
          {
            id: "00000012-0000-4000-8000-000000025192",
            promptMarkdown: "Solved equation.",
            acceptedLatex: ["x=\\frac{y-1}{3}", "(y-1)/3"],
            hintMarkdown: "Solve for $x$."
          },
          {
            id: "00000012-0000-4000-8000-000000025193",
            promptMarkdown: "Inverse formula.",
            acceptedLatex: ["f^{-1}(x)=\\frac{x-1}{3}"],
            hintMarkdown: "Rename the input variable."
          }
        ]
      },
      hints: [
        "Use the C6 method from C6.3 Inverse functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The inverse graph is the reflection in $y=x$.",
      solutionLatex: "f^{-1}(x)=\\frac{x-1}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "definition",
        "C6.3-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002505",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C6.3-D: Type the graph relationship between a function and its inverse.",
      promptLatex: "f\\text{ and }f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{reflection in }y=x"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.3 Inverse functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "Points $(x,y)$ on $f$ correspond to $(y,x)$ on $f^{-1}$.",
      solutionLatex: "\\text{reflection in }y=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "definition",
        "C6.3-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.3-H: Type the identity for applying $f$ then $f^{-1}$.",
      promptLatex: "f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f^{-1}(f(x))=x"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.3 Inverse functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The identity holds for $x$ in the domain of $f$.",
      solutionLatex: "f^{-1}(f(x))=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      tags: ["C6", "C6.3", "theorem", "C6.3-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C6.3-H: For $f(x)=3x+1$, enter $f^{-1}(10)$.",
      promptLatex: "f(x)=3x+1",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Use the C6 method from C6.3 Inverse functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "$f^{-1}(x)=(x-1)/3$, so $f^{-1}(10)=3$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      tags: ["C6", "C6.3", "theorem", "C6.3-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.3-H: Choose the correct inverse-notation warning.",
      promptLatex: "f^{-1}(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002513-a",
          label: "A",
          bodyMarkdown:
            "$f^{-1}$ means the inverse function, not the reciprocal $1/f(x)$."
        },
        {
          id: "00000007-0000-4000-8000-000000002513-b",
          label: "B",
          bodyMarkdown: "$f^{-1}(x)$ always means $1/f(x)$."
        },
        {
          id: "00000007-0000-4000-8000-000000002513-c",
          label: "C",
          bodyMarkdown: "$f^{-1}$ is defined even when $f$ is not one-to-one."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002513-a"]
      },
      hints: [
        "Use the C6 method from C6.3 Inverse functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "Use $[f(x)]^{-1}$ for a reciprocal.",
      solutionLatex: "f^{-1}\\ne 1/f",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      tags: ["C6", "C6.3", "theorem", "C6.3-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.3-H: Fill the inverse formula calculation for $f(x)=3x+1$.",
      promptLatex: "f(x)=3x+1",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000025291",
            promptMarkdown: "Initial equation.",
            acceptedLatex: ["y=3x+1"],
            hintMarkdown: "Start with $y=f(x)$."
          },
          {
            id: "00000012-0000-4000-8000-000000025292",
            promptMarkdown: "Solved equation.",
            acceptedLatex: ["x=\\frac{y-1}{3}", "(y-1)/3"],
            hintMarkdown: "Solve for $x$."
          },
          {
            id: "00000012-0000-4000-8000-000000025293",
            promptMarkdown: "Inverse formula.",
            acceptedLatex: ["f^{-1}(x)=\\frac{x-1}{3}"],
            hintMarkdown: "Rename the input variable."
          }
        ]
      },
      hints: [
        "Use the C6 method from C6.3 Inverse functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The inverse graph is the reflection in $y=x$.",
      solutionLatex: "f^{-1}(x)=\\frac{x-1}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      tags: ["C6", "C6.3", "theorem", "C6.3-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C6.3-H: Type the graph relationship between a function and its inverse.",
      promptLatex: "f\\text{ and }f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{reflection in }y=x"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.3 Inverse functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "Points $(x,y)$ on $f$ correspond to $(y,x)$ on $f^{-1}$.",
      solutionLatex: "\\text{reflection in }y=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      tags: ["C6", "C6.3", "theorem", "C6.3-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.3-C: Type the identity for applying $f$ then $f^{-1}$.",
      promptLatex: "f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f^{-1}(f(x))=x"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.3 Inverse functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The identity holds for $x$ in the domain of $f$.",
      solutionLatex: "f^{-1}(f(x))=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "computation",
        "C6.3-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C6.3-C: For $f(x)=3x+1$, enter $f^{-1}(10)$.",
      promptLatex: "f(x)=3x+1",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Use the C6 method from C6.3 Inverse functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "$f^{-1}(x)=(x-1)/3$, so $f^{-1}(10)=3$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "computation",
        "C6.3-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.3-C: Choose the correct inverse-notation warning.",
      promptLatex: "f^{-1}(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002523-a",
          label: "A",
          bodyMarkdown:
            "$f^{-1}$ means the inverse function, not the reciprocal $1/f(x)$."
        },
        {
          id: "00000007-0000-4000-8000-000000002523-b",
          label: "B",
          bodyMarkdown: "$f^{-1}(x)$ always means $1/f(x)$."
        },
        {
          id: "00000007-0000-4000-8000-000000002523-c",
          label: "C",
          bodyMarkdown: "$f^{-1}$ is defined even when $f$ is not one-to-one."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002523-a"]
      },
      hints: [
        "Use the C6 method from C6.3 Inverse functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "Use $[f(x)]^{-1}$ for a reciprocal.",
      solutionLatex: "f^{-1}\\ne 1/f",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "computation",
        "C6.3-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.3-C: Fill the inverse formula calculation for $f(x)=3x+1$.",
      promptLatex: "f(x)=3x+1",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000025391",
            promptMarkdown: "Initial equation.",
            acceptedLatex: ["y=3x+1"],
            hintMarkdown: "Start with $y=f(x)$."
          },
          {
            id: "00000012-0000-4000-8000-000000025392",
            promptMarkdown: "Solved equation.",
            acceptedLatex: ["x=\\frac{y-1}{3}", "(y-1)/3"],
            hintMarkdown: "Solve for $x$."
          },
          {
            id: "00000012-0000-4000-8000-000000025393",
            promptMarkdown: "Inverse formula.",
            acceptedLatex: ["f^{-1}(x)=\\frac{x-1}{3}"],
            hintMarkdown: "Rename the input variable."
          }
        ]
      },
      hints: [
        "Use the C6 method from C6.3 Inverse functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The inverse graph is the reflection in $y=x$.",
      solutionLatex: "f^{-1}(x)=\\frac{x-1}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "computation",
        "C6.3-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C6.3-C: Type the graph relationship between a function and its inverse.",
      promptLatex: "f\\text{ and }f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{reflection in }y=x"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.3 Inverse functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "Points $(x,y)$ on $f$ correspond to $(y,x)$ on $f^{-1}$.",
      solutionLatex: "\\text{reflection in }y=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "computation",
        "C6.3-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C6.4-H: Type the inverse function theorem derivative formula.",
      promptLatex: "g=f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["g'(x)=\\frac{1}{f'(g(x))}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.4 Inverse function theorem: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The denominator is the derivative of $f$ at the preimage.",
      solutionLatex: "g'(x)=\\frac{1}{f'(g(x))}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ],
      tags: ["C6", "C6.4", "theorem", "C6.4-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C6.4-H: For $f(x)=4x+\\cos x$ and $g=f^{-1}$, enter $g'(2\\pi)$ as a decimal.",
      promptLatex: "f(x)=4x+\\cos x,\\quad g=f^{-1}",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Use the C6 method from C6.4 Inverse function theorem: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "$g(2\\pi)=\\pi/2$ and $f'(\\pi/2)=3$, so $g'(2\\pi)=1/3$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ],
      tags: ["C6", "C6.4", "theorem", "C6.4-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C6.4-H: Choose the correct inverse-function-theorem warning.",
      promptLatex: "f'(u)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002533-a",
          label: "A",
          bodyMarkdown:
            "A zero derivative for $f$ can become a vertical tangent for the inverse."
        },
        {
          id: "00000007-0000-4000-8000-000000002533-b",
          label: "B",
          bodyMarkdown:
            "A zero derivative for $f$ makes the inverse derivative equal to zero."
        },
        {
          id: "00000007-0000-4000-8000-000000002533-c",
          label: "C",
          bodyMarkdown:
            "The inverse function theorem does not need $f'$ to be non-zero."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002533-a"]
      },
      hints: [
        "Use the C6 method from C6.4 Inverse function theorem: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The formula $g'(x)=1/f'(g(x))$ cannot divide by zero.",
      solutionLatex: "\\text{vertical tangent risk}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ],
      tags: ["C6", "C6.4", "theorem", "C6.4-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.4-C: Type the inverse function theorem derivative formula.",
      promptLatex: "g=f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["g'(x)=\\frac{1}{f'(g(x))}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.4 Inverse function theorem: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The denominator is the derivative of $f$ at the preimage.",
      solutionLatex: "g'(x)=\\frac{1}{f'(g(x))}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      tags: [
        "C6",
        "C6.4",
        "computation",
        "C6.4-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.4-C: For $f(x)=4x+\\cos x$ and $g=f^{-1}$, enter $g'(2\\pi)$ as a decimal.",
      promptLatex: "f(x)=4x+\\cos x,\\quad g=f^{-1}",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Use the C6 method from C6.4 Inverse function theorem: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "$g(2\\pi)=\\pi/2$ and $f'(\\pi/2)=3$, so $g'(2\\pi)=1/3$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      tags: [
        "C6",
        "C6.4",
        "computation",
        "C6.4-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.4-C: Choose the correct inverse-function-theorem warning.",
      promptLatex: "f'(u)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002543-a",
          label: "A",
          bodyMarkdown:
            "A zero derivative for $f$ can become a vertical tangent for the inverse."
        },
        {
          id: "00000007-0000-4000-8000-000000002543-b",
          label: "B",
          bodyMarkdown:
            "A zero derivative for $f$ makes the inverse derivative equal to zero."
        },
        {
          id: "00000007-0000-4000-8000-000000002543-c",
          label: "C",
          bodyMarkdown:
            "The inverse function theorem does not need $f'$ to be non-zero."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002543-a"]
      },
      hints: [
        "Use the C6 method from C6.4 Inverse function theorem: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The formula $g'(x)=1/f'(g(x))$ cannot divide by zero.",
      solutionLatex: "\\text{vertical tangent risk}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      tags: [
        "C6",
        "C6.4",
        "computation",
        "C6.4-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.4-C: Fill the derivation of the inverse derivative formula.",
      promptLatex: "f(g(x))=x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000025591",
            promptMarkdown: "Differentiated identity.",
            acceptedLatex: ["f'(g(x))g'(x)=1"],
            hintMarkdown: "Use the chain rule on $f(g(x))$."
          },
          {
            id: "00000012-0000-4000-8000-000000025592",
            promptMarkdown: "Solved formula.",
            acceptedLatex: ["g'(x)=\\frac{1}{f'(g(x))}"],
            hintMarkdown: "Divide by $f'(g(x))$."
          }
        ]
      },
      hints: [
        "Use the C6 method from C6.4 Inverse function theorem: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The theorem hypotheses guarantee the denominator is non-zero.",
      solutionLatex: "g'(x)=\\frac{1}{f'(g(x))}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      tags: [
        "C6",
        "C6.4",
        "computation",
        "C6.4-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.4-C: Enter $1$ if $g(x)=\\sqrt[3]{x}$ is differentiable at $0$, and $0$ if it is not.",
      promptLatex: "f(x)=x^3,\\quad g(x)=\\sqrt[3]{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the C6 method from C6.4 Inverse function theorem: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown:
        "The original function has $f'(0)=0$, and the inverse has a vertical tangent at $0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      tags: [
        "C6",
        "C6.4",
        "computation",
        "C6.4-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.5-D: Type the domain of $\\sin^{-1}x$.",
      promptLatex: "\\sin^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["[-1,1]"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.5 Inverse trigonometric functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The restricted sine range is $[-1,1]$.",
      solutionLatex: "[-1,1]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "definition",
        "C6.5-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.5-D: Enter $\\sin^{-1}(\\sin(5\\pi/4))$ as a decimal approximation.",
      promptLatex: "\\sin^{-1}(\\sin(5\\pi/4))",
      validation: {
        kind: "numeric",
        expected: -0.785398,
        tolerance: 0.001
      },
      hints: [
        "Use the C6 method from C6.5 Inverse trigonometric functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The principal angle is $-\\pi/4$.",
      solutionLatex: "-\\frac{\\pi}{4}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "definition",
        "C6.5-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.5-D: Choose the correct inverse-sine statement.",
      promptLatex: "\\sin^{-1}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002553-a",
          label: "A",
          bodyMarkdown:
            "$\\sin^{-1}$ is the inverse of sine restricted to $[-\\pi/2,\\pi/2]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002553-b",
          label: "B",
          bodyMarkdown: "$\\sin^{-1}x$ means $1/\\sin x$ in inverse-function notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002553-c",
          label: "C",
          bodyMarkdown: "$\\sin^{-1}(\\sin x)=x$ for every real $x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002553-a"]
      },
      hints: [
        "Use the C6 method from C6.5 Inverse trigonometric functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The principal range is what makes the inverse a function.",
      solutionLatex: "\\sin^{-1}:[-1,1]\\to[-\\pi/2,\\pi/2]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "definition",
        "C6.5-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.5-D: Fill the derivative derivation for $\\sin^{-1}x$.",
      promptLatex: "y=\\sin^{-1}x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000025691",
            promptMarkdown: "Implicit equation.",
            acceptedLatex: ["\\sin y=x"],
            hintMarkdown: "Apply sine to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000025692",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["\\cos y\\frac{dy}{dx}=1"],
            hintMarkdown: "Differentiate implicitly."
          },
          {
            id: "00000012-0000-4000-8000-000000025693",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac{1}{\\sqrt{1-x^2}}"],
            hintMarkdown: "Use $\\cos y=\\sqrt{1-x^2}$ on the principal range."
          }
        ]
      },
      hints: [
        "Use the C6 method from C6.5 Inverse trigonometric functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The positive square root is chosen from the arcsine range.",
      solutionLatex: "\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "definition",
        "C6.5-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.5-D: Type the derivative of $\\tan^{-1}x$.",
      promptLatex: "\\frac{d}{dx}\\tan^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{1}{1+x^2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.5 Inverse trigonometric functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The arctangent derivative is defined for all real $x$.",
      solutionLatex: "\\frac{1}{1+x^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "definition",
        "C6.5-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.5-H: Type the domain of $\\sin^{-1}x$.",
      promptLatex: "\\sin^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["[-1,1]"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.5 Inverse trigonometric functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The restricted sine range is $[-1,1]$.",
      solutionLatex: "[-1,1]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      tags: ["C6", "C6.5", "theorem", "C6.5-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.5-H: Enter $\\sin^{-1}(\\sin(5\\pi/4))$ as a decimal approximation.",
      promptLatex: "\\sin^{-1}(\\sin(5\\pi/4))",
      validation: {
        kind: "numeric",
        expected: -0.785398,
        tolerance: 0.001
      },
      hints: [
        "Use the C6 method from C6.5 Inverse trigonometric functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The principal angle is $-\\pi/4$.",
      solutionLatex: "-\\frac{\\pi}{4}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      tags: ["C6", "C6.5", "theorem", "C6.5-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.5-H: Choose the correct inverse-sine statement.",
      promptLatex: "\\sin^{-1}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002563-a",
          label: "A",
          bodyMarkdown:
            "$\\sin^{-1}$ is the inverse of sine restricted to $[-\\pi/2,\\pi/2]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002563-b",
          label: "B",
          bodyMarkdown: "$\\sin^{-1}x$ means $1/\\sin x$ in inverse-function notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002563-c",
          label: "C",
          bodyMarkdown: "$\\sin^{-1}(\\sin x)=x$ for every real $x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002563-a"]
      },
      hints: [
        "Use the C6 method from C6.5 Inverse trigonometric functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The principal range is what makes the inverse a function.",
      solutionLatex: "\\sin^{-1}:[-1,1]\\to[-\\pi/2,\\pi/2]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      tags: ["C6", "C6.5", "theorem", "C6.5-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.5-H: Fill the derivative derivation for $\\sin^{-1}x$.",
      promptLatex: "y=\\sin^{-1}x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000025791",
            promptMarkdown: "Implicit equation.",
            acceptedLatex: ["\\sin y=x"],
            hintMarkdown: "Apply sine to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000025792",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["\\cos y\\frac{dy}{dx}=1"],
            hintMarkdown: "Differentiate implicitly."
          },
          {
            id: "00000012-0000-4000-8000-000000025793",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac{1}{\\sqrt{1-x^2}}"],
            hintMarkdown: "Use $\\cos y=\\sqrt{1-x^2}$ on the principal range."
          }
        ]
      },
      hints: [
        "Use the C6 method from C6.5 Inverse trigonometric functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The positive square root is chosen from the arcsine range.",
      solutionLatex: "\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      tags: ["C6", "C6.5", "theorem", "C6.5-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.5-H: Type the derivative of $\\tan^{-1}x$.",
      promptLatex: "\\frac{d}{dx}\\tan^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{1}{1+x^2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.5 Inverse trigonometric functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The arctangent derivative is defined for all real $x$.",
      solutionLatex: "\\frac{1}{1+x^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      tags: ["C6", "C6.5", "theorem", "C6.5-H", "exam-style", "authored-c6-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.5-C: Type the domain of $\\sin^{-1}x$.",
      promptLatex: "\\sin^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["[-1,1]"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.5 Inverse trigonometric functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The restricted sine range is $[-1,1]$.",
      solutionLatex: "[-1,1]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "computation",
        "C6.5-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.5-C: Enter $\\sin^{-1}(\\sin(5\\pi/4))$ as a decimal approximation.",
      promptLatex: "\\sin^{-1}(\\sin(5\\pi/4))",
      validation: {
        kind: "numeric",
        expected: -0.785398,
        tolerance: 0.001
      },
      hints: [
        "Use the C6 method from C6.5 Inverse trigonometric functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The principal angle is $-\\pi/4$.",
      solutionLatex: "-\\frac{\\pi}{4}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "computation",
        "C6.5-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.5-C: Choose the correct inverse-sine statement.",
      promptLatex: "\\sin^{-1}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002573-a",
          label: "A",
          bodyMarkdown:
            "$\\sin^{-1}$ is the inverse of sine restricted to $[-\\pi/2,\\pi/2]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002573-b",
          label: "B",
          bodyMarkdown: "$\\sin^{-1}x$ means $1/\\sin x$ in inverse-function notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002573-c",
          label: "C",
          bodyMarkdown: "$\\sin^{-1}(\\sin x)=x$ for every real $x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002573-a"]
      },
      hints: [
        "Use the C6 method from C6.5 Inverse trigonometric functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The principal range is what makes the inverse a function.",
      solutionLatex: "\\sin^{-1}:[-1,1]\\to[-\\pi/2,\\pi/2]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "computation",
        "C6.5-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.5-C: Fill the derivative derivation for $\\sin^{-1}x$.",
      promptLatex: "y=\\sin^{-1}x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000025891",
            promptMarkdown: "Implicit equation.",
            acceptedLatex: ["\\sin y=x"],
            hintMarkdown: "Apply sine to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000025892",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["\\cos y\\frac{dy}{dx}=1"],
            hintMarkdown: "Differentiate implicitly."
          },
          {
            id: "00000012-0000-4000-8000-000000025893",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac{1}{\\sqrt{1-x^2}}"],
            hintMarkdown: "Use $\\cos y=\\sqrt{1-x^2}$ on the principal range."
          }
        ]
      },
      hints: [
        "Use the C6 method from C6.5 Inverse trigonometric functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The positive square root is chosen from the arcsine range.",
      solutionLatex: "\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "computation",
        "C6.5-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.5-C: Type the derivative of $\\tan^{-1}x$.",
      promptLatex: "\\frac{d}{dx}\\tan^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{1}{1+x^2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.5 Inverse trigonometric functions: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "The arctangent derivative is defined for all real $x$.",
      solutionLatex: "\\frac{1}{1+x^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "computation",
        "C6.5-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C6.6-A: Type Maple-style syntax for $\\sin^{-1}x$.",
      promptLatex: "\\sin^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\texttt{arcsin}(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.6 Maple notes: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "Maple uses the arc prefix for inverse trig functions.",
      solutionLatex: "\\texttt{arcsin}(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ],
      tags: [
        "C6",
        "C6.6",
        "application",
        "C6.6-A",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C6.6-A: Enter the number of inverse trig names listed in the C6 Maple notes.",
      promptLatex:
        "\\texttt{arcsin},\\texttt{arccos},\\texttt{arctan},\\texttt{arccsc},\\texttt{arcsec},\\texttt{arccot}",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the C6 method from C6.6 Maple notes: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown:
        "The notes list arcsin, arccos, arctan, arccsc, arcsec, and arccot.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ],
      tags: [
        "C6",
        "C6.6",
        "application",
        "C6.6-A",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "C6.6-A: Choose the correct explanation for the graph gap around zero.",
      promptLatex: "\\texttt{arccsc}(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002583-a",
          label: "A",
          bodyMarkdown:
            "$\\texttt{arccsc}(x)$ has a gap around zero because cosecant values satisfy $|x|\\ge1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002583-b",
          label: "B",
          bodyMarkdown:
            "$\\texttt{arccsc}(x)$ is missing near zero because Maple cannot plot inverse functions."
        },
        {
          id: "00000007-0000-4000-8000-000000002583-c",
          label: "C",
          bodyMarkdown:
            "$\\texttt{arccsc}(x)$ has the same domain as $\\texttt{arctan}(x)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002583-a"]
      },
      hints: [
        "Use the C6 method from C6.6 Maple notes: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown:
        "The reciprocal sine cannot produce outputs between $-1$ and $1$.",
      solutionLatex: "|x|\\ge1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ],
      tags: [
        "C6",
        "C6.6",
        "application",
        "C6.6-A",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C6.P-Q: Type the C6 inverse-function checklist.",
      promptLatex: "C6\\text{ checklist}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\text{one-to-one}\\to\\text{inverse}\\to\\text{domain/range}\\to\\text{derivative}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C6 method from C6.P Problems for Chapter 6: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown:
        "This order prevents unsupported inverse claims and lost domain restrictions.",
      solutionLatex:
        "\\text{one-to-one}\\to\\text{inverse}\\to\\text{domain/range}\\to\\text{derivative}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ],
      tags: [
        "C6",
        "C6.P",
        "computation",
        "C6.P-Q",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C6.P-Q: As a C6 review, enter $g'(2\\pi)$ for $f(x)=4x+\\cos x$ as a decimal.",
      promptLatex: "f(x)=4x+\\cos x,\\quad g=f^{-1}",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Use the C6 method from C6.P Problems for Chapter 6: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown: "Use the preimage $\\pi/2$ and $f'(\\pi/2)=3$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ],
      tags: [
        "C6",
        "C6.P",
        "computation",
        "C6.P-Q",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C6.P-Q: Choose the safest C6 exam habit.",
      promptLatex: "f^{-1}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002593-a",
          label: "A",
          bodyMarkdown:
            "Check one-to-one behaviour and domain/range before finding or differentiating an inverse."
        },
        {
          id: "00000007-0000-4000-8000-000000002593-b",
          label: "B",
          bodyMarkdown: "Start by taking reciprocals of the function formula."
        },
        {
          id: "00000007-0000-4000-8000-000000002593-c",
          label: "C",
          bodyMarkdown: "Ignore domain restrictions once a formula has been solved."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002593-a"]
      },
      hints: [
        "Use the C6 method from C6.P Problems for Chapter 6: check one-to-one behaviour, domain, and range before writing an inverse.",
        "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
      ],
      solutionMarkdown:
        "Inverse-function answers are only meaningful on the correct domains.",
      solutionLatex: "\\text{check one-to-one and domain/range}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ],
      tags: [
        "C6",
        "C6.P",
        "computation",
        "C6.P-Q",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000013",
      title: "C6 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463",
        "00000007-0000-4000-8000-000000002464",
        "00000007-0000-4000-8000-000000002465",
        "00000007-0000-4000-8000-000000002471"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ],
      tags: ["C6", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000048",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "inverse-function",
      title: "C6: Inverse Function Visualiser",
      promptMarkdown:
        "Use the inverse function visualiser to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000049",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "function-inequality-refresher",
      title: "C6: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000050",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "line-plane-explorer",
      title: "C6: Line and Plane Explorer",
      promptMarkdown:
        "Use the line and plane explorer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "maple-sandbox",
      title: "C6: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000002461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002461",
      title: "C6.1-T C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002462",
      title: "C6.1-T C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002463",
      title: "C6.1-T C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002464",
      title: "C6.1-T C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002465",
      title: "C6.1-T C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002471",
      title: "C6.2-D C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002472",
      title: "C6.2-D C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002473",
      title: "C6.2-D C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002474",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002474",
      title: "C6.2-D C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002475",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002475",
      title: "C6.2-D C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002481",
      title: "C6.2-H C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002482",
      title: "C6.2-H C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002483",
      title: "C6.2-H C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002484",
      title: "C6.2-H C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002485",
      title: "C6.2-H C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002491",
      title: "C6.2-C C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002492",
      title: "C6.2-C C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002493",
      title: "C6.2-C C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002494",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002494",
      title: "C6.2-C C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002495",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002495",
      title: "C6.2-C C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002501",
      title: "C6.3-D C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002502",
      title: "C6.3-D C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002503",
      title: "C6.3-D C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002504",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002504",
      title: "C6.3-D C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002505",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002505",
      title: "C6.3-D C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002511",
      title: "C6.3-H C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002512",
      title: "C6.3-H C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002513",
      title: "C6.3-H C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002514",
      title: "C6.3-H C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002515",
      title: "C6.3-H C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002521",
      title: "C6.3-C C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002522",
      title: "C6.3-C C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002523",
      title: "C6.3-C C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002524",
      title: "C6.3-C C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002525",
      title: "C6.3-C C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002531",
      title: "C6.4-H C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002532",
      title: "C6.4-H C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002533",
      title: "C6.4-H C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002541",
      title: "C6.4-C C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002542",
      title: "C6.4-C C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002543",
      title: "C6.4-C C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002544",
      title: "C6.4-C C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002545",
      title: "C6.4-C C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002551",
      title: "C6.5-D C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002552",
      title: "C6.5-D C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002553",
      title: "C6.5-D C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002554",
      title: "C6.5-D C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002555",
      title: "C6.5-D C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002561",
      title: "C6.5-H C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002562",
      title: "C6.5-H C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002563",
      title: "C6.5-H C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002564",
      title: "C6.5-H C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002565",
      title: "C6.5-H C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002571",
      title: "C6.5-C C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002572",
      title: "C6.5-C C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002573",
      title: "C6.5-C C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002574",
      title: "C6.5-C C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002575",
      title: "C6.5-C C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002581",
      title: "C6.6-A C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002582",
      title: "C6.6-A C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002583",
      title: "C6.6-A C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002591",
      title: "C6.P-Q C6 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002592",
      title: "C6.P-Q C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002593",
      title: "C6.P-Q C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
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
    key: "c6-boss",
    title: "C6 Boss Fight: Inverse Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000013",
    questionIds: [
      "00000007-0000-4000-8000-000000002461",
      "00000007-0000-4000-8000-000000002462",
      "00000007-0000-4000-8000-000000002463",
      "00000007-0000-4000-8000-000000002465",
      "00000007-0000-4000-8000-000000002471",
      "00000007-0000-4000-8000-000000002472",
      "00000007-0000-4000-8000-000000002473",
      "00000007-0000-4000-8000-000000002475",
      "00000007-0000-4000-8000-000000002481",
      "00000007-0000-4000-8000-000000002482"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000014"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C6",
        note: "C6"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C6.1-T#247",
      code: "C6.1-T",
      chapterCode: "C6",
      sectionCode: "C6.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463",
        "00000007-0000-4000-8000-000000002464",
        "00000007-0000-4000-8000-000000002465"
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
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463",
        "00000007-0000-4000-8000-000000002465"
      ]
    },
    {
      leafKey: "C6.2-D#248",
      code: "C6.2-D",
      chapterCode: "C6",
      sectionCode: "C6.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002471",
        "00000007-0000-4000-8000-000000002472",
        "00000007-0000-4000-8000-000000002473",
        "00000007-0000-4000-8000-000000002474",
        "00000007-0000-4000-8000-000000002475"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002471",
        "00000007-0000-4000-8000-000000002472",
        "00000007-0000-4000-8000-000000002473",
        "00000007-0000-4000-8000-000000002475"
      ]
    },
    {
      leafKey: "C6.2-H#249",
      code: "C6.2-H",
      chapterCode: "C6",
      sectionCode: "C6.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002481",
        "00000007-0000-4000-8000-000000002482",
        "00000007-0000-4000-8000-000000002483",
        "00000007-0000-4000-8000-000000002484",
        "00000007-0000-4000-8000-000000002485"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002481",
        "00000007-0000-4000-8000-000000002482",
        "00000007-0000-4000-8000-000000002483",
        "00000007-0000-4000-8000-000000002485"
      ]
    },
    {
      leafKey: "C6.2-C#250",
      code: "C6.2-C",
      chapterCode: "C6",
      sectionCode: "C6.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002491",
        "00000007-0000-4000-8000-000000002492",
        "00000007-0000-4000-8000-000000002493",
        "00000007-0000-4000-8000-000000002494",
        "00000007-0000-4000-8000-000000002495"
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
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002491",
        "00000007-0000-4000-8000-000000002492",
        "00000007-0000-4000-8000-000000002493",
        "00000007-0000-4000-8000-000000002495"
      ]
    },
    {
      leafKey: "C6.3-D#251",
      code: "C6.3-D",
      chapterCode: "C6",
      sectionCode: "C6.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002501",
        "00000007-0000-4000-8000-000000002502",
        "00000007-0000-4000-8000-000000002503",
        "00000007-0000-4000-8000-000000002504",
        "00000007-0000-4000-8000-000000002505"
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
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002501",
        "00000007-0000-4000-8000-000000002502",
        "00000007-0000-4000-8000-000000002503",
        "00000007-0000-4000-8000-000000002505"
      ]
    },
    {
      leafKey: "C6.3-H#252",
      code: "C6.3-H",
      chapterCode: "C6",
      sectionCode: "C6.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002511",
        "00000007-0000-4000-8000-000000002512",
        "00000007-0000-4000-8000-000000002513",
        "00000007-0000-4000-8000-000000002514",
        "00000007-0000-4000-8000-000000002515"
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
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002511",
        "00000007-0000-4000-8000-000000002512",
        "00000007-0000-4000-8000-000000002513",
        "00000007-0000-4000-8000-000000002515"
      ]
    },
    {
      leafKey: "C6.3-C#253",
      code: "C6.3-C",
      chapterCode: "C6",
      sectionCode: "C6.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002521",
        "00000007-0000-4000-8000-000000002522",
        "00000007-0000-4000-8000-000000002523",
        "00000007-0000-4000-8000-000000002524",
        "00000007-0000-4000-8000-000000002525"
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
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002521",
        "00000007-0000-4000-8000-000000002522",
        "00000007-0000-4000-8000-000000002523",
        "00000007-0000-4000-8000-000000002525"
      ]
    },
    {
      leafKey: "C6.4-H#254",
      code: "C6.4-H",
      chapterCode: "C6",
      sectionCode: "C6.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002531",
        "00000007-0000-4000-8000-000000002532",
        "00000007-0000-4000-8000-000000002533"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002531",
        "00000007-0000-4000-8000-000000002532",
        "00000007-0000-4000-8000-000000002533"
      ]
    },
    {
      leafKey: "C6.4-C#255",
      code: "C6.4-C",
      chapterCode: "C6",
      sectionCode: "C6.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002541",
        "00000007-0000-4000-8000-000000002542",
        "00000007-0000-4000-8000-000000002543",
        "00000007-0000-4000-8000-000000002544",
        "00000007-0000-4000-8000-000000002545"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002541",
        "00000007-0000-4000-8000-000000002542",
        "00000007-0000-4000-8000-000000002543",
        "00000007-0000-4000-8000-000000002545"
      ]
    },
    {
      leafKey: "C6.5-D#256",
      code: "C6.5-D",
      chapterCode: "C6",
      sectionCode: "C6.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002551",
        "00000007-0000-4000-8000-000000002552",
        "00000007-0000-4000-8000-000000002553",
        "00000007-0000-4000-8000-000000002554",
        "00000007-0000-4000-8000-000000002555"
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
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002551",
        "00000007-0000-4000-8000-000000002552",
        "00000007-0000-4000-8000-000000002553",
        "00000007-0000-4000-8000-000000002555"
      ]
    },
    {
      leafKey: "C6.5-H#257",
      code: "C6.5-H",
      chapterCode: "C6",
      sectionCode: "C6.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002561",
        "00000007-0000-4000-8000-000000002562",
        "00000007-0000-4000-8000-000000002563",
        "00000007-0000-4000-8000-000000002564",
        "00000007-0000-4000-8000-000000002565"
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
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002561",
        "00000007-0000-4000-8000-000000002562",
        "00000007-0000-4000-8000-000000002563",
        "00000007-0000-4000-8000-000000002565"
      ]
    },
    {
      leafKey: "C6.5-C#258",
      code: "C6.5-C",
      chapterCode: "C6",
      sectionCode: "C6.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002571",
        "00000007-0000-4000-8000-000000002572",
        "00000007-0000-4000-8000-000000002573",
        "00000007-0000-4000-8000-000000002574",
        "00000007-0000-4000-8000-000000002575"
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
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002571",
        "00000007-0000-4000-8000-000000002572",
        "00000007-0000-4000-8000-000000002573",
        "00000007-0000-4000-8000-000000002575"
      ]
    },
    {
      leafKey: "C6.6-A#259",
      code: "C6.6-A",
      chapterCode: "C6",
      sectionCode: "C6.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002581",
        "00000007-0000-4000-8000-000000002582",
        "00000007-0000-4000-8000-000000002583"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002581",
        "00000007-0000-4000-8000-000000002582",
        "00000007-0000-4000-8000-000000002583"
      ]
    },
    {
      leafKey: "C6.P-Q#260",
      code: "C6.P-Q",
      chapterCode: "C6",
      sectionCode: "C6.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002591",
        "00000007-0000-4000-8000-000000002592",
        "00000007-0000-4000-8000-000000002593"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002591",
        "00000007-0000-4000-8000-000000002592",
        "00000007-0000-4000-8000-000000002593"
      ]
    }
  ]
};
