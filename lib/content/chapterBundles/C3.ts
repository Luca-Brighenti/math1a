import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000010",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C3",
    strand: "calculus",
    title: "Properties of Continuous Functions",
    order: 10,
    topicIds: ["00000002-0000-4000-8000-000000000010"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C3",
        note: "C3"
      }
    ],
    summary: "Full-course study track for Properties of Continuous Functions."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000010",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C3",
    strand: "calculus",
    course: "shared",
    title: "Properties of Continuous Functions",
    summary:
      "sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. prove or classify continuity of combined functions. continuity on open, closed, and half-open intervals.",
    order: 10,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000009"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000195",
      "00000003-0000-4000-8000-000000000196",
      "00000003-0000-4000-8000-000000000197",
      "00000003-0000-4000-8000-000000000198",
      "00000003-0000-4000-8000-000000000199",
      "00000003-0000-4000-8000-000000000200",
      "00000003-0000-4000-8000-000000000201",
      "00000003-0000-4000-8000-000000000202",
      "00000003-0000-4000-8000-000000000203"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C3",
        note: "C3"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.1-H",
      title:
        "Theorem/proposition family: sums, products, quotients, scalar multiples, and compositions of continuous funct...",
      order: 195,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001941",
        "00000007-0000-4000-8000-000000001942",
        "00000007-0000-4000-8000-000000001943",
        "00000007-0000-4000-8000-000000001944",
        "00000007-0000-4000-8000-000000001945"
      ],
      lessonMarkdown:
        "What this means:\nContinuity is stable under the main algebraic operations. If $f$ and $g$ are continuous at $a$, then\n\n$$f+g,\\qquad f-g,\\qquad fg$$\n\nare continuous at $a$. The quotient $f/g$ is continuous at $a$ when $g(a)\\ne0$. Composition has its own hypothesis: if $f$ is continuous at $a$ and $g$ is continuous at $f(a)$, then $g\\circ f$ is continuous at $a$.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000196",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.1-C",
      title: "Worked examples: prove or classify continuity of combined functions",
      order: 196,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001951",
        "00000007-0000-4000-8000-000000001952",
        "00000007-0000-4000-8000-000000001953",
        "00000007-0000-4000-8000-000000001954",
        "00000007-0000-4000-8000-000000001955"
      ],
      lessonMarkdown:
        "What this means:\nFor combined and piecewise functions, use the theorem when the function is built from known continuous pieces, but check joins separately. At a join point $a$, continuity requires\n\n$$\\lim_{x\\to a^-}f(x)=f(a)=\\lim_{x\\to a^+}f(x).$$\n\nThis is the common exam move for split functions.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000197",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.2-D",
      title: "Definitions: continuity on open, closed, and half-open intervals",
      order: 197,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001961",
        "00000007-0000-4000-8000-000000001962",
        "00000007-0000-4000-8000-000000001963",
        "00000007-0000-4000-8000-000000001964",
        "00000007-0000-4000-8000-000000001965"
      ],
      lessonMarkdown:
        "What this means:\nContinuity on an open interval means continuity at every point inside the interval. For a closed interval $[a,b]$, endpoints are checked one-sidedly:\n\n$$\\lim_{x\\to a^+}f(x)=f(a),\\qquad \\lim_{x\\to b^-}f(x)=f(b).$$\n\nThus $f$ is continuous on $[a,b]$ when it is continuous on $(a,b)$ and continuous from the correct side at both endpoints.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000198",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.2-C",
      title:
        "Worked examples: determine interval continuity for piecewise and restricted-domain functions",
      order: 198,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001971",
        "00000007-0000-4000-8000-000000001972",
        "00000007-0000-4000-8000-000000001973",
        "00000007-0000-4000-8000-000000001974",
        "00000007-0000-4000-8000-000000001975"
      ],
      lessonMarkdown:
        "What this means:\nInterval-continuity questions combine domain restrictions with join checks. If a formula is changed at one point, compute the limiting value from nearby points and choose the defined value to match it when possible.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000199",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.3-H",
      title: "Theorem: intermediate value theorem and existence of roots/solutions",
      order: 199,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001981",
        "00000007-0000-4000-8000-000000001982",
        "00000007-0000-4000-8000-000000001983",
        "00000007-0000-4000-8000-000000001984",
        "00000007-0000-4000-8000-000000001985"
      ],
      lessonMarkdown:
        "What this means:\nThe intermediate value theorem says that a continuous function on a closed interval takes every value between its endpoint values. Formally, if $f$ is continuous on $[a,b]$ and $z$ lies between $f(a)$ and $f(b)$, then\n\n$$\\exists c\\in[a,b]\\quad\\text{such that}\\quad f(c)=z.$$\n\nFor root-existence questions, set $z=0$ and look for opposite signs at the endpoints.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000200",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.3-C",
      title: "Worked examples: prove existence of solutions",
      order: 200,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001991",
        "00000007-0000-4000-8000-000000001992",
        "00000007-0000-4000-8000-000000001993",
        "00000007-0000-4000-8000-000000001994",
        "00000007-0000-4000-8000-000000001995"
      ],
      lessonMarkdown:
        "What this means:\nTo prove an equation has a solution, move all terms to one side and apply IVT to the new continuous function. The notes' model is\n\n$$F(x)=e^{2x}-\\sin x-4.$$\n\nIf $F$ changes sign on a closed interval, then the original equation has a solution inside that interval.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.4-H",
      title: "Theorem/corollary family: maximum-minimum theorem",
      order: 201,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002001",
        "00000007-0000-4000-8000-000000002002",
        "00000007-0000-4000-8000-000000002003",
        "00000007-0000-4000-8000-000000002004",
        "00000007-0000-4000-8000-000000002005"
      ],
      lessonMarkdown:
        "What this means:\nThe maximum-minimum theorem gives existence, not a recipe for finding the points. If $f$ is continuous on a closed interval $[a,b]$, then $f$ attains both an absolute minimum and an absolute maximum:\n\n$$\\exists c,d\\in[a,b]\\quad\\text{such that}\\quad f(c)\\le f(x)\\le f(d)\\quad\\text{for all }x\\in[a,b].$$\n\nA corollary is that every continuous function on a closed interval is bounded.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.4-C",
      title: "Worked examples: identify why hypotheses matter",
      order: 202,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002011",
        "00000007-0000-4000-8000-000000002012",
        "00000007-0000-4000-8000-000000002013",
        "00000007-0000-4000-8000-000000002014",
        "00000007-0000-4000-8000-000000002015"
      ],
      lessonMarkdown:
        "What this means:\nWorked extrema questions in C3 focus on whether the theorem guarantees existence and on simple cases where the graph is easy to read. Hypotheses matter: continuity alone on an open interval does not force a maximum or minimum to be attained.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.P-Q",
      title:
        "Practice categories: continuity combinations, interval continuity, IVT, maximum-minimum theorem",
      order: 203,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002021",
        "00000007-0000-4000-8000-000000002022",
        "00000007-0000-4000-8000-000000002023",
        "00000007-0000-4000-8000-000000002024",
        "00000007-0000-4000-8000-000000002025"
      ],
      lessonMarkdown:
        "What this means:\nC3 practice is theorem-driven. The reliable workflow is\n\n$$\\text{hypotheses}\\to\\text{theorem}\\to\\text{conclusion}.$$\n\nCheck continuity, interval type, endpoint values, and domain first. Then name the theorem: combination rule, interval-continuity definition, IVT, maximum-minimum theorem, or boundedness corollary. Only then write the guaranteed conclusion.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      inventoryCode: "C3.1-H",
      kind: "theorem",
      title: "C3.1 Combining Continuous Functions",
      bodyMarkdown:
        "What this means:\nContinuity is stable under the main algebraic operations. If $f$ and $g$ are continuous at $a$, then\n\n$$f+g,\\qquad f-g,\\qquad fg$$\n\nare continuous at $a$. The quotient $f/g$ is continuous at $a$ when $g(a)\\ne0$. Composition has its own hypothesis: if $f$ is continuous at $a$ and $g$ is continuous at $f(a)$, then $g\\circ f$ is continuous at $a$.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "f,g\\text{ continuous at }a\\Rightarrow f+g,\\ f-g,\\ fg\\text{ continuous at }a",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001941",
        "00000007-0000-4000-8000-000000001942",
        "00000007-0000-4000-8000-000000001943",
        "00000007-0000-4000-8000-000000001944",
        "00000007-0000-4000-8000-000000001945"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000196",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      inventoryCode: "C3.1-C",
      kind: "computation",
      title: "C3.1 Classifying Continuity of Combined Functions",
      bodyMarkdown:
        "What this means:\nFor combined and piecewise functions, use the theorem when the function is built from known continuous pieces, but check joins separately. At a join point $a$, continuity requires\n\n$$\\lim_{x\\to a^-}f(x)=f(a)=\\lim_{x\\to a^+}f(x).$$\n\nThis is the common exam move for split functions.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\lim_{x\\to0^-}f(x)=f(0)=\\lim_{x\\to0^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001951",
        "00000007-0000-4000-8000-000000001952",
        "00000007-0000-4000-8000-000000001953",
        "00000007-0000-4000-8000-000000001954",
        "00000007-0000-4000-8000-000000001955"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000197",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      inventoryCode: "C3.2-D",
      kind: "definition",
      title: "C3.2 Continuity on Open and Closed Intervals",
      bodyMarkdown:
        "What this means:\nContinuity on an open interval means continuity at every point inside the interval. For a closed interval $[a,b]$, endpoints are checked one-sidedly:\n\n$$\\lim_{x\\to a^+}f(x)=f(a),\\qquad \\lim_{x\\to b^-}f(x)=f(b).$$\n\nThus $f$ is continuous on $[a,b]$ when it is continuous on $(a,b)$ and continuous from the correct side at both endpoints.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\lim_{x\\to a^+}f(x)=f(a),\\qquad \\lim_{x\\to b^-}f(x)=f(b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000001961",
        "00000007-0000-4000-8000-000000001962",
        "00000007-0000-4000-8000-000000001963",
        "00000007-0000-4000-8000-000000001964",
        "00000007-0000-4000-8000-000000001965"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000198",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      inventoryCode: "C3.2-C",
      kind: "computation",
      title: "C3.2 Worked Interval Continuity Checks",
      bodyMarkdown:
        "What this means:\nInterval-continuity questions combine domain restrictions with join checks. If a formula is changed at one point, compute the limiting value from nearby points and choose the defined value to match it when possible.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{x^2-16}{x-4}=x+4\\quad(x\\ne4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001971",
        "00000007-0000-4000-8000-000000001972",
        "00000007-0000-4000-8000-000000001973",
        "00000007-0000-4000-8000-000000001974",
        "00000007-0000-4000-8000-000000001975"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000199",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      inventoryCode: "C3.3-H",
      kind: "theorem",
      title: "C3.3 Intermediate Value Theorem",
      bodyMarkdown:
        "What this means:\nThe intermediate value theorem says that a continuous function on a closed interval takes every value between its endpoint values. Formally, if $f$ is continuous on $[a,b]$ and $z$ lies between $f(a)$ and $f(b)$, then\n\n$$\\exists c\\in[a,b]\\quad\\text{such that}\\quad f(c)=z.$$\n\nFor root-existence questions, set $z=0$ and look for opposite signs at the endpoints.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "f\\text{ continuous on }[a,b],\\ z\\text{ between }f(a)\\text{ and }f(b)\\Rightarrow \\exists c\\in[a,b]:f(c)=z",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "continuity-ivt",
      questionIds: [
        "00000007-0000-4000-8000-000000001981",
        "00000007-0000-4000-8000-000000001982",
        "00000007-0000-4000-8000-000000001983",
        "00000007-0000-4000-8000-000000001984",
        "00000007-0000-4000-8000-000000001985"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000200",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      inventoryCode: "C3.3-C",
      kind: "computation",
      title: "C3.3 Existence and Location Examples",
      bodyMarkdown:
        "What this means:\nTo prove an equation has a solution, move all terms to one side and apply IVT to the new continuous function. The notes' model is\n\n$$F(x)=e^{2x}-\\sin x-4.$$\n\nIf $F$ changes sign on a closed interval, then the original equation has a solution inside that interval.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      bodyLatex: "F(x)=e^{2x}-\\sin x-4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "continuity-ivt",
      questionIds: [
        "00000007-0000-4000-8000-000000001991",
        "00000007-0000-4000-8000-000000001992",
        "00000007-0000-4000-8000-000000001993",
        "00000007-0000-4000-8000-000000001994",
        "00000007-0000-4000-8000-000000001995"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      inventoryCode: "C3.4-H",
      kind: "theorem",
      title: "C3.4 Maximum-Minimum Theorem and Boundedness",
      bodyMarkdown:
        "What this means:\nThe maximum-minimum theorem gives existence, not a recipe for finding the points. If $f$ is continuous on a closed interval $[a,b]$, then $f$ attains both an absolute minimum and an absolute maximum:\n\n$$\\exists c,d\\in[a,b]\\quad\\text{such that}\\quad f(c)\\le f(x)\\le f(d)\\quad\\text{for all }x\\in[a,b].$$\n\nA corollary is that every continuous function on a closed interval is bounded.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\exists c,d\\in[a,b]\\quad\\text{such that}\\quad f(c)\\le f(x)\\le f(d)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002001",
        "00000007-0000-4000-8000-000000002002",
        "00000007-0000-4000-8000-000000002003",
        "00000007-0000-4000-8000-000000002004",
        "00000007-0000-4000-8000-000000002005"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      inventoryCode: "C3.4-C",
      kind: "computation",
      title: "C3.4 Worked Extrema and Hypothesis Checks",
      bodyMarkdown:
        "What this means:\nWorked extrema questions in C3 focus on whether the theorem guarantees existence and on simple cases where the graph is easy to read. Hypotheses matter: continuity alone on an open interval does not force a maximum or minimum to be attained.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f(x)=x^2-10x+16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "continuity-ivt",
      questionIds: [
        "00000007-0000-4000-8000-000000002011",
        "00000007-0000-4000-8000-000000002012",
        "00000007-0000-4000-8000-000000002013",
        "00000007-0000-4000-8000-000000002014",
        "00000007-0000-4000-8000-000000002015"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      inventoryCode: "C3.P-Q",
      kind: "computation",
      title: "C3.P Chapter 3 Exam Practice Checklist",
      bodyMarkdown:
        "What this means:\nC3 practice is theorem-driven. The reliable workflow is\n\n$$\\text{hypotheses}\\to\\text{theorem}\\to\\text{conclusion}.$$\n\nCheck continuity, interval type, endpoint values, and domain first. Then name the theorem: combination rule, interval-continuity definition, IVT, maximum-minimum theorem, or boundedness corollary. Only then write the guaranteed conclusion.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\text{hypotheses}\\to\\text{theorem}\\to\\text{conclusion}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "continuity-ivt",
      questionIds: [
        "00000007-0000-4000-8000-000000002021",
        "00000007-0000-4000-8000-000000002022",
        "00000007-0000-4000-8000-000000002023",
        "00000007-0000-4000-8000-000000002024",
        "00000007-0000-4000-8000-000000002025"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      inventoryCode: "C3.1-H",
      title: "Prove a quotient is continuous",
      promptMarkdown:
        "Goal: Explain why $r(x)=\\frac{x^2+1}{x-2}$ is continuous at $x=1$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses.",
        "Write the formal anchor before calculating: $f\\text{ continuous at }a$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Both $x^2+1$ and $x-2$ are polynomials, so they are continuous at $1$.",
        "The denominator value is $1-2=-1$, which is non-zero.",
        "The quotient rule for continuous functions applies.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying IVT without continuity on a closed interval."
      ],
      conclusionMarkdown:
        "Therefore $r$ is continuous at $1$. The same argument would fail at $x=2$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000196",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      inventoryCode: "C3.1-C",
      title: "Match a piecewise join",
      promptMarkdown:
        "Goal: Let $f(x)=e^{ax+b}$ for $x\\ge0$ and $f(x)=\\cos x$ for $x<0$. Find the condition for continuity at $0$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: prove or classify continuity of combined functions.",
        "Write the formal anchor before calculating: $f\\text{ continuous at }a$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The left-hand limit is $\\lim_{x\\to0^-}\\cos x=1$.",
        "The value and right-hand limit are both $e^b$.",
        "Continuity at $0$ requires $e^b=1$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying IVT without continuity on a closed interval."
      ],
      conclusionMarkdown: "The condition is $b=0$. There is no restriction on $a$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000197",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      inventoryCode: "C3.2-D",
      title: "Check endpoint continuity",
      promptMarkdown:
        "Goal: State the endpoint condition at the left endpoint $a$ for continuity on $[a,b]$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: continuity on open, closed, and half-open intervals.",
        "Write the formal anchor before calculating: $f\\text{ continuous at }a$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "At the left endpoint, the interval only approaches from the right.",
        "Use the right-hand limit $x\\to a^+$.",
        "Compare that limit with the actual endpoint value $f(a)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying IVT without continuity on a closed interval."
      ],
      conclusionMarkdown: "The required condition is $\\lim_{x\\to a^+}f(x)=f(a)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000198",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      inventoryCode: "C3.2-C",
      title: "Choose a removable value",
      promptMarkdown:
        "Goal: Let $f(x)=\\frac{x^2-16}{x-4}$ for $x\\ne4$ and $f(4)=k$. Find $k$ so that $f$ is continuous everywhere. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: determine interval continuity for piecewise and restricted-domain functions.",
        "Write the formal anchor before calculating: $f\\text{ continuous at }a$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "For $x\\ne4$, factor and cancel: $\\frac{x^2-16}{x-4}=x+4$.",
        "The limit as $x\\to4$ is $8$.",
        "Continuity requires $f(4)=8$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying IVT without continuity on a closed interval."
      ],
      conclusionMarkdown: "Choose $k=8$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000199",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      inventoryCode: "C3.3-H",
      title: "Use IVT to guarantee a root",
      promptMarkdown:
        "Goal: Show that $f(x)=x^3-5x+3$ has a zero in $[0,1]$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: intermediate value theorem and existence of roots/solutions.",
        "Write the formal anchor before calculating: $f\\text{ continuous at }a$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The polynomial $f$ is continuous on $[0,1]$.",
        "Compute $f(0)=3$ and $f(1)=-1$.",
        "Since $0$ lies between $3$ and $-1$, IVT applies.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying IVT without continuity on a closed interval."
      ],
      conclusionMarkdown: "There is at least one $c\\in[0,1]$ with $f(c)=0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000200",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      inventoryCode: "C3.3-C",
      title: "Convert an equation into an IVT problem",
      promptMarkdown:
        "Goal: Show that $e^{2x}=\\sin x+4$ has a positive solution. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: prove existence of solutions; locate roots using sign changes and continuity.",
        "Write the formal anchor before calculating: $f\\text{ continuous at }a$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Define $F(x)=e^{2x}-\\sin x-4$.",
        "Compute $F(0)=-3$.",
        "Compute $F(\\pi/2)=e^{\\pi}-5$, which is positive.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying IVT without continuity on a closed interval."
      ],
      conclusionMarkdown:
        "By IVT, some $c\\in(0,\\pi/2)$ satisfies $F(c)=0$, so $e^{2c}=\\sin c+4$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      inventoryCode: "C3.4-H",
      title: "Check the theorem hypotheses",
      promptMarkdown:
        "Goal: Why does $f(x)=\\sin(e^x)+2\\ln(x)/(x-1)$ attain a maximum and minimum on $[2,4]$? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded.",
        "Write the formal anchor before calculating: $f\\text{ continuous at }a$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Each building block is continuous where it is defined.",
        "On $[2,4]$, the denominator $x-1$ is never zero and $\\ln x$ is defined.",
        "The interval $[2,4]$ is closed and bounded.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying IVT without continuity on a closed interval."
      ],
      conclusionMarkdown:
        "The maximum-minimum theorem guarantees both absolute extrema on $[2,4]$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      inventoryCode: "C3.4-C",
      title: "Find extrema from a parabola",
      promptMarkdown:
        "Goal: Find the absolute minimum and maximum values of $f(x)=x^2-10x+16$ on $[1,10]$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: identify why hypotheses matter; find guaranteed extrema.",
        "Write the formal anchor before calculating: $f\\text{ continuous at }a$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Rewrite $f(x)=(x-5)^2-9$, so the vertex is at $x=5$.",
        "The minimum value is $f(5)=-9$.",
        "Check endpoints: $f(1)=7$ and $f(10)=16$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying IVT without continuity on a closed interval."
      ],
      conclusionMarkdown:
        "The absolute minimum value is $-9$ and the absolute maximum value is $16$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      inventoryCode: "C3.P-Q",
      title: "Choose the theorem",
      promptMarkdown:
        "Goal: You know $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$. Which theorem proves a root exists? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: continuity combinations, interval continuity, IVT, maximum-minimum theorem.",
        "Write the formal anchor before calculating: $f\\text{ continuous at }a$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The interval is closed.",
        "The function is continuous on the interval.",
        "$0$ lies between the endpoint values.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Applying IVT without continuity on a closed interval."
      ],
      conclusionMarkdown:
        "Use IVT to conclude that some $c\\in[a,b]$ satisfies $f(c)=0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      inventoryCode: "C3.1-H",
      title: "Practice set: C3.1-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001941",
        "00000007-0000-4000-8000-000000001942",
        "00000007-0000-4000-8000-000000001943",
        "00000007-0000-4000-8000-000000001944",
        "00000007-0000-4000-8000-000000001945"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000196",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      inventoryCode: "C3.1-C",
      title: "Practice set: C3.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001951",
        "00000007-0000-4000-8000-000000001952",
        "00000007-0000-4000-8000-000000001953",
        "00000007-0000-4000-8000-000000001954",
        "00000007-0000-4000-8000-000000001955"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000197",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      inventoryCode: "C3.2-D",
      title: "Practice set: C3.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001961",
        "00000007-0000-4000-8000-000000001962",
        "00000007-0000-4000-8000-000000001963",
        "00000007-0000-4000-8000-000000001964",
        "00000007-0000-4000-8000-000000001965"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000198",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      inventoryCode: "C3.2-C",
      title: "Practice set: C3.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001971",
        "00000007-0000-4000-8000-000000001972",
        "00000007-0000-4000-8000-000000001973",
        "00000007-0000-4000-8000-000000001974",
        "00000007-0000-4000-8000-000000001975"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000199",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      inventoryCode: "C3.3-H",
      title: "Practice set: C3.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001981",
        "00000007-0000-4000-8000-000000001982",
        "00000007-0000-4000-8000-000000001983",
        "00000007-0000-4000-8000-000000001984",
        "00000007-0000-4000-8000-000000001985"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000200",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      inventoryCode: "C3.3-C",
      title: "Practice set: C3.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001991",
        "00000007-0000-4000-8000-000000001992",
        "00000007-0000-4000-8000-000000001993",
        "00000007-0000-4000-8000-000000001994",
        "00000007-0000-4000-8000-000000001995"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      inventoryCode: "C3.4-H",
      title: "Practice set: C3.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002001",
        "00000007-0000-4000-8000-000000002002",
        "00000007-0000-4000-8000-000000002003",
        "00000007-0000-4000-8000-000000002004",
        "00000007-0000-4000-8000-000000002005"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      inventoryCode: "C3.4-C",
      title: "Practice set: C3.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002011",
        "00000007-0000-4000-8000-000000002012",
        "00000007-0000-4000-8000-000000002013",
        "00000007-0000-4000-8000-000000002014",
        "00000007-0000-4000-8000-000000002015"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      inventoryCode: "C3.P-Q",
      title: "Practice set: C3.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000002021",
        "00000007-0000-4000-8000-000000002022",
        "00000007-0000-4000-8000-000000002023",
        "00000007-0000-4000-8000-000000002024",
        "00000007-0000-4000-8000-000000002025"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000001941",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C3.1-H: If $f$ and $g$ are continuous at $a$, type the extra condition needed for $f/g$ to be continuous at $a$.",
      promptLatex: "\\frac{f}{g}\\text{ continuous at }a",
      validation: {
        kind: "latex",
        acceptedLatex: ["g(a)\\ne0", "g(a)\\neq0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C3 method from C3.1 Combining continuous functions: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "The quotient rule for continuity requires the denominator value to be non-zero.",
      solutionLatex: "g(a)\\ne0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ],
      tags: ["C3", "C3.1", "theorem", "C3.1-H", "exam-style", "authored-c3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001942",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C3.1-H: Enter 1 if $r(x)=\\frac{x^2+1}{x-2}$ is continuous at $x=1$, and 0 otherwise.",
      promptLatex: "r(x)=\\frac{x^2+1}{x-2},\\quad x=1",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C3 method from C3.1 Combining continuous functions: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "The numerator and denominator are continuous, and the denominator is $-1$ at $x=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ],
      tags: ["C3", "C3.1", "theorem", "C3.1-H", "exam-style", "authored-c3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001943",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C3.1-H: Choose the correct composition-continuity condition.",
      promptLatex: "g\\circ f",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001943-a",
          label: "A",
          bodyMarkdown:
            "If $f$ is continuous at $a$ and $g$ is continuous at $f(a)$, then $g\\circ f$ is continuous at $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001943-b",
          label: "B",
          bodyMarkdown:
            "A composition is continuous whenever the outside function is continuous at $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001943-c",
          label: "C",
          bodyMarkdown:
            "A composition is continuous only when both functions are polynomials."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001943-a"]
      },
      hints: [
        "Use the C3 method from C3.1 Combining continuous functions: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "The output $f(a)$ becomes the input where the outside function must be continuous.",
      solutionLatex: "g\\text{ continuous at }f(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ],
      tags: ["C3", "C3.1", "theorem", "C3.1-H", "exam-style", "authored-c3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001944",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C3.1-H: Fill the join check for continuity at $0$ for the displayed piecewise function.",
      promptLatex: "f(x)=e^{ax+b}\\ (x\\ge0),\\quad f(x)=\\cos x\\ (x<0)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019591",
            promptMarkdown: "Left-hand limit at $0$.",
            acceptedLatex: ["1"],
            hintMarkdown: "The left-hand rule is $\\cos x$."
          },
          {
            id: "00000012-0000-4000-8000-000000019592",
            promptMarkdown: "Right-hand limit and value.",
            acceptedLatex: ["e^b", "e^{b}"],
            hintMarkdown: "The right-hand rule and value use $e^{ax+b}$ at $x=0$."
          },
          {
            id: "00000012-0000-4000-8000-000000019593",
            promptMarkdown: "Continuity condition.",
            acceptedLatex: ["b=0"],
            hintMarkdown: "Solve $e^b=1$."
          }
        ]
      },
      hints: [
        "Use the C3 method from C3.1 Combining continuous functions: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown: "Continuity requires $1=e^b$, so $b=0$; $a$ is unrestricted.",
      solutionLatex: "b=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ],
      tags: ["C3", "C3.1", "theorem", "C3.1-H", "exam-style", "authored-c3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001945",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C3.1-H: At a point $a$, type the condition that lets the quotient rule prove $\\tan x$ is continuous there.",
      promptLatex: "\\tan x=\\frac{\\sin x}{\\cos x}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cos a\\ne0", "\\cos a\\neq0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C3 method from C3.1 Combining continuous functions: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "Since $\\tan x=\\sin x/\\cos x$, the denominator must be non-zero.",
      solutionLatex: "\\cos a\\ne0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ],
      tags: ["C3", "C3.1", "theorem", "C3.1-H", "exam-style", "authored-c3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C3.1-C: If $f$ and $g$ are continuous at $a$, type the extra condition needed for $f/g$ to be continuous at $a$.",
      promptLatex: "\\frac{f}{g}\\text{ continuous at }a",
      validation: {
        kind: "latex",
        acceptedLatex: ["g(a)\\ne0", "g(a)\\neq0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C3 method from C3.1 Combining continuous functions: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "The quotient rule for continuity requires the denominator value to be non-zero.",
      solutionLatex: "g(a)\\ne0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ],
      tags: [
        "C3",
        "C3.1",
        "computation",
        "C3.1-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001952",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C3.1-C: Enter 1 if $r(x)=\\frac{x^2+1}{x-2}$ is continuous at $x=1$, and 0 otherwise.",
      promptLatex: "r(x)=\\frac{x^2+1}{x-2},\\quad x=1",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C3 method from C3.1 Combining continuous functions: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "The numerator and denominator are continuous, and the denominator is $-1$ at $x=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ],
      tags: [
        "C3",
        "C3.1",
        "computation",
        "C3.1-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001953",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C3.1-C: Choose the correct composition-continuity condition.",
      promptLatex: "g\\circ f",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001953-a",
          label: "A",
          bodyMarkdown:
            "If $f$ is continuous at $a$ and $g$ is continuous at $f(a)$, then $g\\circ f$ is continuous at $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001953-b",
          label: "B",
          bodyMarkdown:
            "A composition is continuous whenever the outside function is continuous at $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001953-c",
          label: "C",
          bodyMarkdown:
            "A composition is continuous only when both functions are polynomials."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001953-a"]
      },
      hints: [
        "Use the C3 method from C3.1 Combining continuous functions: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "The output $f(a)$ becomes the input where the outside function must be continuous.",
      solutionLatex: "g\\text{ continuous at }f(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ],
      tags: [
        "C3",
        "C3.1",
        "computation",
        "C3.1-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001954",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C3.1-C: Fill the join check for continuity at $0$ for the displayed piecewise function.",
      promptLatex: "f(x)=e^{ax+b}\\ (x\\ge0),\\quad f(x)=\\cos x\\ (x<0)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019691",
            promptMarkdown: "Left-hand limit at $0$.",
            acceptedLatex: ["1"],
            hintMarkdown: "The left-hand rule is $\\cos x$."
          },
          {
            id: "00000012-0000-4000-8000-000000019692",
            promptMarkdown: "Right-hand limit and value.",
            acceptedLatex: ["e^b", "e^{b}"],
            hintMarkdown: "The right-hand rule and value use $e^{ax+b}$ at $x=0$."
          },
          {
            id: "00000012-0000-4000-8000-000000019693",
            promptMarkdown: "Continuity condition.",
            acceptedLatex: ["b=0"],
            hintMarkdown: "Solve $e^b=1$."
          }
        ]
      },
      hints: [
        "Use the C3 method from C3.1 Combining continuous functions: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown: "Continuity requires $1=e^b$, so $b=0$; $a$ is unrestricted.",
      solutionLatex: "b=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ],
      tags: [
        "C3",
        "C3.1",
        "computation",
        "C3.1-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001955",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C3.1-C: At a point $a$, type the condition that lets the quotient rule prove $\\tan x$ is continuous there.",
      promptLatex: "\\tan x=\\frac{\\sin x}{\\cos x}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cos a\\ne0", "\\cos a\\neq0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C3 method from C3.1 Combining continuous functions: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "Since $\\tan x=\\sin x/\\cos x$, the denominator must be non-zero.",
      solutionLatex: "\\cos a\\ne0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ],
      tags: [
        "C3",
        "C3.1",
        "computation",
        "C3.1-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001961",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C3.2-D: Type the left-endpoint continuity condition for a function on $[a,b]$.",
      promptLatex: "[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim_{x\\to a^+}f(x)=f(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C3 method from C3.2 Continuity on intervals: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "At the left endpoint of a closed interval, approach from inside the interval.",
      solutionLatex: "\\lim_{x\\to a^+}f(x)=f(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ],
      tags: [
        "C3",
        "C3.2",
        "definition",
        "C3.2-D",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001962",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C3.2-D: Enter 1 if $f(x)=|x|$ is continuous at $0$, and 0 otherwise.",
      promptLatex: "f(x)=|x|,\\quad x=0",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C3 method from C3.2 Continuity on intervals: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown: "$|x|$ tends to $0$ from both sides and $f(0)=0$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ],
      tags: [
        "C3",
        "C3.2",
        "definition",
        "C3.2-D",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001963",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "C3.2-D: Choose the correct closed-interval continuity statement.",
      promptLatex: "[a,b]",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001963-a",
          label: "A",
          bodyMarkdown:
            "Continuity on $[a,b]$ means continuity on $(a,b)$ plus right-continuity at $a$ and left-continuity at $b$."
        },
        {
          id: "00000007-0000-4000-8000-000000001963-b",
          label: "B",
          bodyMarkdown: "Continuity on $[a,b]$ only checks the two endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000001963-c",
          label: "C",
          bodyMarkdown: "Continuity on $[a,b]$ uses two-sided limits at both endpoints."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001963-a"]
      },
      hints: [
        "Use the C3 method from C3.2 Continuity on intervals: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "Endpoint limits are one-sided because the interval contains points only on one side.",
      solutionLatex: "\\text{continuous on }(a,b)\\text{ and one-sided at endpoints}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ],
      tags: [
        "C3",
        "C3.2",
        "definition",
        "C3.2-D",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001964",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C3.2-D: Fill the removable-continuity check for $f(x)=\\frac{x^2-16}{x-4}$ with $f(4)=k$.",
      promptLatex: "f(x)=\\frac{x^2-16}{x-4}\\ (x\\ne4),\\quad f(4)=k",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019791",
            promptMarkdown: "Simplified nearby expression.",
            acceptedLatex: ["x+4"],
            hintMarkdown: "Factor $x^2-16$ and cancel $x-4$ for nearby $x$."
          },
          {
            id: "00000012-0000-4000-8000-000000019792",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["8"],
            hintMarkdown: "Evaluate the simplified expression at $x=4$."
          },
          {
            id: "00000012-0000-4000-8000-000000019793",
            promptMarkdown: "Required value of $k$.",
            acceptedLatex: ["k=8", "8"],
            hintMarkdown: "Set the defined value equal to the limiting value."
          }
        ]
      },
      hints: [
        "Use the C3 method from C3.2 Continuity on intervals: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "The removable discontinuity is filled by choosing $k$ equal to the limiting value $8$.",
      solutionLatex: "k=8",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ],
      tags: [
        "C3",
        "C3.2",
        "definition",
        "C3.2-D",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001965",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C3.2-D: Type the interval set on which $f(x)=\\frac1{x-2}$ is continuous.",
      promptLatex: "f(x)=\\frac1{x-2}",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-\\infty,2)\\cup(2,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C3 method from C3.2 Continuity on intervals: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "A rational function is continuous wherever its denominator is non-zero.",
      solutionLatex: "(-\\infty,2)\\cup(2,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ],
      tags: [
        "C3",
        "C3.2",
        "definition",
        "C3.2-D",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001971",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C3.2-C: Type the left-endpoint continuity condition for a function on $[a,b]$.",
      promptLatex: "[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim_{x\\to a^+}f(x)=f(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C3 method from C3.2 Continuity on intervals: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "At the left endpoint of a closed interval, approach from inside the interval.",
      solutionLatex: "\\lim_{x\\to a^+}f(x)=f(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ],
      tags: [
        "C3",
        "C3.2",
        "computation",
        "C3.2-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001972",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C3.2-C: Enter 1 if $f(x)=|x|$ is continuous at $0$, and 0 otherwise.",
      promptLatex: "f(x)=|x|,\\quad x=0",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C3 method from C3.2 Continuity on intervals: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown: "$|x|$ tends to $0$ from both sides and $f(0)=0$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ],
      tags: [
        "C3",
        "C3.2",
        "computation",
        "C3.2-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001973",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "C3.2-C: Choose the correct closed-interval continuity statement.",
      promptLatex: "[a,b]",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001973-a",
          label: "A",
          bodyMarkdown:
            "Continuity on $[a,b]$ means continuity on $(a,b)$ plus right-continuity at $a$ and left-continuity at $b$."
        },
        {
          id: "00000007-0000-4000-8000-000000001973-b",
          label: "B",
          bodyMarkdown: "Continuity on $[a,b]$ only checks the two endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000001973-c",
          label: "C",
          bodyMarkdown: "Continuity on $[a,b]$ uses two-sided limits at both endpoints."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001973-a"]
      },
      hints: [
        "Use the C3 method from C3.2 Continuity on intervals: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "Endpoint limits are one-sided because the interval contains points only on one side.",
      solutionLatex: "\\text{continuous on }(a,b)\\text{ and one-sided at endpoints}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ],
      tags: [
        "C3",
        "C3.2",
        "computation",
        "C3.2-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001974",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C3.2-C: Fill the removable-continuity check for $f(x)=\\frac{x^2-16}{x-4}$ with $f(4)=k$.",
      promptLatex: "f(x)=\\frac{x^2-16}{x-4}\\ (x\\ne4),\\quad f(4)=k",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019891",
            promptMarkdown: "Simplified nearby expression.",
            acceptedLatex: ["x+4"],
            hintMarkdown: "Factor $x^2-16$ and cancel $x-4$ for nearby $x$."
          },
          {
            id: "00000012-0000-4000-8000-000000019892",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["8"],
            hintMarkdown: "Evaluate the simplified expression at $x=4$."
          },
          {
            id: "00000012-0000-4000-8000-000000019893",
            promptMarkdown: "Required value of $k$.",
            acceptedLatex: ["k=8", "8"],
            hintMarkdown: "Set the defined value equal to the limiting value."
          }
        ]
      },
      hints: [
        "Use the C3 method from C3.2 Continuity on intervals: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "The removable discontinuity is filled by choosing $k$ equal to the limiting value $8$.",
      solutionLatex: "k=8",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ],
      tags: [
        "C3",
        "C3.2",
        "computation",
        "C3.2-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001975",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C3.2-C: Type the interval set on which $f(x)=\\frac1{x-2}$ is continuous.",
      promptLatex: "f(x)=\\frac1{x-2}",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-\\infty,2)\\cup(2,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C3 method from C3.2 Continuity on intervals: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "A rational function is continuous wherever its denominator is non-zero.",
      solutionLatex: "(-\\infty,2)\\cup(2,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ],
      tags: [
        "C3",
        "C3.2",
        "computation",
        "C3.2-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001981",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C3.3-H: Type the IVT conclusion when $z$ lies between $f(a)$ and $f(b)$.",
      promptLatex: "f\\text{ continuous on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\exists c\\in[a,b]:f(c)=z",
          "\\exists c\\in[a,b]\\text{ such that }f(c)=z"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C3 method from C3.3 Intermediate value theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "IVT guarantees at least one input in the closed interval where the function takes the intermediate value.",
      solutionLatex: "\\exists c\\in[a,b]:f(c)=z",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ],
      tags: ["C3", "C3.3", "theorem", "C3.3-H", "exam-style", "authored-c3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001982",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C3.3-H: Enter 1 if IVT proves $x^3-5x+3$ has a zero in $[0,1]$, and 0 otherwise.",
      promptLatex: "f(x)=x^3-5x+3,\\quad [0,1]",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C3 method from C3.3 Intermediate value theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown: "The polynomial is continuous, $f(0)=3$, and $f(1)=-1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ],
      tags: ["C3", "C3.3", "theorem", "C3.3-H", "exam-style", "authored-c3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001983",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C3.3-H: Choose the correct IVT hypothesis package.",
      promptLatex: "\\text{IVT}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001983-a",
          label: "A",
          bodyMarkdown:
            "The function must be continuous on a closed interval, and the target value must lie between the endpoint values."
        },
        {
          id: "00000007-0000-4000-8000-000000001983-b",
          label: "B",
          bodyMarkdown: "The function only needs to be defined at the endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000001983-c",
          label: "C",
          bodyMarkdown: "The target value must equal one of the endpoint values."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001983-a"]
      },
      hints: [
        "Use the C3 method from C3.3 Intermediate value theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "Continuity on the whole closed interval is the non-negotiable hypothesis.",
      solutionLatex:
        "f\\text{ continuous on }[a,b],\\ z\\text{ between }f(a)\\text{ and }f(b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ],
      tags: ["C3", "C3.3", "theorem", "C3.3-H", "exam-style", "authored-c3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001984",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C3.3-H: Fill the IVT setup for proving $e^x=2\\cos x$ has a positive solution.",
      promptLatex: "e^x=2\\cos x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019991",
            promptMarkdown: "Continuous function to test.",
            acceptedLatex: ["e^x-2\\cos x", "g(x)=e^x-2\\cos x"],
            hintMarkdown: "Move all terms to one side."
          },
          {
            id: "00000012-0000-4000-8000-000000019992",
            promptMarkdown: "Value at $0$.",
            acceptedLatex: ["-1"],
            hintMarkdown: "Evaluate $e^0-2\\cos0$."
          },
          {
            id: "00000012-0000-4000-8000-000000019993",
            promptMarkdown: "Value at $\\pi/2$.",
            acceptedLatex: ["e^{\\pi/2}", "e^{\\frac{\\pi}{2}}"],
            hintMarkdown: "Evaluate at $\\pi/2$, where $\\cos(\\pi/2)=0$."
          }
        ]
      },
      hints: [
        "Use the C3 method from C3.3 Intermediate value theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown: "The sign change on $[0,\\pi/2]$ gives a root by IVT.",
      solutionLatex: "g(0)=-1,\\quad g(\\pi/2)=e^{\\pi/2}>0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ],
      tags: ["C3", "C3.3", "theorem", "C3.3-H", "exam-style", "authored-c3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001985",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C3.3-H: For the fixed-point IVT argument with $g(x)=f(x)-x$, type the final conclusion.",
      promptLatex: "g(x)=f(x)-x",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(c)=c"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C3 method from C3.3 Intermediate value theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown: "A zero of $g$ means $f(c)-c=0$, so $f(c)=c$.",
      solutionLatex: "f(c)=c",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ],
      tags: ["C3", "C3.3", "theorem", "C3.3-H", "exam-style", "authored-c3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001991",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C3.3-C: Type the IVT conclusion when $z$ lies between $f(a)$ and $f(b)$.",
      promptLatex: "f\\text{ continuous on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\exists c\\in[a,b]:f(c)=z",
          "\\exists c\\in[a,b]\\text{ such that }f(c)=z"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C3 method from C3.3 Intermediate value theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "IVT guarantees at least one input in the closed interval where the function takes the intermediate value.",
      solutionLatex: "\\exists c\\in[a,b]:f(c)=z",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ],
      tags: [
        "C3",
        "C3.3",
        "computation",
        "C3.3-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001992",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C3.3-C: Enter 1 if IVT proves $x^3-5x+3$ has a zero in $[0,1]$, and 0 otherwise.",
      promptLatex: "f(x)=x^3-5x+3,\\quad [0,1]",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C3 method from C3.3 Intermediate value theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown: "The polynomial is continuous, $f(0)=3$, and $f(1)=-1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ],
      tags: [
        "C3",
        "C3.3",
        "computation",
        "C3.3-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001993",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C3.3-C: Choose the correct IVT hypothesis package.",
      promptLatex: "\\text{IVT}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001993-a",
          label: "A",
          bodyMarkdown:
            "The function must be continuous on a closed interval, and the target value must lie between the endpoint values."
        },
        {
          id: "00000007-0000-4000-8000-000000001993-b",
          label: "B",
          bodyMarkdown: "The function only needs to be defined at the endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000001993-c",
          label: "C",
          bodyMarkdown: "The target value must equal one of the endpoint values."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001993-a"]
      },
      hints: [
        "Use the C3 method from C3.3 Intermediate value theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "Continuity on the whole closed interval is the non-negotiable hypothesis.",
      solutionLatex:
        "f\\text{ continuous on }[a,b],\\ z\\text{ between }f(a)\\text{ and }f(b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ],
      tags: [
        "C3",
        "C3.3",
        "computation",
        "C3.3-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001994",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C3.3-C: Fill the IVT setup for proving $e^x=2\\cos x$ has a positive solution.",
      promptLatex: "e^x=2\\cos x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000020091",
            promptMarkdown: "Continuous function to test.",
            acceptedLatex: ["e^x-2\\cos x", "g(x)=e^x-2\\cos x"],
            hintMarkdown: "Move all terms to one side."
          },
          {
            id: "00000012-0000-4000-8000-000000020092",
            promptMarkdown: "Value at $0$.",
            acceptedLatex: ["-1"],
            hintMarkdown: "Evaluate $e^0-2\\cos0$."
          },
          {
            id: "00000012-0000-4000-8000-000000020093",
            promptMarkdown: "Value at $\\pi/2$.",
            acceptedLatex: ["e^{\\pi/2}", "e^{\\frac{\\pi}{2}}"],
            hintMarkdown: "Evaluate at $\\pi/2$, where $\\cos(\\pi/2)=0$."
          }
        ]
      },
      hints: [
        "Use the C3 method from C3.3 Intermediate value theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown: "The sign change on $[0,\\pi/2]$ gives a root by IVT.",
      solutionLatex: "g(0)=-1,\\quad g(\\pi/2)=e^{\\pi/2}>0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ],
      tags: [
        "C3",
        "C3.3",
        "computation",
        "C3.3-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001995",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C3.3-C: For the fixed-point IVT argument with $g(x)=f(x)-x$, type the final conclusion.",
      promptLatex: "g(x)=f(x)-x",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(c)=c"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C3 method from C3.3 Intermediate value theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown: "A zero of $g$ means $f(c)-c=0$, so $f(c)=c$.",
      solutionLatex: "f(c)=c",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ],
      tags: [
        "C3",
        "C3.3",
        "computation",
        "C3.3-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C3.4-H: Type the maximum-minimum theorem inequality conclusion.",
      promptLatex: "f\\text{ continuous on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(c)\\le f(x)\\le f(d)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C3 method from C3.4 Maximum-minimum theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "For all $x\\in[a,b]$, the attained minimum value is no larger than $f(x)$ and the attained maximum value is no smaller.",
      solutionLatex: "f(c)\\le f(x)\\le f(d)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ],
      tags: ["C3", "C3.4", "theorem", "C3.4-H", "exam-style", "authored-c3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C3.4-H: Enter the absolute minimum value of $f(x)=x^2-10x+16$ on $[1,10]$.",
      promptLatex: "f(x)=x^2-10x+16,\\quad [1,10]",
      validation: {
        kind: "numeric",
        expected: -9,
        tolerance: 0.001
      },
      hints: [
        "Use the C3 method from C3.4 Maximum-minimum theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown: "The vertex is at $x=5$ and $f(5)=-9$.",
      solutionLatex: "-9",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ],
      tags: ["C3", "C3.4", "theorem", "C3.4-H", "exam-style", "authored-c3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C3.4-H: Choose the maximum-minimum theorem statement.",
      promptLatex: "[a,b]",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002003-a",
          label: "A",
          bodyMarkdown:
            "A continuous function on a closed interval attains both an absolute maximum and an absolute minimum."
        },
        {
          id: "00000007-0000-4000-8000-000000002003-b",
          label: "B",
          bodyMarkdown:
            "A continuous function on any open interval attains both extrema."
        },
        {
          id: "00000007-0000-4000-8000-000000002003-c",
          label: "C",
          bodyMarkdown:
            "A function on a closed interval attains both extrema even if it is discontinuous."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002003-a"]
      },
      hints: [
        "Use the C3 method from C3.4 Maximum-minimum theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown: "Both continuity and closed-interval hypotheses are required.",
      solutionLatex: "\\text{continuous on a closed interval}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ],
      tags: ["C3", "C3.4", "theorem", "C3.4-H", "exam-style", "authored-c3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C3.4-H: Fill why $f(x)=x+1$ on $(0,1)$ does not attain a maximum.",
      promptLatex: "f(x)=x+1\\text{ on }(0,1)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000020191",
            promptMarkdown: "Least upper target value.",
            acceptedLatex: ["2"],
            hintMarkdown: "As $x\\to1^-$, $x+1$ approaches this value."
          },
          {
            id: "00000012-0000-4000-8000-000000020192",
            promptMarkdown: "Reason the maximum-minimum conclusion fails.",
            acceptedLatex: ["\\text{not attained}", "\\text{no maximum}"],
            hintMarkdown: "The endpoint $1$ is not in the interval."
          }
        ]
      },
      hints: [
        "Use the C3 method from C3.4 Maximum-minimum theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "The interval is open, so the maximum-minimum theorem does not apply.",
      solutionLatex: "2\\text{ is not attained on }(0,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ],
      tags: ["C3", "C3.4", "theorem", "C3.4-H", "exam-style", "authored-c3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C3.4-H: Enter the absolute maximum value of $f(x)=x^2-10x+16$ on $[1,10]$.",
      promptLatex: "f(x)=x^2-10x+16,\\quad [1,10]",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the C3 method from C3.4 Maximum-minimum theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "The endpoint values are $f(1)=7$ and $f(10)=16$, so the maximum value is $16$.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ],
      tags: ["C3", "C3.4", "theorem", "C3.4-H", "exam-style", "authored-c3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C3.4-C: Type the maximum-minimum theorem inequality conclusion.",
      promptLatex: "f\\text{ continuous on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(c)\\le f(x)\\le f(d)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C3 method from C3.4 Maximum-minimum theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "For all $x\\in[a,b]$, the attained minimum value is no larger than $f(x)$ and the attained maximum value is no smaller.",
      solutionLatex: "f(c)\\le f(x)\\le f(d)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ],
      tags: [
        "C3",
        "C3.4",
        "computation",
        "C3.4-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C3.4-C: Enter the absolute minimum value of $f(x)=x^2-10x+16$ on $[1,10]$.",
      promptLatex: "f(x)=x^2-10x+16,\\quad [1,10]",
      validation: {
        kind: "numeric",
        expected: -9,
        tolerance: 0.001
      },
      hints: [
        "Use the C3 method from C3.4 Maximum-minimum theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown: "The vertex is at $x=5$ and $f(5)=-9$.",
      solutionLatex: "-9",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ],
      tags: [
        "C3",
        "C3.4",
        "computation",
        "C3.4-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C3.4-C: Choose the maximum-minimum theorem statement.",
      promptLatex: "[a,b]",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002013-a",
          label: "A",
          bodyMarkdown:
            "A continuous function on a closed interval attains both an absolute maximum and an absolute minimum."
        },
        {
          id: "00000007-0000-4000-8000-000000002013-b",
          label: "B",
          bodyMarkdown:
            "A continuous function on any open interval attains both extrema."
        },
        {
          id: "00000007-0000-4000-8000-000000002013-c",
          label: "C",
          bodyMarkdown:
            "A function on a closed interval attains both extrema even if it is discontinuous."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002013-a"]
      },
      hints: [
        "Use the C3 method from C3.4 Maximum-minimum theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown: "Both continuity and closed-interval hypotheses are required.",
      solutionLatex: "\\text{continuous on a closed interval}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ],
      tags: [
        "C3",
        "C3.4",
        "computation",
        "C3.4-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C3.4-C: Fill why $f(x)=x+1$ on $(0,1)$ does not attain a maximum.",
      promptLatex: "f(x)=x+1\\text{ on }(0,1)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000020291",
            promptMarkdown: "Least upper target value.",
            acceptedLatex: ["2"],
            hintMarkdown: "As $x\\to1^-$, $x+1$ approaches this value."
          },
          {
            id: "00000012-0000-4000-8000-000000020292",
            promptMarkdown: "Reason the maximum-minimum conclusion fails.",
            acceptedLatex: ["\\text{not attained}", "\\text{no maximum}"],
            hintMarkdown: "The endpoint $1$ is not in the interval."
          }
        ]
      },
      hints: [
        "Use the C3 method from C3.4 Maximum-minimum theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "The interval is open, so the maximum-minimum theorem does not apply.",
      solutionLatex: "2\\text{ is not attained on }(0,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ],
      tags: [
        "C3",
        "C3.4",
        "computation",
        "C3.4-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C3.4-C: Enter the absolute maximum value of $f(x)=x^2-10x+16$ on $[1,10]$.",
      promptLatex: "f(x)=x^2-10x+16,\\quad [1,10]",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the C3 method from C3.4 Maximum-minimum theorem: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "The endpoint values are $f(1)=7$ and $f(10)=16$, so the maximum value is $16$.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ],
      tags: [
        "C3",
        "C3.4",
        "computation",
        "C3.4-C",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C3.P-Q: Type the C3 theorem-use checklist.",
      promptLatex: "C3\\text{ checklist}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{hypotheses}\\to\\text{theorem}\\to\\text{conclusion}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C3 method from C3.P Problems for Chapter 3: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "C3 questions are won by checking the theorem hypotheses before quoting the result.",
      solutionLatex: "\\text{hypotheses}\\to\\text{theorem}\\to\\text{conclusion}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ],
      tags: [
        "C3",
        "C3.P",
        "computation",
        "C3.P-Q",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C3.P-Q: Enter 1 if a continuous function with $f(1)=-1$ and $f(2)=1$ has a zero in $[1,2]$, and 0 otherwise.",
      promptLatex: "f(1)=-1,\\quad f(2)=1",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C3 method from C3.P Problems for Chapter 3: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "By IVT, $0$ lies between the endpoint values, so a zero exists.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ],
      tags: [
        "C3",
        "C3.P",
        "computation",
        "C3.P-Q",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C3.P-Q: Choose the correct theorem-selection habit.",
      promptLatex: "\\text{C3 theorem choice}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002023-a",
          label: "A",
          bodyMarkdown:
            "Use IVT for guaranteed intermediate values and maximum-minimum for guaranteed extrema."
        },
        {
          id: "00000007-0000-4000-8000-000000002023-b",
          label: "B",
          bodyMarkdown: "Use maximum-minimum theorem to prove every root exists."
        },
        {
          id: "00000007-0000-4000-8000-000000002023-c",
          label: "C",
          bodyMarkdown: "Use IVT to prove a maximum value is attained."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002023-a"]
      },
      hints: [
        "Use the C3 method from C3.P Problems for Chapter 3: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "Intermediate values and extrema are different conclusion types.",
      solutionLatex: "\\text{match theorem to conclusion}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ],
      tags: [
        "C3",
        "C3.P",
        "computation",
        "C3.P-Q",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C3.P-Q: Fill the root-existence theorem structure.",
      promptLatex: "f(a)<0<f(b)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000020391",
            promptMarkdown: "Hypothesis.",
            acceptedLatex: ["\\text{continuous on }[a,b]"],
            hintMarkdown: "State the interval-continuity hypothesis."
          },
          {
            id: "00000012-0000-4000-8000-000000020392",
            promptMarkdown: "Intermediate value.",
            acceptedLatex: ["0"],
            hintMarkdown: "The target value for a root."
          },
          {
            id: "00000012-0000-4000-8000-000000020393",
            promptMarkdown: "Conclusion.",
            acceptedLatex: ["f(c)=0"],
            hintMarkdown: "A zero means the function value is zero."
          }
        ]
      },
      hints: [
        "Use the C3 method from C3.P Problems for Chapter 3: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown: "Once the hypotheses are checked, IVT supplies the root.",
      solutionLatex: "\\exists c\\in[a,b]:f(c)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ],
      tags: [
        "C3",
        "C3.P",
        "computation",
        "C3.P-Q",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C3.P-Q: Type the boundedness conclusion for a continuous function on $[a,b]$.",
      promptLatex: "f\\text{ continuous on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: ["|f(x)|\\le M"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C3 method from C3.P Problems for Chapter 3: check continuity and interval hypotheses before naming the theorem.",
        "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
      ],
      solutionMarkdown:
        "The boundedness corollary follows from applying maximum-minimum to $|f|$.",
      solutionLatex: "|f(x)|\\le M",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ],
      tags: [
        "C3",
        "C3.P",
        "computation",
        "C3.P-Q",
        "exam-style",
        "authored-c3-practice"
      ],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000008",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C3",
      topicId: "00000002-0000-4000-8000-000000000010",
      title: "C3 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000001941",
        "00000007-0000-4000-8000-000000001942",
        "00000007-0000-4000-8000-000000001943",
        "00000007-0000-4000-8000-000000001944",
        "00000007-0000-4000-8000-000000001945",
        "00000007-0000-4000-8000-000000001951"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3",
          note: "C3"
        }
      ],
      tags: ["C3", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C3",
      topicId: "00000002-0000-4000-8000-000000000010",
      widgetKey: "continuity-ivt",
      title: "C3: Continuity Classifier and IVT Visualiser",
      promptMarkdown:
        "Use the continuity classifier and ivt visualiser to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3",
          note: "C3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C3",
      topicId: "00000002-0000-4000-8000-000000000010",
      widgetKey: "function-inequality-refresher",
      title: "C3: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3",
          note: "C3"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000001941",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001941",
      title: "C3.1-H C3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001942",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001942",
      title: "C3.1-H C3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001943",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001943",
      title: "C3.1-H C3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001944",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001944",
      title: "C3.1-H C3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001945",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001945",
      title: "C3.1-H C3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001951",
      title: "C3.1-C C3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001952",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001952",
      title: "C3.1-C C3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001953",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001953",
      title: "C3.1-C C3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001954",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001954",
      title: "C3.1-C C3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001955",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001955",
      title: "C3.1-C C3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001961",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001961",
      title: "C3.2-D C3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001962",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001962",
      title: "C3.2-D C3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001963",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001963",
      title: "C3.2-D C3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001964",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001964",
      title: "C3.2-D C3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001965",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001965",
      title: "C3.2-D C3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001971",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001971",
      title: "C3.2-C C3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001972",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001972",
      title: "C3.2-C C3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001973",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001973",
      title: "C3.2-C C3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001974",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001974",
      title: "C3.2-C C3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001975",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001975",
      title: "C3.2-C C3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001981",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001981",
      title: "C3.3-H C3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001982",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001982",
      title: "C3.3-H C3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001983",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001983",
      title: "C3.3-H C3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001984",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001984",
      title: "C3.3-H C3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001985",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001985",
      title: "C3.3-H C3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001991",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001991",
      title: "C3.3-C C3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001992",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001992",
      title: "C3.3-C C3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001993",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001993",
      title: "C3.3-C C3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001994",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001994",
      title: "C3.3-C C3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001995",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001995",
      title: "C3.3-C C3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002001",
      title: "C3.4-H C3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002002",
      title: "C3.4-H C3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002003",
      title: "C3.4-H C3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002004",
      title: "C3.4-H C3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002005",
      title: "C3.4-H C3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002011",
      title: "C3.4-C C3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002012",
      title: "C3.4-C C3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002013",
      title: "C3.4-C C3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002014",
      title: "C3.4-C C3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002015",
      title: "C3.4-C C3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002021",
      title: "C3.P-Q C3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002022",
      title: "C3.P-Q C3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002023",
      title: "C3.P-Q C3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002024",
      title: "C3.P-Q C3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002025",
      title: "C3.P-Q C3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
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
    id: "00000008-0000-4000-8000-000000000010",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c3-boss",
    title: "C3 Boss Fight: Properties of Continuous Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000010",
    questionIds: [
      "00000007-0000-4000-8000-000000001941",
      "00000007-0000-4000-8000-000000001942",
      "00000007-0000-4000-8000-000000001943",
      "00000007-0000-4000-8000-000000001945",
      "00000007-0000-4000-8000-000000001951",
      "00000007-0000-4000-8000-000000001952",
      "00000007-0000-4000-8000-000000001953",
      "00000007-0000-4000-8000-000000001955",
      "00000007-0000-4000-8000-000000001961",
      "00000007-0000-4000-8000-000000001962"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000011"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C3",
        note: "C3"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C3.1-H#195",
      code: "C3.1-H",
      chapterCode: "C3",
      sectionCode: "C3.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001941",
        "00000007-0000-4000-8000-000000001942",
        "00000007-0000-4000-8000-000000001943",
        "00000007-0000-4000-8000-000000001944",
        "00000007-0000-4000-8000-000000001945"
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
      authoredReview: "C3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001941",
        "00000007-0000-4000-8000-000000001942",
        "00000007-0000-4000-8000-000000001943",
        "00000007-0000-4000-8000-000000001945"
      ]
    },
    {
      leafKey: "C3.1-C#196",
      code: "C3.1-C",
      chapterCode: "C3",
      sectionCode: "C3.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001951",
        "00000007-0000-4000-8000-000000001952",
        "00000007-0000-4000-8000-000000001953",
        "00000007-0000-4000-8000-000000001954",
        "00000007-0000-4000-8000-000000001955"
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
      authoredReview: "C3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001951",
        "00000007-0000-4000-8000-000000001952",
        "00000007-0000-4000-8000-000000001953",
        "00000007-0000-4000-8000-000000001955"
      ]
    },
    {
      leafKey: "C3.2-D#197",
      code: "C3.2-D",
      chapterCode: "C3",
      sectionCode: "C3.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001961",
        "00000007-0000-4000-8000-000000001962",
        "00000007-0000-4000-8000-000000001963",
        "00000007-0000-4000-8000-000000001964",
        "00000007-0000-4000-8000-000000001965"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: true,
      authoredReview: "C3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001961",
        "00000007-0000-4000-8000-000000001962",
        "00000007-0000-4000-8000-000000001963",
        "00000007-0000-4000-8000-000000001965"
      ]
    },
    {
      leafKey: "C3.2-C#198",
      code: "C3.2-C",
      chapterCode: "C3",
      sectionCode: "C3.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001971",
        "00000007-0000-4000-8000-000000001972",
        "00000007-0000-4000-8000-000000001973",
        "00000007-0000-4000-8000-000000001974",
        "00000007-0000-4000-8000-000000001975"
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
      authoredReview: "C3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001971",
        "00000007-0000-4000-8000-000000001972",
        "00000007-0000-4000-8000-000000001973",
        "00000007-0000-4000-8000-000000001975"
      ]
    },
    {
      leafKey: "C3.3-H#199",
      code: "C3.3-H",
      chapterCode: "C3",
      sectionCode: "C3.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001981",
        "00000007-0000-4000-8000-000000001982",
        "00000007-0000-4000-8000-000000001983",
        "00000007-0000-4000-8000-000000001984",
        "00000007-0000-4000-8000-000000001985"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "continuity-ivt",
      authoredOverlay: true,
      authoredReview: "C3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001981",
        "00000007-0000-4000-8000-000000001982",
        "00000007-0000-4000-8000-000000001983",
        "00000007-0000-4000-8000-000000001985"
      ]
    },
    {
      leafKey: "C3.3-C#200",
      code: "C3.3-C",
      chapterCode: "C3",
      sectionCode: "C3.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001991",
        "00000007-0000-4000-8000-000000001992",
        "00000007-0000-4000-8000-000000001993",
        "00000007-0000-4000-8000-000000001994",
        "00000007-0000-4000-8000-000000001995"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "continuity-ivt",
      authoredOverlay: true,
      authoredReview: "C3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001991",
        "00000007-0000-4000-8000-000000001992",
        "00000007-0000-4000-8000-000000001993",
        "00000007-0000-4000-8000-000000001995"
      ]
    },
    {
      leafKey: "C3.4-H#201",
      code: "C3.4-H",
      chapterCode: "C3",
      sectionCode: "C3.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002001",
        "00000007-0000-4000-8000-000000002002",
        "00000007-0000-4000-8000-000000002003",
        "00000007-0000-4000-8000-000000002004",
        "00000007-0000-4000-8000-000000002005"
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
      authoredReview: "C3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002001",
        "00000007-0000-4000-8000-000000002002",
        "00000007-0000-4000-8000-000000002003",
        "00000007-0000-4000-8000-000000002005"
      ]
    },
    {
      leafKey: "C3.4-C#202",
      code: "C3.4-C",
      chapterCode: "C3",
      sectionCode: "C3.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002011",
        "00000007-0000-4000-8000-000000002012",
        "00000007-0000-4000-8000-000000002013",
        "00000007-0000-4000-8000-000000002014",
        "00000007-0000-4000-8000-000000002015"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "continuity-ivt",
      authoredOverlay: true,
      authoredReview: "C3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002011",
        "00000007-0000-4000-8000-000000002012",
        "00000007-0000-4000-8000-000000002013",
        "00000007-0000-4000-8000-000000002015"
      ]
    },
    {
      leafKey: "C3.P-Q#203",
      code: "C3.P-Q",
      chapterCode: "C3",
      sectionCode: "C3.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002021",
        "00000007-0000-4000-8000-000000002022",
        "00000007-0000-4000-8000-000000002023",
        "00000007-0000-4000-8000-000000002024",
        "00000007-0000-4000-8000-000000002025"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "continuity-ivt",
      authoredOverlay: true,
      authoredReview: "C3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002021",
        "00000007-0000-4000-8000-000000002022",
        "00000007-0000-4000-8000-000000002023",
        "00000007-0000-4000-8000-000000002025"
      ]
    }
  ]
};
