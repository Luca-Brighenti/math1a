import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000008",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C1",
    strand: "calculus",
    title: "Sets, Inequalities and Functions",
    order: 8,
    topicIds: ["00000002-0000-4000-8000-000000000008"],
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
    id: "00000002-0000-4000-8000-000000000008",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C1",
    strand: "calculus",
    course: "shared",
    title: "Sets, Inequalities and Functions",
    summary:
      "natural, integer, rational, real intervals and set notation; subset relation. classify numbers; use interval and set-builder notation. algebraic inequalities, sign charts, rational inequalities, and interval solutions.",
    order: 8,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000007"],
    subTopicIds: [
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
      "00000003-0000-4000-8000-000000000165",
      "00000003-0000-4000-8000-000000000166",
      "00000003-0000-4000-8000-000000000167",
      "00000003-0000-4000-8000-000000000168",
      "00000003-0000-4000-8000-000000000169",
      "00000003-0000-4000-8000-000000000170",
      "00000003-0000-4000-8000-000000000171",
      "00000003-0000-4000-8000-000000000172"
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
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.1-D",
      title: "Definitions: natural, integer, rational, real intervals and set notation",
      order: 152,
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
        "00000007-0000-4000-8000-000000001511",
        "00000007-0000-4000-8000-000000001512",
        "00000007-0000-4000-8000-000000001513",
        "00000007-0000-4000-8000-000000001514",
        "00000007-0000-4000-8000-000000001515"
      ],
      lessonMarkdown:
        "What this means:\nCalculus works on real numbers, so Chapter 1 starts with set notation. The usual number systems are nested as\n\n$$\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}.$$\n\nIntervals describe parts of the real line. Parentheses exclude endpoints, brackets include endpoints, and rays use $\\infty$ only as a direction symbol, never as an endpoint that belongs to the set.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.1-C",
      title: "Worked examples: classify numbers",
      order: 153,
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
        "00000007-0000-4000-8000-000000001521",
        "00000007-0000-4000-8000-000000001522",
        "00000007-0000-4000-8000-000000001523",
        "00000007-0000-4000-8000-000000001524",
        "00000007-0000-4000-8000-000000001525"
      ],
      lessonMarkdown:
        "What this means:\nA subset relation $A\\subseteq B$ means every element of $A$ is also an element of $B$. For interval and set-builder questions, translate both directions: from inequalities to intervals and from intervals back to inequalities.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.2-T",
      title:
        "Topic: algebraic inequalities, sign charts, rational inequalities, and interval solutions",
      order: 154,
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
        "00000007-0000-4000-8000-000000001531",
        "00000007-0000-4000-8000-000000001532",
        "00000007-0000-4000-8000-000000001533",
        "00000007-0000-4000-8000-000000001534",
        "00000007-0000-4000-8000-000000001535"
      ],
      lessonMarkdown:
        "What this means:\nTo solve polynomial or rational inequalities, move all terms to one side, factor, mark critical points, and test signs on the intervals. For rational inequalities, zeros of the denominator are break points but are never included in the solution set.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.2-C",
      title: "Worked examples: solve polynomial and rational inequalities",
      order: 155,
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
        "00000007-0000-4000-8000-000000001541",
        "00000007-0000-4000-8000-000000001542",
        "00000007-0000-4000-8000-000000001543",
        "00000007-0000-4000-8000-000000001544",
        "00000007-0000-4000-8000-000000001545"
      ],
      lessonMarkdown:
        "What this means:\nA rational inequality combines zeros and exclusions. The numerator controls where the expression is zero; the denominator controls where the expression is undefined. Use a sign chart and include a critical point only if the expression is defined there and the inequality allows equality.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000156",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.3-D",
      title: "Definitions: absolute value as distance and piecewise rule",
      order: 156,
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
        "00000007-0000-4000-8000-000000001551",
        "00000007-0000-4000-8000-000000001552",
        "00000007-0000-4000-8000-000000001553",
        "00000007-0000-4000-8000-000000001554",
        "00000007-0000-4000-8000-000000001555"
      ],
      lessonMarkdown:
        "What this means:\nThe absolute value $|x|$ is the distance from $x$ to $0$ on the real line. Algebraically,\n\n$$|x|=\\begin{cases}x,&x\\geq0\\\\-x,&x<0.\\end{cases}$$\n\nFor $|x-a|$, read it as the distance from $x$ to $a$.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000157",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.3-H",
      title:
        "Theorem/proposition family: absolute-value algebra and inequality properties used to solve absolute-value pro...",
      order: 157,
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
        "00000007-0000-4000-8000-000000001561",
        "00000007-0000-4000-8000-000000001562",
        "00000007-0000-4000-8000-000000001563",
        "00000007-0000-4000-8000-000000001564",
        "00000007-0000-4000-8000-000000001565"
      ],
      lessonMarkdown:
        "What this means:\nUseful absolute-value facts include\n\n$$|xy|=|x||y|,\\qquad |x/y|=|x|/|y|\\ (y\\neq0),\\qquad |x|<a\\iff -a<x<a\\quad(a>0).$$\n\nFor $|x|>a$, the solution splits into two rays.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000158",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.3-C",
      title: "Worked examples: solve absolute-value inequalities and equations",
      order: 158,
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
        "00000007-0000-4000-8000-000000001571",
        "00000007-0000-4000-8000-000000001572",
        "00000007-0000-4000-8000-000000001573",
        "00000007-0000-4000-8000-000000001574",
        "00000007-0000-4000-8000-000000001575"
      ],
      lessonMarkdown:
        "What this means:\nFor absolute-value equations, first check that the right side is non-negative. Then split $|f(x)|=a$ into $f(x)=a$ or $f(x)=-a$. For inequalities, decide whether the answer is an interval around the centre or two outer intervals.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000159",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.4-D",
      title:
        "Definitions: function, domain, codomain, range, real-valued function, composition",
      order: 159,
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
        "00000007-0000-4000-8000-000000001581",
        "00000007-0000-4000-8000-000000001582",
        "00000007-0000-4000-8000-000000001583",
        "00000007-0000-4000-8000-000000001584",
        "00000007-0000-4000-8000-000000001585"
      ],
      lessonMarkdown:
        "What this means:\nA function $f:A\\to B$ assigns every input in the domain $A$ exactly one output in the codomain $B$. The range is the set of outputs actually attained. A formula alone is not the whole function: the domain matters. Composition $f\\circ g$ is defined by $(f\\circ g)(x)=f(g(x))$ where the output of $g$ is allowed as an input to $f$.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000160",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.4-C",
      title: "Worked examples: determine domains/ranges",
      order: 160,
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
        "00000007-0000-4000-8000-000000001591",
        "00000007-0000-4000-8000-000000001592",
        "00000007-0000-4000-8000-000000001593",
        "00000007-0000-4000-8000-000000001594",
        "00000007-0000-4000-8000-000000001595"
      ],
      lessonMarkdown:
        "What this means:\nDomain questions ask where a formula makes real-valued sense. Denominators cannot be zero, even roots need non-negative radicands, logarithms need positive arguments, and compositions inherit restrictions from both functions.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.5-D",
      title: "Definitions: polynomial function",
      order: 161,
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
        "00000007-0000-4000-8000-000000001601",
        "00000007-0000-4000-8000-000000001602",
        "00000007-0000-4000-8000-000000001603",
        "00000007-0000-4000-8000-000000001604",
        "00000007-0000-4000-8000-000000001605"
      ],
      lessonMarkdown:
        "What this means:\nA polynomial function is built from non-negative integer powers of $x$. A rational function is a quotient of polynomials,\n\n$$f(x)=\\frac{p(x)}{q(x)},$$\n\nwith domain restricted by $q(x)\\neq0$. Polynomial domains are usually all real numbers; rational-function domains must exclude denominator zeros.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.5-C",
      title:
        "Worked examples: identify domains, zeros, asymptotic restrictions, and basic graph features",
      order: 162,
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
        "00000007-0000-4000-8000-000000001611",
        "00000007-0000-4000-8000-000000001612",
        "00000007-0000-4000-8000-000000001613",
        "00000007-0000-4000-8000-000000001614",
        "00000007-0000-4000-8000-000000001615"
      ],
      lessonMarkdown:
        "What this means:\nFor a rational function, zeros usually come from the numerator and restrictions come from the denominator. In this chapter the main goal is not full curve sketching; it is to identify the algebraic features that later affect limits, continuity, and graph behaviour.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.6-T",
      title:
        "Topic: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and e...",
      order: 163,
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
        "00000007-0000-4000-8000-000000001621",
        "00000007-0000-4000-8000-000000001622",
        "00000007-0000-4000-8000-000000001623",
        "00000007-0000-4000-8000-000000001624",
        "00000007-0000-4000-8000-000000001625"
      ],
      lessonMarkdown:
        "What this means:\nCalculus uses radians. Sine and cosine are defined on all real numbers and have period $2\\pi$. Tangent has period $\\pi$ and is undefined where $\\cos x=0$. Core identities such as\n\n$$\\sin^2x+\\cos^2x=1$$\n\nare used constantly for simplification.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.6-H",
      title:
        "Theorem/formula family: standard trig identities and transformations, with angles measured in radians for...",
      order: 164,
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
        "00000007-0000-4000-8000-000000001631",
        "00000007-0000-4000-8000-000000001632",
        "00000007-0000-4000-8000-000000001633",
        "00000007-0000-4000-8000-000000001634",
        "00000007-0000-4000-8000-000000001635"
      ],
      lessonMarkdown:
        "What this means:\nThe reciprocal and quotient identities connect the six trigonometric functions:\n\n$$\\tan x=\\frac{\\sin x}{\\cos x},\\qquad \\sec x=\\frac{1}{\\cos x},\\qquad \\csc x=\\frac{1}{\\sin x},\\qquad \\cot x=\\frac{1}{\\tan x}.$$\n\nAlways track domains when dividing by a trig function.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.6-C",
      title: "Worked examples: compute exact trig values",
      order: 165,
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
        "00000007-0000-4000-8000-000000001641",
        "00000007-0000-4000-8000-000000001642",
        "00000007-0000-4000-8000-000000001643",
        "00000007-0000-4000-8000-000000001644",
        "00000007-0000-4000-8000-000000001645"
      ],
      lessonMarkdown:
        "What this means:\nTrig equation solving starts with exact values and period. On a bounded interval, list the angles in the interval only. On the real line, add the correct period family.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000166",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.7-T",
      title:
        "Topic: algebraic, trigonometric, exponential/logarithmic preview, and combinations of el...",
      order: 166,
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
        "00000007-0000-4000-8000-000000001651",
        "00000007-0000-4000-8000-000000001652",
        "00000007-0000-4000-8000-000000001653",
        "00000007-0000-4000-8000-000000001654",
        "00000007-0000-4000-8000-000000001655"
      ],
      lessonMarkdown:
        "What this means:\nElementary functions are built from polynomials, rational functions, roots, trigonometric functions, exponential and logarithmic functions, inverse trigonometric functions, and finite combinations and compositions of these. This chapter treats them as the standard function library used throughout first-year calculus.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000167",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.8-D",
      title: "Definitions: implicit relation and implicitly defined function",
      order: 167,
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
        "00000007-0000-4000-8000-000000001661",
        "00000007-0000-4000-8000-000000001662",
        "00000007-0000-4000-8000-000000001663",
        "00000007-0000-4000-8000-000000001664",
        "00000007-0000-4000-8000-000000001665"
      ],
      lessonMarkdown:
        "What this means:\nAn implicit relation is often written as $F(x,y)=0$. It may define $y$ as a function of $x$ on some parts of the curve, but not always globally. The vertical-line idea still matters: one $x$ value cannot correspond to two different $y$ values for a single-valued function.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000168",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.8-C",
      title: "Worked examples: interpret curves defined by equations",
      order: 168,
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
        "00000007-0000-4000-8000-000000001671",
        "00000007-0000-4000-8000-000000001672",
        "00000007-0000-4000-8000-000000001673",
        "00000007-0000-4000-8000-000000001674",
        "00000007-0000-4000-8000-000000001675"
      ],
      lessonMarkdown:
        "What this means:\nTo understand an implicit curve, solve locally where possible and note branches. The circle $x^2+y^2=1$ splits into upper and lower branches\n\n$$y=\\sqrt{1-x^2}\\quad\\text{and}\\quad y=-\\sqrt{1-x^2}.$$\n\nEach branch can be a function on a suitable interval.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000169",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.9-D",
      title: "Definitions: intuitive and formal continuity at a point and on a domain",
      order: 169,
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
        "00000007-0000-4000-8000-000000001681",
        "00000007-0000-4000-8000-000000001682",
        "00000007-0000-4000-8000-000000001683",
        "00000007-0000-4000-8000-000000001684",
        "00000007-0000-4000-8000-000000001685"
      ],
      lessonMarkdown:
        "What this means:\nA function is continuous at $a$ when the value exists, the limit exists, and they agree:\n\n$$\\lim_{x\\to a}f(x)=f(a).$$\n\nContinuity on a domain means continuity at each point of the domain, with the appropriate one-sided interpretation at endpoints.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000170",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.9-C",
      title:
        "Worked examples: determine continuity of elementary and piecewise functions",
      order: 170,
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
        "00000007-0000-4000-8000-000000001691",
        "00000007-0000-4000-8000-000000001692",
        "00000007-0000-4000-8000-000000001693",
        "00000007-0000-4000-8000-000000001694",
        "00000007-0000-4000-8000-000000001695"
      ],
      lessonMarkdown:
        "What this means:\nElementary functions are continuous where their formulas are defined. Piecewise functions require checking the join points: left-hand value, right-hand value, and the actual function value must agree.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.10-A",
      title:
        "Application: Maple syntax for functions, inequalities, plotting, and symbolic manipulation",
      order: 171,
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
        "00000007-0000-4000-8000-000000001701",
        "00000007-0000-4000-8000-000000001702",
        "00000007-0000-4000-8000-000000001703"
      ],
      lessonMarkdown:
        "What this means:\nMaple support in Chapter 1 focuses on functions, inequalities, plotting, and symbolic checks. The important student habit is to understand what the command is checking: a domain restriction, a sign chart, a graph, or a simplification. Maple output should confirm the mathematics, not replace it.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.P-Q",
      title:
        "Practice categories: sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple",
      order: 172,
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
        "00000007-0000-4000-8000-000000001711",
        "00000007-0000-4000-8000-000000001712",
        "00000007-0000-4000-8000-000000001713"
      ],
      lessonMarkdown:
        "What this means:\nChapter 1 practice prepares the rest of calculus. The checklist is\n\n$$\\text{domain}\\to\\text{algebra}\\to\\text{graph}\\to\\text{continuity}.$$\n\nBefore applying later limit or derivative rules, make sure the function is defined on the relevant inputs and that any algebraic transformation preserves the domain.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      inventoryCode: "C1.1-D",
      kind: "definition",
      title: "C1.1 Sets of Numbers, Intervals, and Subsets",
      bodyMarkdown:
        "What this means:\nCalculus works on real numbers, so Chapter 1 starts with set notation. The usual number systems are nested as\n\n$$\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}.$$\n\nIntervals describe parts of the real line. Parentheses exclude endpoints, brackets include endpoints, and rays use $\\infty$ only as a direction symbol, never as an endpoint that belongs to the set.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      inventoryCode: "C1.1-C",
      kind: "computation",
      title: "C1.1 Working with Set and Interval Notation",
      bodyMarkdown:
        "What this means:\nA subset relation $A\\subseteq B$ means every element of $A$ is also an element of $B$. For interval and set-builder questions, translate both directions: from inequalities to intervals and from intervals back to inequalities.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "A\\subseteq B",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      inventoryCode: "C1.2-T",
      kind: "definition",
      title: "C1.2 Inequalities and Sign Charts",
      bodyMarkdown:
        "What this means:\nTo solve polynomial or rational inequalities, move all terms to one side, factor, mark critical points, and test signs on the intervals. For rational inequalities, zeros of the denominator are break points but are never included in the solution set.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f(x)>0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      inventoryCode: "C1.2-C",
      kind: "computation",
      title: "C1.2 Solving Rational Inequalities",
      bodyMarkdown:
        "What this means:\nA rational inequality combines zeros and exclusions. The numerator controls where the expression is zero; the denominator controls where the expression is undefined. Use a sign chart and include a critical point only if the expression is defined there and the inequality allows equality.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{x-1}{x+2}\\geq0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      inventoryCode: "C1.3-D",
      kind: "definition",
      title: "C1.3 Absolute Value as Distance and Piecewise Rule",
      bodyMarkdown:
        "What this means:\nThe absolute value $|x|$ is the distance from $x$ to $0$ on the real line. Algebraically,\n\n$$|x|=\\begin{cases}x,&x\\geq0\\\\-x,&x<0.\\end{cases}$$\n\nFor $|x-a|$, read it as the distance from $x$ to $a$.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "|x|=\\begin{cases}x,&x\\geq0\\\\-x,&x<0\\end{cases}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      inventoryCode: "C1.3-H",
      kind: "theorem",
      title: "C1.3 Absolute-Value Properties",
      bodyMarkdown:
        "What this means:\nUseful absolute-value facts include\n\n$$|xy|=|x||y|,\\qquad |x/y|=|x|/|y|\\ (y\\neq0),\\qquad |x|<a\\iff -a<x<a\\quad(a>0).$$\n\nFor $|x|>a$, the solution splits into two rays.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "|xy|=|x||y|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      inventoryCode: "C1.3-C",
      kind: "computation",
      title: "C1.3 Absolute-Value Equations and Inequalities",
      bodyMarkdown:
        "What this means:\nFor absolute-value equations, first check that the right side is non-negative. Then split $|f(x)|=a$ into $f(x)=a$ or $f(x)=-a$. For inequalities, decide whether the answer is an interval around the centre or two outer intervals.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "|f(x)|=a",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      inventoryCode: "C1.4-D",
      kind: "definition",
      title: "C1.4 Functions, Domain, Codomain, Range, and Composition",
      bodyMarkdown:
        "What this means:\nA function $f:A\\to B$ assigns every input in the domain $A$ exactly one output in the codomain $B$. The range is the set of outputs actually attained. A formula alone is not the whole function: the domain matters. Composition $f\\circ g$ is defined by $(f\\circ g)(x)=f(g(x))$ where the output of $g$ is allowed as an input to $f$.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f:A\\to B",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      inventoryCode: "C1.4-C",
      kind: "computation",
      title: "C1.4 Domains, Ranges, Composition, and Sketching",
      bodyMarkdown:
        "What this means:\nDomain questions ask where a formula makes real-valued sense. Denominators cannot be zero, even roots need non-negative radicands, logarithms need positive arguments, and compositions inherit restrictions from both functions.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\operatorname{Dom}(f)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      inventoryCode: "C1.5-D",
      kind: "definition",
      title: "C1.5 Polynomial and Rational Functions",
      bodyMarkdown:
        "What this means:\nA polynomial function is built from non-negative integer powers of $x$. A rational function is a quotient of polynomials,\n\n$$f(x)=\\frac{p(x)}{q(x)},$$\n\nwith domain restricted by $q(x)\\neq0$. Polynomial domains are usually all real numbers; rational-function domains must exclude denominator zeros.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f(x)=\\frac{p(x)}{q(x)}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      inventoryCode: "C1.5-C",
      kind: "computation",
      title: "C1.5 Basic Graph Features of Rational Functions",
      bodyMarkdown:
        "What this means:\nFor a rational function, zeros usually come from the numerator and restrictions come from the denominator. In this chapter the main goal is not full curve sketching; it is to identify the algebraic features that later affect limits, continuity, and graph behaviour.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "q(x)\\neq0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      inventoryCode: "C1.6-T",
      kind: "definition",
      title: "C1.6 Trigonometric Functions and Radian Measure",
      bodyMarkdown:
        "What this means:\nCalculus uses radians. Sine and cosine are defined on all real numbers and have period $2\\pi$. Tangent has period $\\pi$ and is undefined where $\\cos x=0$. Core identities such as\n\n$$\\sin^2x+\\cos^2x=1$$\n\nare used constantly for simplification.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\sin^2x+\\cos^2x=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      inventoryCode: "C1.6-H",
      kind: "theorem",
      title: "C1.6 Trigonometric Identities",
      bodyMarkdown:
        "What this means:\nThe reciprocal and quotient identities connect the six trigonometric functions:\n\n$$\\tan x=\\frac{\\sin x}{\\cos x},\\qquad \\sec x=\\frac{1}{\\cos x},\\qquad \\csc x=\\frac{1}{\\sin x},\\qquad \\cot x=\\frac{1}{\\tan x}.$$\n\nAlways track domains when dividing by a trig function.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\tan x=\\frac{\\sin x}{\\cos x}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001631",
        "00000007-0000-4000-8000-000000001632",
        "00000007-0000-4000-8000-000000001633",
        "00000007-0000-4000-8000-000000001634",
        "00000007-0000-4000-8000-000000001635"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      inventoryCode: "C1.6-C",
      kind: "computation",
      title: "C1.6 Trigonometric Computation Practice",
      bodyMarkdown:
        "What this means:\nTrig equation solving starts with exact values and period. On a bounded interval, list the angles in the interval only. On the real line, add the correct period family.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\sin x=\\frac{1}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001641",
        "00000007-0000-4000-8000-000000001642",
        "00000007-0000-4000-8000-000000001643",
        "00000007-0000-4000-8000-000000001644",
        "00000007-0000-4000-8000-000000001645"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000166",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      inventoryCode: "C1.7-T",
      kind: "definition",
      title: "C1.7 Elementary Functions",
      bodyMarkdown:
        "What this means:\nElementary functions are built from polynomials, rational functions, roots, trigonometric functions, exponential and logarithmic functions, inverse trigonometric functions, and finite combinations and compositions of these. This chapter treats them as the standard function library used throughout first-year calculus.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\text{elementary functions}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      inventoryCode: "C1.8-D",
      kind: "definition",
      title: "C1.8 Implicit Relations and Implicitly Defined Functions",
      bodyMarkdown:
        "What this means:\nAn implicit relation is often written as $F(x,y)=0$. It may define $y$ as a function of $x$ on some parts of the curve, but not always globally. The vertical-line idea still matters: one $x$ value cannot correspond to two different $y$ values for a single-valued function.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "F(x,y)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      inventoryCode: "C1.8-C",
      kind: "computation",
      title: "C1.8 Interpreting Implicit Curves",
      bodyMarkdown:
        "What this means:\nTo understand an implicit curve, solve locally where possible and note branches. The circle $x^2+y^2=1$ splits into upper and lower branches\n\n$$y=\\sqrt{1-x^2}\\quad\\text{and}\\quad y=-\\sqrt{1-x^2}.$$\n\nEach branch can be a function on a suitable interval.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "y=\\pm\\sqrt{1-x^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      inventoryCode: "C1.9-D",
      kind: "definition",
      title: "C1.9 Continuity at a Point and on a Domain",
      bodyMarkdown:
        "What this means:\nA function is continuous at $a$ when the value exists, the limit exists, and they agree:\n\n$$\\lim_{x\\to a}f(x)=f(a).$$\n\nContinuity on a domain means continuity at each point of the domain, with the appropriate one-sided interpretation at endpoints.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\lim_{x\\to a}f(x)=f(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      inventoryCode: "C1.9-C",
      kind: "computation",
      title: "C1.9 Classifying Continuity of Elementary and Piecewise Functions",
      bodyMarkdown:
        "What this means:\nElementary functions are continuous where their formulas are defined. Piecewise functions require checking the join points: left-hand value, right-hand value, and the actual function value must agree.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f(a)=\\lim_{x\\to a}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      inventoryCode: "C1.10-A",
      kind: "application",
      title: "C1.10 Maple Syntax for Chapter 1",
      bodyMarkdown:
        "What this means:\nMaple support in Chapter 1 focuses on functions, inequalities, plotting, and symbolic checks. The important student habit is to understand what the command is checking: a domain restriction, a sign chart, a graph, or a simplification. Maple output should confirm the mathematics, not replace it.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\texttt{solve},\\quad\\texttt{plot}",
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
        "00000007-0000-4000-8000-000000001701",
        "00000007-0000-4000-8000-000000001702",
        "00000007-0000-4000-8000-000000001703"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      inventoryCode: "C1.P-Q",
      kind: "computation",
      title: "C1.P Chapter 1 Practice Strategy",
      bodyMarkdown:
        "What this means:\nChapter 1 practice prepares the rest of calculus. The checklist is\n\n$$\\text{domain}\\to\\text{algebra}\\to\\text{graph}\\to\\text{continuity}.$$\n\nBefore applying later limit or derivative rules, make sure the function is defined on the relevant inputs and that any algebraic transformation preserves the domain.\n\nWhy this matters:\nFunctions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the domain, algebraic restrictions, signs, and elementary-function rules.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.\n\nCommon trap:\nSolving an inequality without checking interval signs.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f:D\\to\\mathbb{R}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\text{domain}\\to\\text{algebra}\\to\\text{graph}\\to\\text{continuity}",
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
        "00000007-0000-4000-8000-000000001711",
        "00000007-0000-4000-8000-000000001712",
        "00000007-0000-4000-8000-000000001713"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      inventoryCode: "C1.1-D",
      title: "Translate an interval",
      promptMarkdown:
        "Goal: Write the set $\\{x\\in\\mathbb{R}: -2<x\\leq3\\}$ in interval notation. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: natural, integer, rational, real intervals and set notation; subset relation.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The lower endpoint $-2$ is excluded, so use a parenthesis.",
        "The upper endpoint $3$ is included, so use a bracket.",
        "The interval is $(-2,3]$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      inventoryCode: "C1.1-C",
      title: "Use union notation",
      promptMarkdown:
        "Goal: Write $x<-1$ or $x\\geq2$ in interval notation. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: classify numbers; use interval and set-builder notation.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$x<-1$ becomes $(-\\infty,-1)$.",
        "$x\\geq2$ becomes $[2,\\infty)$.",
        "The word 'or' becomes a union.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      inventoryCode: "C1.2-T",
      title: "Solve a quadratic inequality",
      promptMarkdown:
        "Goal: Solve $(x-1)(x+2)>0$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: algebraic inequalities, sign charts, rational inequalities, and interval solutions.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The critical points are $x=-2$ and $x=1$.",
        "The product is positive when both factors have the same sign.",
        "This occurs on $(-\\infty,-2)$ and $(1,\\infty)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      inventoryCode: "C1.2-C",
      title: "Solve a rational inequality",
      promptMarkdown:
        "Goal: Solve $\\frac{x-1}{x+2}\\geq0$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: solve polynomial and rational inequalities; express solution sets.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Critical points are $x=-2$ and $x=1$.",
        "$x=-2$ is excluded because the denominator is zero.",
        "Testing intervals gives positive signs on $(-\\infty,-2)$ and $[1,\\infty)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000156",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      inventoryCode: "C1.3-D",
      title: "Interpret an absolute-value inequality",
      promptMarkdown:
        "Goal: Solve $|x-3|<2$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: absolute value as distance and piecewise rule.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$|x-3|<2$ means $x$ is within distance $2$ of $3$.",
        "Write $-2<x-3<2$.",
        "Add $3$ throughout.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000157",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      inventoryCode: "C1.3-H",
      title: "Use the two-ray rule",
      promptMarkdown:
        "Goal: Solve $|2x-1|\\geq3$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: absolute-value algebra and inequality properties used to solve absolute-value problems.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Split into $2x-1\\geq3$ or $2x-1\\leq-3$.",
        "The first inequality gives $x\\geq2$.",
        "The second gives $x\\leq-1$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000158",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      inventoryCode: "C1.3-C",
      title: "Solve an absolute-value equation",
      promptMarkdown:
        "Goal: Solve $|x+2|=5$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: solve absolute-value inequalities and equations.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Split into $x+2=5$ or $x+2=-5$.",
        "The first gives $x=3$.",
        "The second gives $x=-7$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000159",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      inventoryCode: "C1.4-D",
      title: "Compute a composition",
      promptMarkdown:
        "Goal: Let $f(x)=x^2$ and $g(x)=x+1$. Find $(f\\circ g)(x)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: function, domain, codomain, range, real-valued function, composition.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Composition means substitute $g(x)$ into $f$.",
        "$(f\\circ g)(x)=f(x+1)$.",
        "Since $f(u)=u^2$, the result is $(x+1)^2$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000160",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      inventoryCode: "C1.4-C",
      title: "Find a domain",
      promptMarkdown:
        "Goal: Find the domain of $f(x)=\\sqrt{x-1}/(x-3)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: determine domains/ranges; compose functions; evaluate and sketch functions.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The square root needs $x-1\\geq0$, so $x\\geq1$.",
        "The denominator needs $x-3\\neq0$.",
        "Combine these restrictions.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      inventoryCode: "C1.5-D",
      title: "Find a rational-function domain",
      promptMarkdown:
        "Goal: Find the domain of $f(x)=\\frac{x+1}{x^2-4}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: polynomial function; rational function.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Factor the denominator: $x^2-4=(x-2)(x+2)$.",
        "Exclude $x=2$ and $x=-2$.",
        "All other real numbers are allowed.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      inventoryCode: "C1.5-C",
      title: "Find zeros and excluded points",
      promptMarkdown:
        "Goal: For $f(x)=\\frac{x-1}{x+2}$, find the zero and the excluded point. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: identify domains, zeros, asymptotic restrictions, and basic graph features.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The zero comes from $x-1=0$, so $x=1$.",
        "The excluded point comes from $x+2=0$, so $x=-2$.",
        "The function is not defined at $x=-2$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      inventoryCode: "C1.6-T",
      title: "Use exact trig values",
      promptMarkdown:
        "Goal: Compute $\\sin(\\pi/6)$ and $\\cos(\\pi/3)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use the standard exact-value table.",
        "$\\sin(\\pi/6)=1/2$.",
        "$\\cos(\\pi/3)=1/2$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      inventoryCode: "C1.6-H",
      title: "Simplify a trig expression",
      promptMarkdown:
        "Goal: Simplify $\\frac{1-\\cos^2x}{\\sin x}$ where $\\sin x\\neq0$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: standard trig identities and transformations, with angles measured in radians for calculus.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $1-\\cos^2x=\\sin^2x$.",
        "Then $\\frac{1-\\cos^2x}{\\sin x}=\\frac{\\sin^2x}{\\sin x}$.",
        "Since $\\sin x\\neq0$, cancel one factor.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      inventoryCode: "C1.6-C",
      title: "Solve a basic trig equation",
      promptMarkdown:
        "Goal: Solve $\\sin x=\\frac12$ for $0\\leq x\\leq2\\pi$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: compute exact trig values; transform trig expressions; solve basic trig equations.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The reference angle is $\\pi/6$.",
        "Sine is positive in quadrants I and II.",
        "The angles are $\\pi/6$ and $5\\pi/6$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000166",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      inventoryCode: "C1.7-T",
      title: "Recognise an elementary function",
      promptMarkdown:
        "Goal: Decide whether $f(x)=\\sqrt{x^2+1}+\\sin x$ is elementary. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$x^2+1$ is polynomial.",
        "The square root and sine functions are elementary.",
        "A finite sum of elementary functions is elementary.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000167",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      inventoryCode: "C1.8-D",
      title: "Check whether a relation is a function",
      promptMarkdown:
        "Goal: Does $x^2+y^2=1$ define $y$ as a single function of $x$ on $[-1,1]$? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: implicit relation and implicitly defined function.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "For many $x$ values, there are two possible $y$ values.",
        "For example, at $x=0$, $y=1$ or $y=-1$.",
        "This fails the single-output requirement.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000168",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      inventoryCode: "C1.8-C",
      title: "Find branches of a circle",
      promptMarkdown:
        "Goal: Solve $x^2+y^2=1$ for $y$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: interpret curves defined by equations; identify when a relation locally acts as a function.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Move $x^2$ to the right: $y^2=1-x^2$.",
        "Take square roots with both signs.",
        "Require $1-x^2\\geq0$, so $-1\\leq x\\leq1$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000169",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      inventoryCode: "C1.9-D",
      title: "Identify a removable discontinuity",
      promptMarkdown:
        "Goal: Is $f(x)=\\frac{x^2-1}{x-1}$ continuous at $x=1$? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: intuitive and formal continuity at a point and on a domain.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The formula is undefined at $x=1$ because the denominator is zero.",
        "Even though it simplifies to $x+1$ for $x\\neq1$, $f(1)$ does not exist.",
        "Continuity requires the function value to exist.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000170",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      inventoryCode: "C1.9-C",
      title: "Choose a parameter for continuity",
      promptMarkdown:
        "Goal: Find $k$ so that $f(x)=x^2$ for $x<1$ and $f(x)=kx$ for $x\\geq1$ is continuous at $x=1$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: determine continuity of elementary and piecewise functions.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The left-hand limit at $1$ is $1^2=1$.",
        "The value from the right-hand formula is $k\\cdot1=k$.",
        "Set $k=1$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      inventoryCode: "C1.10-A",
      title: "Choose a Maple command",
      promptMarkdown:
        "Goal: Which Maple-style command would you use to graph $y=x^2-1$? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Maple syntax for functions, inequalities, plotting, and symbolic manipulation.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The task is graphing, not solving.",
        "Use the plotting command.",
        "A typical command is `plot(x^2-1,x=-3..3)`.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000005-0000-4000-8000-000000000172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      inventoryCode: "C1.P-Q",
      title: "Run the C1 checklist",
      promptMarkdown:
        "Goal: What should you check before simplifying $\\frac{x^2-1}{x-1}$ to $x+1$? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple.",
        "Write the formal anchor before calculating: $f:D\\to\\mathbb{R}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Factor the numerator: $(x-1)(x+1)$.",
        "The original expression excludes $x=1$.",
        "The simplified formula has the same values only for $x\\neq1$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Solving an inequality without checking interval signs."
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
      id: "00000006-0000-4000-8000-000000000152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      inventoryCode: "C1.1-D",
      title: "Practice set: C1.1-D",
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
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      inventoryCode: "C1.1-C",
      title: "Practice set: C1.1-C",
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
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      inventoryCode: "C1.2-T",
      title: "Practice set: C1.2-T",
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
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      inventoryCode: "C1.2-C",
      title: "Practice set: C1.2-C",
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
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000156",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      inventoryCode: "C1.3-D",
      title: "Practice set: C1.3-D",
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
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000157",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      inventoryCode: "C1.3-H",
      title: "Practice set: C1.3-H",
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
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000158",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      inventoryCode: "C1.3-C",
      title: "Practice set: C1.3-C",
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
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000159",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      inventoryCode: "C1.4-D",
      title: "Practice set: C1.4-D",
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
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000160",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      inventoryCode: "C1.4-C",
      title: "Practice set: C1.4-C",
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
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      inventoryCode: "C1.5-D",
      title: "Practice set: C1.5-D",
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
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      inventoryCode: "C1.5-C",
      title: "Practice set: C1.5-C",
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
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      inventoryCode: "C1.6-T",
      title: "Practice set: C1.6-T",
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
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      inventoryCode: "C1.6-H",
      title: "Practice set: C1.6-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001631",
        "00000007-0000-4000-8000-000000001632",
        "00000007-0000-4000-8000-000000001633",
        "00000007-0000-4000-8000-000000001634",
        "00000007-0000-4000-8000-000000001635"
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
      id: "00000006-0000-4000-8000-000000000165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      inventoryCode: "C1.6-C",
      title: "Practice set: C1.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001641",
        "00000007-0000-4000-8000-000000001642",
        "00000007-0000-4000-8000-000000001643",
        "00000007-0000-4000-8000-000000001644",
        "00000007-0000-4000-8000-000000001645"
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
      id: "00000006-0000-4000-8000-000000000166",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      inventoryCode: "C1.7-T",
      title: "Practice set: C1.7-T",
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
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000167",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      inventoryCode: "C1.8-D",
      title: "Practice set: C1.8-D",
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
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000168",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      inventoryCode: "C1.8-C",
      title: "Practice set: C1.8-C",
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
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000169",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      inventoryCode: "C1.9-D",
      title: "Practice set: C1.9-D",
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
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000170",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      inventoryCode: "C1.9-C",
      title: "Practice set: C1.9-C",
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
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      inventoryCode: "C1.10-A",
      title: "Practice set: C1.10-A",
      questionIds: [
        "00000007-0000-4000-8000-000000001701",
        "00000007-0000-4000-8000-000000001702",
        "00000007-0000-4000-8000-000000001703"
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
      id: "00000006-0000-4000-8000-000000000172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      inventoryCode: "C1.P-Q",
      title: "Practice set: C1.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000001711",
        "00000007-0000-4000-8000-000000001712",
        "00000007-0000-4000-8000-000000001713"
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
      id: "00000007-0000-4000-8000-000000001511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000152",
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
        "Use the C1 method from C1.1 Sets of numbers: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000152",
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
        "Use the C1 method from C1.1 Sets of numbers: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.1-D: Choose the correct interval-notation statement.",
      promptLatex: "[a,b]",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001513-a",
          label: "A",
          bodyMarkdown: "$[a,b]$ contains both endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000001513-b",
          label: "B",
          bodyMarkdown: "$(a,b)$ contains both endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000001513-c",
          label: "C",
          bodyMarkdown: "$[a,b)$ excludes $a$ and includes $b$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001513-a"]
      },
      hints: [
        "Use the C1 method from C1.1 Sets of numbers: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000152",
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
        "Use the C1 method from C1.1 Sets of numbers: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000152",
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
        "Use the C1 method from C1.1 Sets of numbers: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000153",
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
        "Use the C1 method from C1.1 Sets of numbers: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000153",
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
        "Use the C1 method from C1.1 Sets of numbers: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.1-C: Choose the correct interval-notation statement.",
      promptLatex: "[a,b]",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001523-a",
          label: "A",
          bodyMarkdown: "$[a,b]$ contains both endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000001523-b",
          label: "B",
          bodyMarkdown: "$(a,b)$ contains both endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000001523-c",
          label: "C",
          bodyMarkdown: "$[a,b)$ excludes $a$ and includes $b$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001523-a"]
      },
      hints: [
        "Use the C1 method from C1.1 Sets of numbers: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000153",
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
        "Use the C1 method from C1.1 Sets of numbers: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000153",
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
        "Use the C1 method from C1.1 Sets of numbers: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000154",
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
        "Use the C1 method from C1.2 Solving inequalities: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000154",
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
        "Use the C1 method from C1.2 Solving inequalities: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.2-T: Choose the correct rational-inequality rule.",
      promptLatex: "\\frac{p(x)}{q(x)}\\geq0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001533-a",
          label: "A",
          bodyMarkdown:
            "Zeros of the denominator are sign-chart break points but cannot be included."
        },
        {
          id: "00000007-0000-4000-8000-000000001533-b",
          label: "B",
          bodyMarkdown:
            "Zeros of the denominator are included whenever the inequality has $\\geq$."
        },
        {
          id: "00000007-0000-4000-8000-000000001533-c",
          label: "C",
          bodyMarkdown: "Only numerator zeros matter in rational inequalities."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001533-a"]
      },
      hints: [
        "Use the C1 method from C1.2 Solving inequalities: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001534",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C1.2-T: Fill the sign-chart setup for $(x-1)(x+2)>0$.",
      promptLatex: "(x-1)(x+2)>0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015491",
            promptMarkdown: "Critical points.",
            acceptedLatex: ["-2,1", "1,-2"],
            hintMarkdown: "Set each factor equal to zero."
          },
          {
            id: "00000012-0000-4000-8000-000000015492",
            promptMarkdown: "Solution interval.",
            acceptedLatex: ["(-\\infty,-2)\\cup(1,\\infty)"],
            hintMarkdown: "The product is positive outside the two simple roots."
          }
        ]
      },
      hints: [
        "Use the C1 method from C1.2 Solving inequalities: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001535",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000154",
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
        "Use the C1 method from C1.2 Solving inequalities: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000155",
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
        "Use the C1 method from C1.2 Solving inequalities: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000155",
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
        "Use the C1 method from C1.2 Solving inequalities: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.2-C: Choose the correct rational-inequality rule.",
      promptLatex: "\\frac{p(x)}{q(x)}\\geq0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001543-a",
          label: "A",
          bodyMarkdown:
            "Zeros of the denominator are sign-chart break points but cannot be included."
        },
        {
          id: "00000007-0000-4000-8000-000000001543-b",
          label: "B",
          bodyMarkdown:
            "Zeros of the denominator are included whenever the inequality has $\\geq$."
        },
        {
          id: "00000007-0000-4000-8000-000000001543-c",
          label: "C",
          bodyMarkdown: "Only numerator zeros matter in rational inequalities."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001543-a"]
      },
      hints: [
        "Use the C1 method from C1.2 Solving inequalities: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C1.2-C: Fill the sign-chart setup for $(x-1)(x+2)>0$.",
      promptLatex: "(x-1)(x+2)>0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015591",
            promptMarkdown: "Critical points.",
            acceptedLatex: ["-2,1", "1,-2"],
            hintMarkdown: "Set each factor equal to zero."
          },
          {
            id: "00000012-0000-4000-8000-000000015592",
            promptMarkdown: "Solution interval.",
            acceptedLatex: ["(-\\infty,-2)\\cup(1,\\infty)"],
            hintMarkdown: "The product is positive outside the two simple roots."
          }
        ]
      },
      hints: [
        "Use the C1 method from C1.2 Solving inequalities: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000155",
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
        "Use the C1 method from C1.2 Solving inequalities: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000156",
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
        "Use the C1 method from C1.3 Absolute values: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000156",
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
        "Use the C1 method from C1.3 Absolute values: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.3-D: Choose the correct absolute-value interpretation.",
      promptLatex: "|x-a|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001553-a",
          label: "A",
          bodyMarkdown: "$|x-a|$ is the distance between $x$ and $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001553-b",
          label: "B",
          bodyMarkdown: "$|x-a|$ is always equal to $x-a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001553-c",
          label: "C",
          bodyMarkdown: "$|x|<a$ with $a>0$ gives two outer rays."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001553-a"]
      },
      hints: [
        "Use the C1 method from C1.3 Absolute values: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C1.3-D: Fill the split for $|2x-1|\\geq3$.",
      promptLatex: "|2x-1|\\geq3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015691",
            promptMarkdown: "First branch.",
            acceptedLatex: ["2x-1\\geq3"],
            hintMarkdown: "Use the right-hand outer inequality."
          },
          {
            id: "00000012-0000-4000-8000-000000015692",
            promptMarkdown: "Second branch.",
            acceptedLatex: ["2x-1\\leq-3"],
            hintMarkdown: "Use the left-hand outer inequality."
          }
        ]
      },
      hints: [
        "Use the C1 method from C1.3 Absolute values: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000156",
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
        "Use the C1 method from C1.3 Absolute values: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000157",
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
        "Use the C1 method from C1.3 Absolute values: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000157",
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
        "Use the C1 method from C1.3 Absolute values: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.3-H: Choose the correct absolute-value interpretation.",
      promptLatex: "|x-a|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001563-a",
          label: "A",
          bodyMarkdown: "$|x-a|$ is the distance between $x$ and $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001563-b",
          label: "B",
          bodyMarkdown: "$|x-a|$ is always equal to $x-a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001563-c",
          label: "C",
          bodyMarkdown: "$|x|<a$ with $a>0$ gives two outer rays."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001563-a"]
      },
      hints: [
        "Use the C1 method from C1.3 Absolute values: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C1.3-H: Fill the split for $|2x-1|\\geq3$.",
      promptLatex: "|2x-1|\\geq3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015791",
            promptMarkdown: "First branch.",
            acceptedLatex: ["2x-1\\geq3"],
            hintMarkdown: "Use the right-hand outer inequality."
          },
          {
            id: "00000012-0000-4000-8000-000000015792",
            promptMarkdown: "Second branch.",
            acceptedLatex: ["2x-1\\leq-3"],
            hintMarkdown: "Use the left-hand outer inequality."
          }
        ]
      },
      hints: [
        "Use the C1 method from C1.3 Absolute values: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000157",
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
        "Use the C1 method from C1.3 Absolute values: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000158",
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
        "Use the C1 method from C1.3 Absolute values: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000158",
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
        "Use the C1 method from C1.3 Absolute values: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.3-C: Choose the correct absolute-value interpretation.",
      promptLatex: "|x-a|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001573-a",
          label: "A",
          bodyMarkdown: "$|x-a|$ is the distance between $x$ and $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001573-b",
          label: "B",
          bodyMarkdown: "$|x-a|$ is always equal to $x-a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001573-c",
          label: "C",
          bodyMarkdown: "$|x|<a$ with $a>0$ gives two outer rays."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001573-a"]
      },
      hints: [
        "Use the C1 method from C1.3 Absolute values: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C1.3-C: Fill the split for $|2x-1|\\geq3$.",
      promptLatex: "|2x-1|\\geq3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015891",
            promptMarkdown: "First branch.",
            acceptedLatex: ["2x-1\\geq3"],
            hintMarkdown: "Use the right-hand outer inequality."
          },
          {
            id: "00000012-0000-4000-8000-000000015892",
            promptMarkdown: "Second branch.",
            acceptedLatex: ["2x-1\\leq-3"],
            hintMarkdown: "Use the left-hand outer inequality."
          }
        ]
      },
      hints: [
        "Use the C1 method from C1.3 Absolute values: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000158",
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
        "Use the C1 method from C1.3 Absolute values: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000159",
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
        "Use the C1 method from C1.4 Functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000159",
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
        "Use the C1 method from C1.4 Functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.4-D: Choose the correct definition of a function.",
      promptLatex: "f:A\\to B",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001583-a",
          label: "A",
          bodyMarkdown:
            "A function assigns exactly one output to each input in its domain."
        },
        {
          id: "00000007-0000-4000-8000-000000001583-b",
          label: "B",
          bodyMarkdown:
            "A function can assign two outputs to one input if both outputs are real."
        },
        {
          id: "00000007-0000-4000-8000-000000001583-c",
          label: "C",
          bodyMarkdown: "The codomain must equal the range."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001583-a"]
      },
      hints: [
        "Use the C1 method from C1.4 Functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001584",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000159",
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
        "Use the C1 method from C1.4 Functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001585",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000159",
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
        "Use the C1 method from C1.4 Functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000160",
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
        "Use the C1 method from C1.4 Functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000160",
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
        "Use the C1 method from C1.4 Functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.4-C: Choose the correct definition of a function.",
      promptLatex: "f:A\\to B",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001593-a",
          label: "A",
          bodyMarkdown:
            "A function assigns exactly one output to each input in its domain."
        },
        {
          id: "00000007-0000-4000-8000-000000001593-b",
          label: "B",
          bodyMarkdown:
            "A function can assign two outputs to one input if both outputs are real."
        },
        {
          id: "00000007-0000-4000-8000-000000001593-c",
          label: "C",
          bodyMarkdown: "The codomain must equal the range."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001593-a"]
      },
      hints: [
        "Use the C1 method from C1.4 Functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001594",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000160",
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
        "Use the C1 method from C1.4 Functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001595",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000160",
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
        "Use the C1 method from C1.4 Functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000161",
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
        "Use the C1 method from C1.5 Polynomials and rational functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000161",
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
        "Use the C1 method from C1.5 Polynomials and rational functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.5-D: Choose the correct rational-function statement.",
      promptLatex: "\\frac{p(x)}{q(x)}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001603-a",
          label: "A",
          bodyMarkdown:
            "A rational function has the form $p(x)/q(x)$ with $q(x)\\neq0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001603-b",
          label: "B",
          bodyMarkdown:
            "A rational function allows the denominator to be zero at isolated points."
        },
        {
          id: "00000007-0000-4000-8000-000000001603-c",
          label: "C",
          bodyMarkdown: "Every function involving a square root is rational."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001603-a"]
      },
      hints: [
        "Use the C1 method from C1.5 Polynomials and rational functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001604",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000161",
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
        "Use the C1 method from C1.5 Polynomials and rational functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001605",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000161",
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
        "Use the C1 method from C1.5 Polynomials and rational functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000162",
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
        "Use the C1 method from C1.5 Polynomials and rational functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000162",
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
        "Use the C1 method from C1.5 Polynomials and rational functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.5-C: Choose the correct rational-function statement.",
      promptLatex: "\\frac{p(x)}{q(x)}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001613-a",
          label: "A",
          bodyMarkdown:
            "A rational function has the form $p(x)/q(x)$ with $q(x)\\neq0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001613-b",
          label: "B",
          bodyMarkdown:
            "A rational function allows the denominator to be zero at isolated points."
        },
        {
          id: "00000007-0000-4000-8000-000000001613-c",
          label: "C",
          bodyMarkdown: "Every function involving a square root is rational."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001613-a"]
      },
      hints: [
        "Use the C1 method from C1.5 Polynomials and rational functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001614",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000162",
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
        "Use the C1 method from C1.5 Polynomials and rational functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001615",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000162",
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
        "Use the C1 method from C1.5 Polynomials and rational functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000163",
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
        "Use the C1 method from C1.6 Trigonometric functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000163",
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
        "Use the C1 method from C1.6 Trigonometric functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.6-T: Choose the correct period statement.",
      promptLatex: "\\sin x,\\cos x,\\tan x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001623-a",
          label: "A",
          bodyMarkdown:
            "Sine and cosine have period $2\\pi$; tangent has period $\\pi$."
        },
        {
          id: "00000007-0000-4000-8000-000000001623-b",
          label: "B",
          bodyMarkdown: "Sine, cosine, and tangent all have period $2\\pi$."
        },
        {
          id: "00000007-0000-4000-8000-000000001623-c",
          label: "C",
          bodyMarkdown: "Tangent has period $2\\pi$ and cosine has period $\\pi$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001623-a"]
      },
      hints: [
        "Use the C1 method from C1.6 Trigonometric functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001624",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C1.6-T: Fill the identity simplification for $\\frac{1-\\cos^2x}{\\sin x}$.",
      promptLatex: "\\frac{1-\\cos^2x}{\\sin x}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000016391",
            promptMarkdown: "Replacement for $1-\\cos^2x$.",
            acceptedLatex: ["\\sin^2x"],
            hintMarkdown: "Use $\\sin^2x+\\cos^2x=1$."
          },
          {
            id: "00000012-0000-4000-8000-000000016392",
            promptMarkdown: "Simplified expression.",
            acceptedLatex: ["\\sin x"],
            hintMarkdown: "Cancel one factor of $\\sin x$ when $\\sin x\\neq0$."
          }
        ]
      },
      hints: [
        "Use the C1 method from C1.6 Trigonometric functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001625",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000163",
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
        "Use the C1 method from C1.6 Trigonometric functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000164",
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
        "Use the C1 method from C1.6 Trigonometric functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000164",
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
        "Use the C1 method from C1.6 Trigonometric functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.6-H: Choose the correct period statement.",
      promptLatex: "\\sin x,\\cos x,\\tan x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001633-a",
          label: "A",
          bodyMarkdown:
            "Sine and cosine have period $2\\pi$; tangent has period $\\pi$."
        },
        {
          id: "00000007-0000-4000-8000-000000001633-b",
          label: "B",
          bodyMarkdown: "Sine, cosine, and tangent all have period $2\\pi$."
        },
        {
          id: "00000007-0000-4000-8000-000000001633-c",
          label: "C",
          bodyMarkdown: "Tangent has period $2\\pi$ and cosine has period $\\pi$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001633-a"]
      },
      hints: [
        "Use the C1 method from C1.6 Trigonometric functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001634",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C1.6-H: Fill the identity simplification for $\\frac{1-\\cos^2x}{\\sin x}$.",
      promptLatex: "\\frac{1-\\cos^2x}{\\sin x}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000016491",
            promptMarkdown: "Replacement for $1-\\cos^2x$.",
            acceptedLatex: ["\\sin^2x"],
            hintMarkdown: "Use $\\sin^2x+\\cos^2x=1$."
          },
          {
            id: "00000012-0000-4000-8000-000000016492",
            promptMarkdown: "Simplified expression.",
            acceptedLatex: ["\\sin x"],
            hintMarkdown: "Cancel one factor of $\\sin x$ when $\\sin x\\neq0$."
          }
        ]
      },
      hints: [
        "Use the C1 method from C1.6 Trigonometric functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001635",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000164",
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
        "Use the C1 method from C1.6 Trigonometric functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000165",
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
        "Use the C1 method from C1.6 Trigonometric functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000165",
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
        "Use the C1 method from C1.6 Trigonometric functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.6-C: Choose the correct period statement.",
      promptLatex: "\\sin x,\\cos x,\\tan x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001643-a",
          label: "A",
          bodyMarkdown:
            "Sine and cosine have period $2\\pi$; tangent has period $\\pi$."
        },
        {
          id: "00000007-0000-4000-8000-000000001643-b",
          label: "B",
          bodyMarkdown: "Sine, cosine, and tangent all have period $2\\pi$."
        },
        {
          id: "00000007-0000-4000-8000-000000001643-c",
          label: "C",
          bodyMarkdown: "Tangent has period $2\\pi$ and cosine has period $\\pi$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001643-a"]
      },
      hints: [
        "Use the C1 method from C1.6 Trigonometric functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001644",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C1.6-C: Fill the identity simplification for $\\frac{1-\\cos^2x}{\\sin x}$.",
      promptLatex: "\\frac{1-\\cos^2x}{\\sin x}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000016591",
            promptMarkdown: "Replacement for $1-\\cos^2x$.",
            acceptedLatex: ["\\sin^2x"],
            hintMarkdown: "Use $\\sin^2x+\\cos^2x=1$."
          },
          {
            id: "00000012-0000-4000-8000-000000016592",
            promptMarkdown: "Simplified expression.",
            acceptedLatex: ["\\sin x"],
            hintMarkdown: "Cancel one factor of $\\sin x$ when $\\sin x\\neq0$."
          }
        ]
      },
      hints: [
        "Use the C1 method from C1.6 Trigonometric functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001645",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000165",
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
        "Use the C1 method from C1.6 Trigonometric functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000166",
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
        "Use the C1 method from C1.7 Elementary functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000166",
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
        "Use the C1 method from C1.7 Elementary functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.7-T: Choose the correct elementary-function description.",
      promptLatex: "\\text{elementary functions}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001653-a",
          label: "A",
          bodyMarkdown:
            "Elementary functions are built by finite combinations and compositions of the standard function library."
        },
        {
          id: "00000007-0000-4000-8000-000000001653-b",
          label: "B",
          bodyMarkdown: "Only polynomial functions are elementary."
        },
        {
          id: "00000007-0000-4000-8000-000000001653-c",
          label: "C",
          bodyMarkdown: "A quotient of polynomials is not elementary."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001653-a"]
      },
      hints: [
        "Use the C1 method from C1.7 Elementary functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001654",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000166",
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
        "Use the C1 method from C1.7 Elementary functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001655",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000166",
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
        "Use the C1 method from C1.7 Elementary functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000167",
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
        "Use the C1 method from C1.8 Implicitly defined functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000167",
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
        "Use the C1 method from C1.8 Implicitly defined functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.8-D: Choose the correct implicit-function statement.",
      promptLatex: "F(x,y)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001663-a",
          label: "A",
          bodyMarkdown:
            "An implicit relation may define local branches even when it is not one global function."
        },
        {
          id: "00000007-0000-4000-8000-000000001663-b",
          label: "B",
          bodyMarkdown: "Every equation $F(x,y)=0$ defines a single function $y=f(x)$."
        },
        {
          id: "00000007-0000-4000-8000-000000001663-c",
          label: "C",
          bodyMarkdown: "Implicit relations cannot be graphed."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001663-a"]
      },
      hints: [
        "Use the C1 method from C1.8 Implicitly defined functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001664",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000167",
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
        "Use the C1 method from C1.8 Implicitly defined functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001665",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000167",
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
        "Use the C1 method from C1.8 Implicitly defined functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001671",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000168",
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
        "Use the C1 method from C1.8 Implicitly defined functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001672",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000168",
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
        "Use the C1 method from C1.8 Implicitly defined functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001673",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.8-C: Choose the correct implicit-function statement.",
      promptLatex: "F(x,y)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001673-a",
          label: "A",
          bodyMarkdown:
            "An implicit relation may define local branches even when it is not one global function."
        },
        {
          id: "00000007-0000-4000-8000-000000001673-b",
          label: "B",
          bodyMarkdown: "Every equation $F(x,y)=0$ defines a single function $y=f(x)$."
        },
        {
          id: "00000007-0000-4000-8000-000000001673-c",
          label: "C",
          bodyMarkdown: "Implicit relations cannot be graphed."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001673-a"]
      },
      hints: [
        "Use the C1 method from C1.8 Implicitly defined functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001674",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000168",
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
        "Use the C1 method from C1.8 Implicitly defined functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001675",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000168",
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
        "Use the C1 method from C1.8 Implicitly defined functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001681",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000169",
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
        "Use the C1 method from C1.9 Continuous functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001682",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000169",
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
        "Use the C1 method from C1.9 Continuous functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001683",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.9-D: Choose the correct piecewise-continuity check.",
      promptLatex: "x=a",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001683-a",
          label: "A",
          bodyMarkdown:
            "A piecewise function is continuous at a join when the left limit, right limit, and function value agree."
        },
        {
          id: "00000007-0000-4000-8000-000000001683-b",
          label: "B",
          bodyMarkdown:
            "A piecewise function is continuous at every join automatically."
        },
        {
          id: "00000007-0000-4000-8000-000000001683-c",
          label: "C",
          bodyMarkdown: "Continuity requires only that the function value exists."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001683-a"]
      },
      hints: [
        "Use the C1 method from C1.9 Continuous functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001684",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C1.9-D: Fill the continuity condition at $x=1$ for the displayed piecewise function.",
      promptLatex: "f(x)=x^2\\ (x<1),\\quad f(x)=kx\\ (x\\geq1)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000016991",
            promptMarkdown: "Left-hand limit.",
            acceptedLatex: ["1"],
            hintMarkdown: "Evaluate the left rule $x^2$ at $1$."
          },
          {
            id: "00000012-0000-4000-8000-000000016992",
            promptMarkdown: "Condition on $k$.",
            acceptedLatex: ["k=1", "1"],
            hintMarkdown: "Set the right-hand value $k$ equal to the left limit."
          }
        ]
      },
      hints: [
        "Use the C1 method from C1.9 Continuous functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001685",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000169",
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
        "Use the C1 method from C1.9 Continuous functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001691",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000170",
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
        "Use the C1 method from C1.9 Continuous functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001692",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000170",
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
        "Use the C1 method from C1.9 Continuous functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001693",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C1.9-C: Choose the correct piecewise-continuity check.",
      promptLatex: "x=a",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001693-a",
          label: "A",
          bodyMarkdown:
            "A piecewise function is continuous at a join when the left limit, right limit, and function value agree."
        },
        {
          id: "00000007-0000-4000-8000-000000001693-b",
          label: "B",
          bodyMarkdown:
            "A piecewise function is continuous at every join automatically."
        },
        {
          id: "00000007-0000-4000-8000-000000001693-c",
          label: "C",
          bodyMarkdown: "Continuity requires only that the function value exists."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001693-a"]
      },
      hints: [
        "Use the C1 method from C1.9 Continuous functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001694",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C1.9-C: Fill the continuity condition at $x=1$ for the displayed piecewise function.",
      promptLatex: "f(x)=x^2\\ (x<1),\\quad f(x)=kx\\ (x\\geq1)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017091",
            promptMarkdown: "Left-hand limit.",
            acceptedLatex: ["1"],
            hintMarkdown: "Evaluate the left rule $x^2$ at $1$."
          },
          {
            id: "00000012-0000-4000-8000-000000017092",
            promptMarkdown: "Condition on $k$.",
            acceptedLatex: ["k=1", "1"],
            hintMarkdown: "Set the right-hand value $k$ equal to the left limit."
          }
        ]
      },
      hints: [
        "Use the C1 method from C1.9 Continuous functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001695",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000170",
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
        "Use the C1 method from C1.9 Continuous functions: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001701",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000171",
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
        "Use the C1 method from C1.10 Maple notes: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001702",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000171",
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
        "Use the C1 method from C1.10 Maple notes: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001703",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C1.10-A: Choose the correct Maple habit for C1.",
      promptLatex: "\\texttt{solve},\\ \\texttt{plot}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001703-a",
          label: "A",
          bodyMarkdown:
            "Maple output should be checked against domains, restrictions, and graph behaviour."
        },
        {
          id: "00000007-0000-4000-8000-000000001703-b",
          label: "B",
          bodyMarkdown: "Maple output replaces the need to state domain restrictions."
        },
        {
          id: "00000007-0000-4000-8000-000000001703-c",
          label: "C",
          bodyMarkdown: "Plotting is only useful after derivatives are introduced."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001703-a"]
      },
      hints: [
        "Use the C1 method from C1.10 Maple notes: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001711",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000172",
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
        "Use the C1 method from C1.P Problems for Chapter 1: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001712",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000172",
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
        "Use the C1 method from C1.P Problems for Chapter 1: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001713",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C1.P-Q: Choose the safest C1 exam habit.",
      promptLatex: "\\operatorname{Dom}(f)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001713-a",
          label: "A",
          bodyMarkdown:
            "Before using a formula in calculus, check the domain and any excluded points."
        },
        {
          id: "00000007-0000-4000-8000-000000001713-b",
          label: "B",
          bodyMarkdown:
            "After simplifying an expression, old domain restrictions can always be discarded."
        },
        {
          id: "00000007-0000-4000-8000-000000001713-c",
          label: "C",
          bodyMarkdown:
            "Continuity can be checked without knowing where a function is defined."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001713-a"]
      },
      hints: [
        "Use the C1 method from C1.P Problems for Chapter 1: check the domain first, then apply the algebra, graph, trig, or continuity rule.",
        "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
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
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000006",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000008",
      title: "C1 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000001511",
        "00000007-0000-4000-8000-000000001512",
        "00000007-0000-4000-8000-000000001513",
        "00000007-0000-4000-8000-000000001514",
        "00000007-0000-4000-8000-000000001515",
        "00000007-0000-4000-8000-000000001521"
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
      id: "00000014-0000-4000-8000-000000000028",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000008",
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
      id: "00000014-0000-4000-8000-000000000029",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000008",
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
      id: "00000010-0000-4000-8000-000000001511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001511",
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
      id: "00000010-0000-4000-8000-000000001512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001512",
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
      id: "00000010-0000-4000-8000-000000001513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001513",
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
      id: "00000010-0000-4000-8000-000000001514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001514",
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
      id: "00000010-0000-4000-8000-000000001515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001515",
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
      id: "00000010-0000-4000-8000-000000001521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001521",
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
      id: "00000010-0000-4000-8000-000000001522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001522",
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
      id: "00000010-0000-4000-8000-000000001523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001523",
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
      id: "00000010-0000-4000-8000-000000001524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001524",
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
      id: "00000010-0000-4000-8000-000000001525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001525",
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
      id: "00000010-0000-4000-8000-000000001531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001531",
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
      id: "00000010-0000-4000-8000-000000001532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001532",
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
      id: "00000010-0000-4000-8000-000000001533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001533",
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
      id: "00000010-0000-4000-8000-000000001534",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001534",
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
      id: "00000010-0000-4000-8000-000000001535",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001535",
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
      id: "00000010-0000-4000-8000-000000001541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001541",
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
      id: "00000010-0000-4000-8000-000000001542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001542",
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
      id: "00000010-0000-4000-8000-000000001543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001543",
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
      id: "00000010-0000-4000-8000-000000001544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001544",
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
      id: "00000010-0000-4000-8000-000000001545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001545",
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
      id: "00000010-0000-4000-8000-000000001551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001551",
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
      id: "00000010-0000-4000-8000-000000001552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001552",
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
      id: "00000010-0000-4000-8000-000000001553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001553",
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
      id: "00000010-0000-4000-8000-000000001554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001554",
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
      id: "00000010-0000-4000-8000-000000001555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001555",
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
      id: "00000010-0000-4000-8000-000000001561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001561",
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
      id: "00000010-0000-4000-8000-000000001562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001562",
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
      id: "00000010-0000-4000-8000-000000001563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001563",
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
      id: "00000010-0000-4000-8000-000000001564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001564",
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
      id: "00000010-0000-4000-8000-000000001565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001565",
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
      id: "00000010-0000-4000-8000-000000001571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001571",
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
      id: "00000010-0000-4000-8000-000000001572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001572",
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
      id: "00000010-0000-4000-8000-000000001573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001573",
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
      id: "00000010-0000-4000-8000-000000001574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001574",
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
      id: "00000010-0000-4000-8000-000000001575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001575",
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
      id: "00000010-0000-4000-8000-000000001581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001581",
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
      id: "00000010-0000-4000-8000-000000001582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001582",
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
      id: "00000010-0000-4000-8000-000000001583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001583",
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
      id: "00000010-0000-4000-8000-000000001584",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001584",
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
      id: "00000010-0000-4000-8000-000000001585",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001585",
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
      id: "00000010-0000-4000-8000-000000001591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001591",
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
      id: "00000010-0000-4000-8000-000000001592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001592",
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
      id: "00000010-0000-4000-8000-000000001593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001593",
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
      id: "00000010-0000-4000-8000-000000001594",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001594",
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
      id: "00000010-0000-4000-8000-000000001595",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001595",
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
      id: "00000010-0000-4000-8000-000000001601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001601",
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
      id: "00000010-0000-4000-8000-000000001602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001602",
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
      id: "00000010-0000-4000-8000-000000001603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001603",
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
      id: "00000010-0000-4000-8000-000000001604",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001604",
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
      id: "00000010-0000-4000-8000-000000001605",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001605",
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
      id: "00000010-0000-4000-8000-000000001611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001611",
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
      id: "00000010-0000-4000-8000-000000001612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001612",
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
      id: "00000010-0000-4000-8000-000000001613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001613",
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
      id: "00000010-0000-4000-8000-000000001614",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001614",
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
      id: "00000010-0000-4000-8000-000000001615",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001615",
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
      id: "00000010-0000-4000-8000-000000001621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001621",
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
      id: "00000010-0000-4000-8000-000000001622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001622",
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
      id: "00000010-0000-4000-8000-000000001623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001623",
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
      id: "00000010-0000-4000-8000-000000001624",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001624",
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
      id: "00000010-0000-4000-8000-000000001625",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001625",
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
      id: "00000010-0000-4000-8000-000000001631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001631",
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
      id: "00000010-0000-4000-8000-000000001632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001632",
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
      id: "00000010-0000-4000-8000-000000001633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001633",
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
      id: "00000010-0000-4000-8000-000000001634",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001634",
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
      id: "00000010-0000-4000-8000-000000001635",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001635",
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
      id: "00000010-0000-4000-8000-000000001641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001641",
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
      id: "00000010-0000-4000-8000-000000001642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001642",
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
      id: "00000010-0000-4000-8000-000000001643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001643",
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
      id: "00000010-0000-4000-8000-000000001644",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001644",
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
      id: "00000010-0000-4000-8000-000000001645",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001645",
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
      id: "00000010-0000-4000-8000-000000001651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001651",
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
      id: "00000010-0000-4000-8000-000000001652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001652",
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
      id: "00000010-0000-4000-8000-000000001653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001653",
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
      id: "00000010-0000-4000-8000-000000001654",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001654",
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
      id: "00000010-0000-4000-8000-000000001655",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001655",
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
      id: "00000010-0000-4000-8000-000000001661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001661",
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
      id: "00000010-0000-4000-8000-000000001662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001662",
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
      id: "00000010-0000-4000-8000-000000001663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001663",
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
      id: "00000010-0000-4000-8000-000000001664",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001664",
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
      id: "00000010-0000-4000-8000-000000001665",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001665",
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
      id: "00000010-0000-4000-8000-000000001671",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001671",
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
      id: "00000010-0000-4000-8000-000000001672",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001672",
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
      id: "00000010-0000-4000-8000-000000001673",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001673",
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
      id: "00000010-0000-4000-8000-000000001674",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001674",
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
      id: "00000010-0000-4000-8000-000000001675",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001675",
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
      id: "00000010-0000-4000-8000-000000001681",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001681",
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
      id: "00000010-0000-4000-8000-000000001682",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001682",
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
      id: "00000010-0000-4000-8000-000000001683",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001683",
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
      id: "00000010-0000-4000-8000-000000001684",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001684",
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
      id: "00000010-0000-4000-8000-000000001685",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001685",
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
      id: "00000010-0000-4000-8000-000000001691",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001691",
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
      id: "00000010-0000-4000-8000-000000001692",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001692",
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
      id: "00000010-0000-4000-8000-000000001693",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001693",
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
      id: "00000010-0000-4000-8000-000000001694",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001694",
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
      id: "00000010-0000-4000-8000-000000001695",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001695",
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
      id: "00000010-0000-4000-8000-000000001701",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001701",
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
      id: "00000010-0000-4000-8000-000000001702",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001702",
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
      id: "00000010-0000-4000-8000-000000001703",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001703",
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
      id: "00000010-0000-4000-8000-000000001711",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001711",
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
      id: "00000010-0000-4000-8000-000000001712",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001712",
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
      id: "00000010-0000-4000-8000-000000001713",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001713",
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
    id: "00000008-0000-4000-8000-000000000008",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c1-boss",
    title: "C1 Boss Fight: Sets, Inequalities and Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000008",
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
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000009"],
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
      leafKey: "C1.1-D#152",
      code: "C1.1-D",
      chapterCode: "C1",
      sectionCode: "C1.1",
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
      widgetKey: "active-recall",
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
      leafKey: "C1.1-C#153",
      code: "C1.1-C",
      chapterCode: "C1",
      sectionCode: "C1.1",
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
      widgetKey: "active-recall",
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
      leafKey: "C1.2-T#154",
      code: "C1.2-T",
      chapterCode: "C1",
      sectionCode: "C1.2",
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
        "free-form-latex",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001531",
        "00000007-0000-4000-8000-000000001532",
        "00000007-0000-4000-8000-000000001533",
        "00000007-0000-4000-8000-000000001535"
      ]
    },
    {
      leafKey: "C1.2-C#155",
      code: "C1.2-C",
      chapterCode: "C1",
      sectionCode: "C1.2",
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
        "free-form-latex",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001541",
        "00000007-0000-4000-8000-000000001542",
        "00000007-0000-4000-8000-000000001543",
        "00000007-0000-4000-8000-000000001545"
      ]
    },
    {
      leafKey: "C1.3-D#156",
      code: "C1.3-D",
      chapterCode: "C1",
      sectionCode: "C1.3",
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
      widgetKey: "function-inequality-refresher",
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
      leafKey: "C1.3-H#157",
      code: "C1.3-H",
      chapterCode: "C1",
      sectionCode: "C1.3",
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
      widgetKey: "function-inequality-refresher",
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
      leafKey: "C1.3-C#158",
      code: "C1.3-C",
      chapterCode: "C1",
      sectionCode: "C1.3",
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
      widgetKey: "function-inequality-refresher",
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
      leafKey: "C1.4-D#159",
      code: "C1.4-D",
      chapterCode: "C1",
      sectionCode: "C1.4",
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
      widgetKey: "function-inequality-refresher",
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
      leafKey: "C1.4-C#160",
      code: "C1.4-C",
      chapterCode: "C1",
      sectionCode: "C1.4",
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
        "free-form-latex",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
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
      leafKey: "C1.5-D#161",
      code: "C1.5-D",
      chapterCode: "C1",
      sectionCode: "C1.5",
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
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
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
      leafKey: "C1.5-C#162",
      code: "C1.5-C",
      chapterCode: "C1",
      sectionCode: "C1.5",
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
        "free-form-latex",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001611",
        "00000007-0000-4000-8000-000000001612",
        "00000007-0000-4000-8000-000000001613",
        "00000007-0000-4000-8000-000000001614",
        "00000007-0000-4000-8000-000000001615"
      ]
    },
    {
      leafKey: "C1.6-T#163",
      code: "C1.6-T",
      chapterCode: "C1",
      sectionCode: "C1.6",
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
        "free-form-latex",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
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
      leafKey: "C1.6-H#164",
      code: "C1.6-H",
      chapterCode: "C1",
      sectionCode: "C1.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001631",
        "00000007-0000-4000-8000-000000001632",
        "00000007-0000-4000-8000-000000001633",
        "00000007-0000-4000-8000-000000001634",
        "00000007-0000-4000-8000-000000001635"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001631",
        "00000007-0000-4000-8000-000000001632",
        "00000007-0000-4000-8000-000000001633",
        "00000007-0000-4000-8000-000000001635"
      ]
    },
    {
      leafKey: "C1.6-C#165",
      code: "C1.6-C",
      chapterCode: "C1",
      sectionCode: "C1.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001641",
        "00000007-0000-4000-8000-000000001642",
        "00000007-0000-4000-8000-000000001643",
        "00000007-0000-4000-8000-000000001644",
        "00000007-0000-4000-8000-000000001645"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001641",
        "00000007-0000-4000-8000-000000001642",
        "00000007-0000-4000-8000-000000001643",
        "00000007-0000-4000-8000-000000001645"
      ]
    },
    {
      leafKey: "C1.7-T#166",
      code: "C1.7-T",
      chapterCode: "C1",
      sectionCode: "C1.7",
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
        "free-form-latex",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001651",
        "00000007-0000-4000-8000-000000001652",
        "00000007-0000-4000-8000-000000001653",
        "00000007-0000-4000-8000-000000001654",
        "00000007-0000-4000-8000-000000001655"
      ]
    },
    {
      leafKey: "C1.8-D#167",
      code: "C1.8-D",
      chapterCode: "C1",
      sectionCode: "C1.8",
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
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001661",
        "00000007-0000-4000-8000-000000001662",
        "00000007-0000-4000-8000-000000001663",
        "00000007-0000-4000-8000-000000001664",
        "00000007-0000-4000-8000-000000001665"
      ]
    },
    {
      leafKey: "C1.8-C#168",
      code: "C1.8-C",
      chapterCode: "C1",
      sectionCode: "C1.8",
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
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001671",
        "00000007-0000-4000-8000-000000001672",
        "00000007-0000-4000-8000-000000001673",
        "00000007-0000-4000-8000-000000001674",
        "00000007-0000-4000-8000-000000001675"
      ]
    },
    {
      leafKey: "C1.9-D#169",
      code: "C1.9-D",
      chapterCode: "C1",
      sectionCode: "C1.9",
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
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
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
      leafKey: "C1.9-C#170",
      code: "C1.9-C",
      chapterCode: "C1",
      sectionCode: "C1.9",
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
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C1 manual authored exam-quality pass",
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
      leafKey: "C1.10-A#171",
      code: "C1.10-A",
      chapterCode: "C1",
      sectionCode: "C1.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001701",
        "00000007-0000-4000-8000-000000001702",
        "00000007-0000-4000-8000-000000001703"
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
        "00000007-0000-4000-8000-000000001701",
        "00000007-0000-4000-8000-000000001702",
        "00000007-0000-4000-8000-000000001703"
      ]
    },
    {
      leafKey: "C1.P-Q#172",
      code: "C1.P-Q",
      chapterCode: "C1",
      sectionCode: "C1.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001711",
        "00000007-0000-4000-8000-000000001712",
        "00000007-0000-4000-8000-000000001713"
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
        "00000007-0000-4000-8000-000000001711",
        "00000007-0000-4000-8000-000000001712",
        "00000007-0000-4000-8000-000000001713"
      ]
    }
  ]
};
