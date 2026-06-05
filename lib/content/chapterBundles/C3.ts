import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000008",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C3",
    strand: "calculus",
    title: "Properties of Continuous Functions",
    order: 8,
    topicIds: ["00000002-0000-4000-8000-000000000008"],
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
    id: "00000002-0000-4000-8000-000000000008",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C3",
    strand: "calculus",
    course: "shared",
    title: "Properties of Continuous Functions",
    summary:
      "sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. prove or classify continuity of combined functions. continuity on open, closed, and half-open intervals.",
    order: 8,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000007"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000188",
      "00000003-0000-4000-8000-000000000189",
      "00000003-0000-4000-8000-000000000190",
      "00000003-0000-4000-8000-000000000191",
      "00000003-0000-4000-8000-000000000192",
      "00000003-0000-4000-8000-000000000193",
      "00000003-0000-4000-8000-000000000194",
      "00000003-0000-4000-8000-000000000195",
      "00000003-0000-4000-8000-000000000196"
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
  subLessons: [
    {
      id: "00000016-0000-4000-8000-000000000064",
      chapterCode: "C3",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C3.1",
      title: "Combining continuous functions",
      summary:
        "sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses.",
      order: 1,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000188",
        "00000004-0000-4000-8000-000000000189"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000188",
        "00000005-0000-4000-8000-000000000189"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001871",
        "00000007-0000-4000-8000-000000001872",
        "00000007-0000-4000-8000-000000001873",
        "00000007-0000-4000-8000-000000001874",
        "00000007-0000-4000-8000-000000001875",
        "00000007-0000-4000-8000-000000001881",
        "00000007-0000-4000-8000-000000001882",
        "00000007-0000-4000-8000-000000001883",
        "00000007-0000-4000-8000-000000001884",
        "00000007-0000-4000-8000-000000001885"
      ],
      quickCheckCount: 10
    },
    {
      id: "00000016-0000-4000-8000-000000000065",
      chapterCode: "C3",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C3.2",
      title: "Continuity on intervals",
      summary: "continuity on open, closed, and half-open intervals.",
      order: 2,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000190",
        "00000004-0000-4000-8000-000000000191"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000190",
        "00000005-0000-4000-8000-000000000191"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001891",
        "00000007-0000-4000-8000-000000001892",
        "00000007-0000-4000-8000-000000001893",
        "00000007-0000-4000-8000-000000001894",
        "00000007-0000-4000-8000-000000001895",
        "00000007-0000-4000-8000-000000001901",
        "00000007-0000-4000-8000-000000001902",
        "00000007-0000-4000-8000-000000001903",
        "00000007-0000-4000-8000-000000001904",
        "00000007-0000-4000-8000-000000001905"
      ],
      quickCheckCount: 10
    },
    {
      id: "00000016-0000-4000-8000-000000000066",
      chapterCode: "C3",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C3.3",
      title: "Intermediate value theorem",
      summary: "intermediate value theorem and existence of roots/solutions.",
      order: 3,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000192",
        "00000004-0000-4000-8000-000000000193"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000192",
        "00000005-0000-4000-8000-000000000193"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001911",
        "00000007-0000-4000-8000-000000001912",
        "00000007-0000-4000-8000-000000001913",
        "00000007-0000-4000-8000-000000001914",
        "00000007-0000-4000-8000-000000001915",
        "00000007-0000-4000-8000-000000001921",
        "00000007-0000-4000-8000-000000001922",
        "00000007-0000-4000-8000-000000001923",
        "00000007-0000-4000-8000-000000001924",
        "00000007-0000-4000-8000-000000001925"
      ],
      quickCheckCount: 10
    },
    {
      id: "00000016-0000-4000-8000-000000000067",
      chapterCode: "C3",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C3.4",
      title: "Maximum-minimum theorem",
      summary:
        "maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded.",
      order: 4,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000194",
        "00000004-0000-4000-8000-000000000195"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000194",
        "00000005-0000-4000-8000-000000000195"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001931",
        "00000007-0000-4000-8000-000000001932",
        "00000007-0000-4000-8000-000000001933",
        "00000007-0000-4000-8000-000000001934",
        "00000007-0000-4000-8000-000000001935",
        "00000007-0000-4000-8000-000000001941",
        "00000007-0000-4000-8000-000000001942",
        "00000007-0000-4000-8000-000000001943",
        "00000007-0000-4000-8000-000000001944",
        "00000007-0000-4000-8000-000000001945"
      ],
      quickCheckCount: 10
    },
    {
      id: "00000016-0000-4000-8000-000000000068",
      chapterCode: "C3",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C3.P",
      title: "Problems for Chapter 3",
      summary:
        "continuity combinations, interval continuity, IVT, maximum-minimum theorem.",
      order: 5,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000196"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000196"],
      questionIds: [
        "00000007-0000-4000-8000-000000001951",
        "00000007-0000-4000-8000-000000001952",
        "00000007-0000-4000-8000-000000001953",
        "00000007-0000-4000-8000-000000001954",
        "00000007-0000-4000-8000-000000001955"
      ],
      quickCheckCount: 5
    }
  ],
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000188",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C3.1-H",
      title:
        "Theorem/proposition family: sums, products, quotients, scalar multiples, and compositions of continuous funct...",
      order: 188,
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
        "00000007-0000-4000-8000-000000001871",
        "00000007-0000-4000-8000-000000001872",
        "00000007-0000-4000-8000-000000001873",
        "00000007-0000-4000-8000-000000001874",
        "00000007-0000-4000-8000-000000001875"
      ],
      lessonMarkdown:
        "What this means:\nContinuity is a structural safety guarantee for a function.\n\nBuild a complex machine from certified, perfectly stable sub-components and the composite is guaranteed stable too. In the same way, add, subtract, or multiply two continuous functions and the result is automatically continuous.\n\n$$f+g,\\qquad f-g,\\qquad fg\\quad\\text{stay continuous}.$$\n\nThe one failure mode is a division-by-zero fracture — the quotient $f/g$ breaks wherever $g$ hits zero.\n\nIn a Maple-style terminal, define a composite by nesting the calls explicitly, such as `f(g(x))`.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000189",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C3.1-C",
      title: "Worked examples: prove or classify continuity of combined functions",
      order: 189,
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
        "00000007-0000-4000-8000-000000001881",
        "00000007-0000-4000-8000-000000001882",
        "00000007-0000-4000-8000-000000001883",
        "00000007-0000-4000-8000-000000001884",
        "00000007-0000-4000-8000-000000001885"
      ],
      lessonMarkdown:
        "What this means:\nFor combined and piecewise functions, use the theorem when the function is built from known continuous pieces, but check joins separately. At a join point $a$, continuity requires\n\n$$\\lim_{x\\to a^-}f(x)=f(a)=\\lim_{x\\to a^+}f(x).$$\n\nThis is the common exam move for split functions.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000190",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C3.2-D",
      title: "Definitions: continuity on open, closed, and half-open intervals",
      order: 190,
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
        "00000007-0000-4000-8000-000000001891",
        "00000007-0000-4000-8000-000000001892",
        "00000007-0000-4000-8000-000000001893",
        "00000007-0000-4000-8000-000000001894",
        "00000007-0000-4000-8000-000000001895"
      ],
      lessonMarkdown:
        "What this means:\nContinuity on a closed interval is not a single-joint check.\n\nIt is a structural safety audit of the entire bridge span from start to finish.\n\nEvery interior point must connect cleanly to its neighbours.\n\n$$\\lim_{x\\to a^+}f(x)=f(a),\\qquad \\lim_{x\\to b^-}f(x)=f(b).$$\n\nThe two endpoints are special — you can only audit them one-sidedly, from inside the span.\n\nIn a Maple-style terminal, mind the brackets — `[a, b]` is a closed interval that includes its endpoints, while `(a, b)` is open and excludes them.\n\nEngineers run this kind of audit when certifying that a manufactured steel beam has zero micro-fractures across its entire length before aerospace assembly.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C3.2-C",
      title:
        "Worked examples: determine interval continuity for piecewise and restricted-domain functions",
      order: 191,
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
        "00000007-0000-4000-8000-000000001901",
        "00000007-0000-4000-8000-000000001902",
        "00000007-0000-4000-8000-000000001903",
        "00000007-0000-4000-8000-000000001904",
        "00000007-0000-4000-8000-000000001905"
      ],
      lessonMarkdown:
        "What this means:\nInterval-continuity questions combine domain restrictions with join checks. If a formula is changed at one point, compute the limiting value from nearby points and choose the defined value to match it when possible.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C3.3-H",
      title: "Theorem: intermediate value theorem and existence of roots/solutions",
      order: 192,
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
        "00000007-0000-4000-8000-000000001911",
        "00000007-0000-4000-8000-000000001912",
        "00000007-0000-4000-8000-000000001913",
        "00000007-0000-4000-8000-000000001914",
        "00000007-0000-4000-8000-000000001915"
      ],
      lessonMarkdown:
        "What this means:\nThe Intermediate Value Theorem is the absolute law of no teleportation.\n\nA submarine diving from the surface down to -500 metres must pass through every depth in between; it cannot skip a single metre of the descent.\n\nA continuous signal that starts negative and ends positive is physically forced to crash through the zero-line at least once.\n\n$$f\\text{ continuous on }[a,b],\\ z\\text{ between }f(a)\\text{ and }f(b)\\ \\Rightarrow\\ \\exists c:\\ f(c)=z.$$\n\nIn a Maple-style terminal, locate that crossing with `fsolve(f(x) = 0, x)`, and you can restrict the search to a known bracket `[a, b]`.\n\nThis is the idea behind bracketing root-finders like the bisection method, which trap a solution by checking a sign change.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C3.3-C",
      title: "Worked examples: prove existence of solutions",
      order: 193,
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
        "00000007-0000-4000-8000-000000001921",
        "00000007-0000-4000-8000-000000001922",
        "00000007-0000-4000-8000-000000001923",
        "00000007-0000-4000-8000-000000001924",
        "00000007-0000-4000-8000-000000001925"
      ],
      lessonMarkdown:
        "What this means:\nTo prove an equation has a solution, move all terms to one side and apply IVT to the new continuous function. The notes' model is\n\n$$F(x)=e^{2x}-\\sin x-4.$$\n\nIf $F$ changes sign on a closed interval, then the original equation has a solution inside that interval.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C3.4-H",
      title: "Theorem/corollary family: maximum-minimum theorem",
      order: 194,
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
        "00000007-0000-4000-8000-000000001931",
        "00000007-0000-4000-8000-000000001932",
        "00000007-0000-4000-8000-000000001933",
        "00000007-0000-4000-8000-000000001934",
        "00000007-0000-4000-8000-000000001935"
      ],
      lessonMarkdown:
        "What this means:\nThe Maximum-Minimum Theorem is an engineering guarantee for worst-case scenarios.\n\nTrap a continuous, unbroken process inside a strict closed box — a closed interval.\n\nThe system is then guaranteed to hit a definitive maximum ceiling and a definitive minimum floor somewhere inside that box.\n\nIt cannot scale infinitely.\n\n$$\\exists c,d\\in[a,b]\\quad\\text{such that}\\quad f(c)\\le f(x)\\le f(d).$$\n\nIn a Maple-style terminal, start by evaluating the boundary conditions with explicit calls — `f(a)` and `f(b)` — before checking interior points.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C3.4-C",
      title: "Worked examples: identify why hypotheses matter",
      order: 195,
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
        "00000007-0000-4000-8000-000000001941",
        "00000007-0000-4000-8000-000000001942",
        "00000007-0000-4000-8000-000000001943",
        "00000007-0000-4000-8000-000000001944",
        "00000007-0000-4000-8000-000000001945"
      ],
      lessonMarkdown:
        "What this means:\nWorked extrema questions in C3 focus on whether the theorem guarantees existence and on simple cases where the graph is easy to read. Hypotheses matter: continuity alone on an open interval does not force a maximum or minimum to be attained.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000196",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C3.P-Q",
      title:
        "Practice categories: continuity combinations, interval continuity, IVT, maximum-minimum theorem",
      order: 196,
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
        "00000007-0000-4000-8000-000000001951",
        "00000007-0000-4000-8000-000000001952",
        "00000007-0000-4000-8000-000000001953",
        "00000007-0000-4000-8000-000000001954",
        "00000007-0000-4000-8000-000000001955"
      ],
      lessonMarkdown:
        "What this means:\nReal engineering requires you to synthesise these existence guarantees.\n\nThis capstone space is a complete system safety certification.\n\nUse the Intermediate Value Theorem to prove where a system crosses a critical threshold.\n\nUse the Maximum-Minimum Theorem to prove it never exceeds its maximum structural rating.\n\n$$\\text{hypotheses}\\to\\text{theorem}\\to\\text{conclusion}.$$\n\nCheck continuity and interval type first, name the theorem, then write the guaranteed conclusion.\n\nIn a Maple-style terminal, combine the function definition, `fsolve(f(x) = 0, x)`, and exact interval brackets `[a, b]` without tripping the parser.\n\nThis is how an engineer certifies the full operational safety envelope of a system before sign-off.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000188",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      inventoryCode: "C3.1-H",
      kind: "theorem",
      title: "C3.1 Combining Continuous Functions",
      bodyMarkdown:
        "What this means:\nContinuity is a structural safety guarantee for a function.\n\nBuild a complex machine from certified, perfectly stable sub-components and the composite is guaranteed stable too. In the same way, add, subtract, or multiply two continuous functions and the result is automatically continuous.\n\n$$f+g,\\qquad f-g,\\qquad fg\\quad\\text{stay continuous}.$$\n\nThe one failure mode is a division-by-zero fracture — the quotient $f/g$ breaks wherever $g$ hits zero.\n\nIn a Maple-style terminal, define a composite by nesting the calls explicitly, such as `f(g(x))`.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nIf every Lego brick is solid, anything you snap together from them is solid too. Continuous functions work the same way: if $f$ and $g$ are both unbroken (continuous) at a point $a$, then $f+g$, $f-g$, and $fg$ are automatically unbroken there as well. The one gotcha is division: $\\tfrac{f}{g}$ stays continuous EXCEPT where the bottom $g$ hits zero, since you can't divide by zero. So you almost never re-check from scratch; you just inspect the divisions.\n\nWhy this matters:\nThis lets you instantly declare big, messy formulas continuous without doing a limit calculation for every piece, just by checking where a denominator could vanish.",
      bodyLatex:
        "f,g\\text{ continuous at }a\\Rightarrow f+g,\\ f-g,\\ fg\\text{ continuous at }a",
      visualDirective:
        "Toggle the two component functions on the deck and watch the combined output track stay perfectly unbroken — until you switch on a divisor that dips through zero and fractures the curve.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c3-combining",
      questionIds: [
        "00000007-0000-4000-8000-000000001871",
        "00000007-0000-4000-8000-000000001872",
        "00000007-0000-4000-8000-000000001873",
        "00000007-0000-4000-8000-000000001874",
        "00000007-0000-4000-8000-000000001875"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000189",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      inventoryCode: "C3.1-C",
      kind: "computation",
      title: "C3.1 Classifying Continuity of Combined Functions",
      bodyMarkdown:
        "What this means:\nFor combined and piecewise functions, use the theorem when the function is built from known continuous pieces, but check joins separately. At a join point $a$, continuity requires\n\n$$\\lim_{x\\to a^-}f(x)=f(a)=\\lim_{x\\to a^+}f(x).$$\n\nThis is the common exam move for split functions.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nIf every Lego brick is solid, anything you snap together from them is solid too. Continuous functions work the same way: if $f$ and $g$ are both unbroken (continuous) at a point $a$, then $f+g$, $f-g$, and $fg$ are automatically unbroken there as well. The one gotcha is division: $\\tfrac{f}{g}$ stays continuous EXCEPT where the bottom $g$ hits zero, since you can't divide by zero. So you almost never re-check from scratch; you just inspect the divisions.\n\nWhy this matters:\nThis lets you instantly declare big, messy formulas continuous without doing a limit calculation for every piece, just by checking where a denominator could vanish.",
      bodyLatex: "\\lim_{x\\to0^-}f(x)=f(0)=\\lim_{x\\to0^+}f(x)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c3-combining",
      questionIds: [
        "00000007-0000-4000-8000-000000001881",
        "00000007-0000-4000-8000-000000001882",
        "00000007-0000-4000-8000-000000001883",
        "00000007-0000-4000-8000-000000001884",
        "00000007-0000-4000-8000-000000001885"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000190",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      inventoryCode: "C3.2-D",
      kind: "definition",
      title: "C3.2 Continuity on Open and Closed Intervals",
      bodyMarkdown:
        "What this means:\nContinuity on a closed interval is not a single-joint check.\n\nIt is a structural safety audit of the entire bridge span from start to finish.\n\nEvery interior point must connect cleanly to its neighbours.\n\n$$\\lim_{x\\to a^+}f(x)=f(a),\\qquad \\lim_{x\\to b^-}f(x)=f(b).$$\n\nThe two endpoints are special — you can only audit them one-sidedly, from inside the span.\n\nIn a Maple-style terminal, mind the brackets — `[a, b]` is a closed interval that includes its endpoints, while `(a, b)` is open and excludes them.\n\nEngineers run this kind of audit when certifying that a manufactured steel beam has zero micro-fractures across its entire length before aerospace assembly.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nChecking continuity at one point is like inspecting one weld; checking it on an interval is inspecting the whole bridge span end to end. Inside the interval, every point must connect smoothly to its neighbours. The two endpoints are special: you can only walk up to them from inside the span, so you check them one-sidedly, meaning $\\lim_{x\\to a^+}f(x)=f(a)$ at the left end and $\\lim_{x\\to b^-}f(x)=f(b)$ at the right. A closed interval $[a,b]$ includes both ends; an open one $(a,b)$ leaves them out.\n\nWhy this matters:\nWhole-interval continuity is the entry ticket for the big theorems coming next (intermediate value, max-min), which only work on an unbroken closed span.",
      bodyLatex: "\\lim_{x\\to a^+}f(x)=f(a),\\qquad \\lim_{x\\to b^-}f(x)=f(b)",
      visualDirective:
        "Sweep the scanner drone across the closed interval on the timeline. Notice how the telemetry confirms unbroken structural integrity at every single interior point, while explicitly locking onto the one-sided boundary walls at the exact start and end coordinates.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c3-interval-continuity",
      questionIds: [
        "00000007-0000-4000-8000-000000001891",
        "00000007-0000-4000-8000-000000001892",
        "00000007-0000-4000-8000-000000001893",
        "00000007-0000-4000-8000-000000001894",
        "00000007-0000-4000-8000-000000001895"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      inventoryCode: "C3.2-C",
      kind: "computation",
      title: "C3.2 Worked Interval Continuity Checks",
      bodyMarkdown:
        "What this means:\nInterval-continuity questions combine domain restrictions with join checks. If a formula is changed at one point, compute the limiting value from nearby points and choose the defined value to match it when possible.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nChecking continuity at one point is like inspecting one weld; checking it on an interval is inspecting the whole bridge span end to end. Inside the interval, every point must connect smoothly to its neighbours. The two endpoints are special: you can only walk up to them from inside the span, so you check them one-sidedly, meaning $\\lim_{x\\to a^+}f(x)=f(a)$ at the left end and $\\lim_{x\\to b^-}f(x)=f(b)$ at the right. A closed interval $[a,b]$ includes both ends; an open one $(a,b)$ leaves them out.\n\nWhy this matters:\nWhole-interval continuity is the entry ticket for the big theorems coming next (intermediate value, max-min), which only work on an unbroken closed span.",
      bodyLatex: "\\frac{x^2-16}{x-4}=x+4\\quad(x\\ne4)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c3-interval-continuity",
      questionIds: [
        "00000007-0000-4000-8000-000000001901",
        "00000007-0000-4000-8000-000000001902",
        "00000007-0000-4000-8000-000000001903",
        "00000007-0000-4000-8000-000000001904",
        "00000007-0000-4000-8000-000000001905"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      inventoryCode: "C3.3-H",
      kind: "theorem",
      title: "C3.3 Intermediate Value Theorem",
      bodyMarkdown:
        "What this means:\nThe Intermediate Value Theorem is the absolute law of no teleportation.\n\nA submarine diving from the surface down to -500 metres must pass through every depth in between; it cannot skip a single metre of the descent.\n\nA continuous signal that starts negative and ends positive is physically forced to crash through the zero-line at least once.\n\n$$f\\text{ continuous on }[a,b],\\ z\\text{ between }f(a)\\text{ and }f(b)\\ \\Rightarrow\\ \\exists c:\\ f(c)=z.$$\n\nIn a Maple-style terminal, locate that crossing with `fsolve(f(x) = 0, x)`, and you can restrict the search to a known bracket `[a, b]`.\n\nThis is the idea behind bracketing root-finders like the bisection method, which trap a solution by checking a sign change.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a submarine diving from the surface down to $-500$ metres: it physically cannot skip a depth, it must pass through every value in between. The Intermediate Value Theorem says the same for an unbroken (continuous) function on $[a,b]$. If it starts below some target height $z$ and ends above it, it is forced to actually hit $z$ at least once: there is a point $c$ with $f(c)=z$. The classic use: if $f$ starts negative and ends positive, it must cross zero somewhere.\n\nWhy this matters:\nThis is how you prove an equation HAS a solution in a range, even before you can find it, which is the basis of root-finders like bisection.",
      bodyLatex:
        "f\\text{ continuous on }[a,b],\\ z\\text{ between }f(a)\\text{ and }f(b)\\Rightarrow \\exists c\\in[a,b]:f(c)=z",
      visualDirective:
        "Drag the starting node and ending node to opposite sides of the target threshold line. Watch how the continuous function track is physically forced to intersect the target boundary — it cannot glitch or teleport across the gap.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c3-ivt",
      questionIds: [
        "00000007-0000-4000-8000-000000001911",
        "00000007-0000-4000-8000-000000001912",
        "00000007-0000-4000-8000-000000001913",
        "00000007-0000-4000-8000-000000001914",
        "00000007-0000-4000-8000-000000001915"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000193",
      inventoryCode: "C3.3-C",
      kind: "computation",
      title: "C3.3 Existence and Location Examples",
      bodyMarkdown:
        "What this means:\nTo prove an equation has a solution, move all terms to one side and apply IVT to the new continuous function. The notes' model is\n\n$$F(x)=e^{2x}-\\sin x-4.$$\n\nIf $F$ changes sign on a closed interval, then the original equation has a solution inside that interval.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a submarine diving from the surface down to $-500$ metres: it physically cannot skip a depth, it must pass through every value in between. The Intermediate Value Theorem says the same for an unbroken (continuous) function on $[a,b]$. If it starts below some target height $z$ and ends above it, it is forced to actually hit $z$ at least once: there is a point $c$ with $f(c)=z$. The classic use: if $f$ starts negative and ends positive, it must cross zero somewhere.\n\nWhy this matters:\nThis is how you prove an equation HAS a solution in a range, even before you can find it, which is the basis of root-finders like bisection.",
      bodyLatex: "F(x)=e^{2x}-\\sin x-4",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c3-ivt",
      questionIds: [
        "00000007-0000-4000-8000-000000001921",
        "00000007-0000-4000-8000-000000001922",
        "00000007-0000-4000-8000-000000001923",
        "00000007-0000-4000-8000-000000001924",
        "00000007-0000-4000-8000-000000001925"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000194",
      inventoryCode: "C3.4-H",
      kind: "theorem",
      title: "C3.4 Maximum-Minimum Theorem and Boundedness",
      bodyMarkdown:
        "What this means:\nThe Maximum-Minimum Theorem is an engineering guarantee for worst-case scenarios.\n\nTrap a continuous, unbroken process inside a strict closed box — a closed interval.\n\nThe system is then guaranteed to hit a definitive maximum ceiling and a definitive minimum floor somewhere inside that box.\n\nIt cannot scale infinitely.\n\n$$\\exists c,d\\in[a,b]\\quad\\text{such that}\\quad f(c)\\le f(x)\\le f(d).$$\n\nIn a Maple-style terminal, start by evaluating the boundary conditions with explicit calls — `f(a)` and `f(b)` — before checking interior points.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nTrap an unbroken process inside a sealed box and it can't run away to infinity; it must hit a highest point and a lowest point somewhere inside. That's the Maximum-Minimum Theorem: a continuous function on a CLOSED interval $[a,b]$ is guaranteed to reach an actual peak and an actual valley. Formally there exist points $c,d$ with $f(c)\\le f(x)\\le f(d)$ for every $x$ in the box. The closed interval matters: leave an end open and the peak could escape to the missing edge.\n\nWhy this matters:\nIt guarantees a true best-case and worst-case value exist, which is what every optimisation problem (cheapest cost, peak load) quietly relies on.",
      bodyLatex:
        "\\exists c,d\\in[a,b]\\quad\\text{such that}\\quad f(c)\\le f(x)\\le f(d)",
      visualDirective:
        "Manipulate the continuous curve inside the locked domain box. Notice how the HUD permanently pins a red marker to the absolute highest coordinate and a blue marker to the absolute lowest coordinate — the system is mathematically forced to hit these exact extremes.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c3-extreme-value",
      questionIds: [
        "00000007-0000-4000-8000-000000001931",
        "00000007-0000-4000-8000-000000001932",
        "00000007-0000-4000-8000-000000001933",
        "00000007-0000-4000-8000-000000001934",
        "00000007-0000-4000-8000-000000001935"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      inventoryCode: "C3.4-C",
      kind: "computation",
      title: "C3.4 Worked Extrema and Hypothesis Checks",
      bodyMarkdown:
        "What this means:\nWorked extrema questions in C3 focus on whether the theorem guarantees existence and on simple cases where the graph is easy to read. Hypotheses matter: continuity alone on an open interval does not force a maximum or minimum to be attained.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nTrap an unbroken process inside a sealed box and it can't run away to infinity; it must hit a highest point and a lowest point somewhere inside. That's the Maximum-Minimum Theorem: a continuous function on a CLOSED interval $[a,b]$ is guaranteed to reach an actual peak and an actual valley. Formally there exist points $c,d$ with $f(c)\\le f(x)\\le f(d)$ for every $x$ in the box. The closed interval matters: leave an end open and the peak could escape to the missing edge.\n\nWhy this matters:\nIt guarantees a true best-case and worst-case value exist, which is what every optimisation problem (cheapest cost, peak load) quietly relies on.",
      bodyLatex: "f(x)=x^2-10x+16",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c3-extreme-value",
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
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      inventoryCode: "C3.P-Q",
      kind: "computation",
      title: "C3.P Chapter 3 Exam Practice Checklist",
      bodyMarkdown:
        "What this means:\nReal engineering requires you to synthesise these existence guarantees.\n\nThis capstone space is a complete system safety certification.\n\nUse the Intermediate Value Theorem to prove where a system crosses a critical threshold.\n\nUse the Maximum-Minimum Theorem to prove it never exceeds its maximum structural rating.\n\n$$\\text{hypotheses}\\to\\text{theorem}\\to\\text{conclusion}.$$\n\nCheck continuity and interval type first, name the theorem, then write the guaranteed conclusion.\n\nIn a Maple-style terminal, combine the function definition, `fsolve(f(x) = 0, x)`, and exact interval brackets `[a, b]` without tripping the parser.\n\nThis is how an engineer certifies the full operational safety envelope of a system before sign-off.\n\nWhy this matters:\nContinuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.\n\nSmall example to anchor it:\nIf $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.\n\nCommon trap:\nApplying IVT without continuity on a closed interval.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f\\text{ continuous at }a$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is mixed practice covering the whole 'guarantee' chapter, where you don't compute a number so much as certify a fact. The recurring recipe is the same: check the hypotheses (is the function continuous? is the interval closed?), then name the right theorem, then state its guaranteed conclusion. Use the Intermediate Value Theorem when you need to show a crossing or a solution exists; use the Maximum-Minimum Theorem when you need to show a peak and valley exist. Hypotheses first, theorem second.\n\nWhy this matters:\nKnowing which theorem each problem is asking for is the whole game here, since each one only delivers its conclusion when its specific conditions are met.",
      bodyLatex: "\\text{hypotheses}\\to\\text{theorem}\\to\\text{conclusion}",
      visualDirective:
        "Use the master analysis console below. Synthesize your IVT threshold crossings and Extreme Value boundary markers to map the full operational safety envelope of the synthesized system.",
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
        "00000007-0000-4000-8000-000000001951",
        "00000007-0000-4000-8000-000000001952",
        "00000007-0000-4000-8000-000000001953",
        "00000007-0000-4000-8000-000000001954",
        "00000007-0000-4000-8000-000000001955"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000188",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      inventoryCode: "C3.1-H",
      title: "Prove a quotient is continuous",
      promptMarkdown: "Explain why $r(x)=\\frac{x^2+1}{x-2}$ is continuous at $x=1$.",
      stepsMarkdown: [
        "Both $x^2+1$ and $x-2$ are polynomials, so they are continuous at $1$.",
        "The denominator value is $1-2=-1$, which is non-zero.",
        "The quotient rule for continuous functions applies."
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
      id: "00000005-0000-4000-8000-000000000189",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      inventoryCode: "C3.1-C",
      title: "Match a piecewise join",
      promptMarkdown:
        "Let $f(x)=e^{ax+b}$ for $x\\ge0$ and $f(x)=\\cos x$ for $x<0$. Find the condition for continuity at $0$.",
      stepsMarkdown: [
        "The left-hand limit is $\\lim_{x\\to0^-}\\cos x=1$.",
        "The value and right-hand limit are both $e^b$.",
        "Continuity at $0$ requires $e^b=1$."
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
      id: "00000005-0000-4000-8000-000000000190",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      inventoryCode: "C3.2-D",
      title: "Check endpoint continuity",
      promptMarkdown:
        "State the endpoint condition at the left endpoint $a$ for continuity on $[a,b]$.",
      stepsMarkdown: [
        "At the left endpoint, the interval only approaches from the right.",
        "Use the right-hand limit $x\\to a^+$.",
        "Compare that limit with the actual endpoint value $f(a)$."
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
      id: "00000005-0000-4000-8000-000000000191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      inventoryCode: "C3.2-C",
      title: "Choose a removable value",
      promptMarkdown:
        "Let $f(x)=\\frac{x^2-16}{x-4}$ for $x\\ne4$ and $f(4)=k$. Find $k$ so that $f$ is continuous everywhere.",
      stepsMarkdown: [
        "For $x\\ne4$, factor and cancel: $\\frac{x^2-16}{x-4}=x+4$.",
        "The limit as $x\\to4$ is $8$.",
        "Continuity requires $f(4)=8$."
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
      id: "00000005-0000-4000-8000-000000000192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      inventoryCode: "C3.3-H",
      title: "Use IVT to guarantee a root",
      promptMarkdown: "Show that $f(x)=x^3-5x+3$ has a zero in $[0,1]$.",
      stepsMarkdown: [
        "The polynomial $f$ is continuous on $[0,1]$.",
        "Compute $f(0)=3$ and $f(1)=-1$.",
        "Since $0$ lies between $3$ and $-1$, IVT applies."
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
      id: "00000005-0000-4000-8000-000000000193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000193",
      inventoryCode: "C3.3-C",
      title: "Convert an equation into an IVT problem",
      promptMarkdown: "Show that $e^{2x}=\\sin x+4$ has a positive solution.",
      stepsMarkdown: [
        "Define $F(x)=e^{2x}-\\sin x-4$.",
        "Compute $F(0)=-3$.",
        "Compute $F(\\pi/2)=e^{\\pi}-5$, which is positive."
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
      id: "00000005-0000-4000-8000-000000000194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000194",
      inventoryCode: "C3.4-H",
      title: "Check the theorem hypotheses",
      promptMarkdown:
        "Why does $f(x)=\\sin(e^x)+2\\ln(x)/(x-1)$ attain a maximum and minimum on $[2,4]$?",
      stepsMarkdown: [
        "Each building block is continuous where it is defined.",
        "On $[2,4]$, the denominator $x-1$ is never zero and $\\ln x$ is defined.",
        "The interval $[2,4]$ is closed and bounded."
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
      id: "00000005-0000-4000-8000-000000000195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      inventoryCode: "C3.4-C",
      title: "Find extrema from a parabola",
      promptMarkdown:
        "Find the absolute minimum and maximum values of $f(x)=x^2-10x+16$ on $[1,10]$.",
      stepsMarkdown: [
        "Rewrite $f(x)=(x-5)^2-9$, so the vertex is at $x=5$.",
        "The minimum value is $f(5)=-9$.",
        "Check endpoints: $f(1)=7$ and $f(10)=16$."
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
      id: "00000005-0000-4000-8000-000000000196",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      inventoryCode: "C3.P-Q",
      title: "Choose the theorem",
      promptMarkdown:
        "You know $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$. Which theorem proves a root exists?",
      stepsMarkdown: [
        "The interval is closed.",
        "The function is continuous on the interval.",
        "$0$ lies between the endpoint values."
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
      id: "00000006-0000-4000-8000-000000000188",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      inventoryCode: "C3.1-H",
      title: "Practice set: C3.1-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001871",
        "00000007-0000-4000-8000-000000001872",
        "00000007-0000-4000-8000-000000001873",
        "00000007-0000-4000-8000-000000001874",
        "00000007-0000-4000-8000-000000001875"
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
      id: "00000006-0000-4000-8000-000000000189",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      inventoryCode: "C3.1-C",
      title: "Practice set: C3.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001881",
        "00000007-0000-4000-8000-000000001882",
        "00000007-0000-4000-8000-000000001883",
        "00000007-0000-4000-8000-000000001884",
        "00000007-0000-4000-8000-000000001885"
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
      id: "00000006-0000-4000-8000-000000000190",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      inventoryCode: "C3.2-D",
      title: "Practice set: C3.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001891",
        "00000007-0000-4000-8000-000000001892",
        "00000007-0000-4000-8000-000000001893",
        "00000007-0000-4000-8000-000000001894",
        "00000007-0000-4000-8000-000000001895"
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
      id: "00000006-0000-4000-8000-000000000191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      inventoryCode: "C3.2-C",
      title: "Practice set: C3.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001901",
        "00000007-0000-4000-8000-000000001902",
        "00000007-0000-4000-8000-000000001903",
        "00000007-0000-4000-8000-000000001904",
        "00000007-0000-4000-8000-000000001905"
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
      id: "00000006-0000-4000-8000-000000000192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      inventoryCode: "C3.3-H",
      title: "Practice set: C3.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001911",
        "00000007-0000-4000-8000-000000001912",
        "00000007-0000-4000-8000-000000001913",
        "00000007-0000-4000-8000-000000001914",
        "00000007-0000-4000-8000-000000001915"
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
      id: "00000006-0000-4000-8000-000000000193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000193",
      inventoryCode: "C3.3-C",
      title: "Practice set: C3.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001921",
        "00000007-0000-4000-8000-000000001922",
        "00000007-0000-4000-8000-000000001923",
        "00000007-0000-4000-8000-000000001924",
        "00000007-0000-4000-8000-000000001925"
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
      id: "00000006-0000-4000-8000-000000000194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000194",
      inventoryCode: "C3.4-H",
      title: "Practice set: C3.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001931",
        "00000007-0000-4000-8000-000000001932",
        "00000007-0000-4000-8000-000000001933",
        "00000007-0000-4000-8000-000000001934",
        "00000007-0000-4000-8000-000000001935"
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
      id: "00000006-0000-4000-8000-000000000195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      inventoryCode: "C3.4-C",
      title: "Practice set: C3.4-C",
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
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000196",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      inventoryCode: "C3.P-Q",
      title: "Practice set: C3.P-Q",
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
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000001871",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000188",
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
        "Before naming a theorem in C3.1 Combining continuous functions, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001872",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000188",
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
        "Before naming a theorem in C3.1 Combining continuous functions, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001873",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C3.1-H: Choose the correct composition-continuity condition.",
      promptLatex: "g\\circ f",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001873-a",
          label: "A",
          bodyMarkdown:
            "If $f$ is continuous at $a$ and $g$ is continuous at $f(a)$, then $g\\circ f$ is continuous at $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001873-b",
          label: "B",
          bodyMarkdown:
            "A composition is continuous whenever the outside function is continuous at $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001873-c",
          label: "C",
          bodyMarkdown:
            "A composition is continuous only when both functions are polynomials."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001873-a"]
      },
      hints: [
        "Before naming a theorem in C3.1 Combining continuous functions, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001874",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C3.1-H: Fill the join check for continuity at $0$ for the displayed piecewise function.",
      promptLatex: "f(x)=e^{ax+b}\\ (x\\ge0),\\quad f(x)=\\cos x\\ (x<0)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000018891",
            promptMarkdown: "Left-hand limit at $0$.",
            acceptedLatex: ["1"],
            hintMarkdown: "The left-hand rule is $\\cos x$."
          },
          {
            id: "00000012-0000-4000-8000-000000018892",
            promptMarkdown: "Right-hand limit and value.",
            acceptedLatex: ["e^b", "e^{b}"],
            hintMarkdown: "The right-hand rule and value use $e^{ax+b}$ at $x=0$."
          },
          {
            id: "00000012-0000-4000-8000-000000018893",
            promptMarkdown: "Continuity condition.",
            acceptedLatex: ["b=0"],
            hintMarkdown: "Solve $e^b=1$."
          }
        ]
      },
      hints: [
        "Before naming a theorem in C3.1 Combining continuous functions, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000188",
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
        "Before naming a theorem in C3.1 Combining continuous functions, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001881",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000189",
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
        "Before naming a theorem in C3.1 Combining continuous functions, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001882",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000189",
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
        "Before naming a theorem in C3.1 Combining continuous functions, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001883",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C3.1-C: Choose the correct composition-continuity condition.",
      promptLatex: "g\\circ f",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001883-a",
          label: "A",
          bodyMarkdown:
            "If $f$ is continuous at $a$ and $g$ is continuous at $f(a)$, then $g\\circ f$ is continuous at $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001883-b",
          label: "B",
          bodyMarkdown:
            "A composition is continuous whenever the outside function is continuous at $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000001883-c",
          label: "C",
          bodyMarkdown:
            "A composition is continuous only when both functions are polynomials."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001883-a"]
      },
      hints: [
        "Before naming a theorem in C3.1 Combining continuous functions, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001884",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C3.1-C: Fill the join check for continuity at $0$ for the displayed piecewise function.",
      promptLatex: "f(x)=e^{ax+b}\\ (x\\ge0),\\quad f(x)=\\cos x\\ (x<0)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000018991",
            promptMarkdown: "Left-hand limit at $0$.",
            acceptedLatex: ["1"],
            hintMarkdown: "The left-hand rule is $\\cos x$."
          },
          {
            id: "00000012-0000-4000-8000-000000018992",
            promptMarkdown: "Right-hand limit and value.",
            acceptedLatex: ["e^b", "e^{b}"],
            hintMarkdown: "The right-hand rule and value use $e^{ax+b}$ at $x=0$."
          },
          {
            id: "00000012-0000-4000-8000-000000018993",
            promptMarkdown: "Continuity condition.",
            acceptedLatex: ["b=0"],
            hintMarkdown: "Solve $e^b=1$."
          }
        ]
      },
      hints: [
        "Before naming a theorem in C3.1 Combining continuous functions, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001885",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000189",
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
        "Before naming a theorem in C3.1 Combining continuous functions, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001891",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000190",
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
        "Before naming a theorem in C3.2 Continuity on intervals, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001892",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000190",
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
        "Before naming a theorem in C3.2 Continuity on intervals, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001893",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "C3.2-D: Choose the correct closed-interval continuity statement.",
      promptLatex: "[a,b]",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001893-a",
          label: "A",
          bodyMarkdown:
            "Continuity on $[a,b]$ means continuity on $(a,b)$ plus right-continuity at $a$ and left-continuity at $b$."
        },
        {
          id: "00000007-0000-4000-8000-000000001893-b",
          label: "B",
          bodyMarkdown: "Continuity on $[a,b]$ only checks the two endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000001893-c",
          label: "C",
          bodyMarkdown: "Continuity on $[a,b]$ uses two-sided limits at both endpoints."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001893-a"]
      },
      hints: [
        "Before naming a theorem in C3.2 Continuity on intervals, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001894",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C3.2-D: Fill the removable-continuity check for $f(x)=\\frac{x^2-16}{x-4}$ with $f(4)=k$.",
      promptLatex: "f(x)=\\frac{x^2-16}{x-4}\\ (x\\ne4),\\quad f(4)=k",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019091",
            promptMarkdown: "Simplified nearby expression.",
            acceptedLatex: ["x+4"],
            hintMarkdown: "Factor $x^2-16$ and cancel $x-4$ for nearby $x$."
          },
          {
            id: "00000012-0000-4000-8000-000000019092",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["8"],
            hintMarkdown: "Evaluate the simplified expression at $x=4$."
          },
          {
            id: "00000012-0000-4000-8000-000000019093",
            promptMarkdown: "Required value of $k$.",
            acceptedLatex: ["k=8", "8"],
            hintMarkdown: "Set the defined value equal to the limiting value."
          }
        ]
      },
      hints: [
        "Before naming a theorem in C3.2 Continuity on intervals, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001895",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000190",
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
        "Before naming a theorem in C3.2 Continuity on intervals, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001901",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000191",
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
        "Before naming a theorem in C3.2 Continuity on intervals, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001902",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000191",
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
        "Before naming a theorem in C3.2 Continuity on intervals, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001903",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "C3.2-C: Choose the correct closed-interval continuity statement.",
      promptLatex: "[a,b]",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001903-a",
          label: "A",
          bodyMarkdown:
            "Continuity on $[a,b]$ means continuity on $(a,b)$ plus right-continuity at $a$ and left-continuity at $b$."
        },
        {
          id: "00000007-0000-4000-8000-000000001903-b",
          label: "B",
          bodyMarkdown: "Continuity on $[a,b]$ only checks the two endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000001903-c",
          label: "C",
          bodyMarkdown: "Continuity on $[a,b]$ uses two-sided limits at both endpoints."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001903-a"]
      },
      hints: [
        "Before naming a theorem in C3.2 Continuity on intervals, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001904",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C3.2-C: Fill the removable-continuity check for $f(x)=\\frac{x^2-16}{x-4}$ with $f(4)=k$.",
      promptLatex: "f(x)=\\frac{x^2-16}{x-4}\\ (x\\ne4),\\quad f(4)=k",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019191",
            promptMarkdown: "Simplified nearby expression.",
            acceptedLatex: ["x+4"],
            hintMarkdown: "Factor $x^2-16$ and cancel $x-4$ for nearby $x$."
          },
          {
            id: "00000012-0000-4000-8000-000000019192",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["8"],
            hintMarkdown: "Evaluate the simplified expression at $x=4$."
          },
          {
            id: "00000012-0000-4000-8000-000000019193",
            promptMarkdown: "Required value of $k$.",
            acceptedLatex: ["k=8", "8"],
            hintMarkdown: "Set the defined value equal to the limiting value."
          }
        ]
      },
      hints: [
        "Before naming a theorem in C3.2 Continuity on intervals, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001905",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000191",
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
        "Before naming a theorem in C3.2 Continuity on intervals, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001911",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000192",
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
        "Before naming a theorem in C3.3 Intermediate value theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001912",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000192",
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
        "Before naming a theorem in C3.3 Intermediate value theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001913",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C3.3-H: Choose the correct IVT hypothesis package.",
      promptLatex: "\\text{IVT}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001913-a",
          label: "A",
          bodyMarkdown:
            "The function must be continuous on a closed interval, and the target value must lie between the endpoint values."
        },
        {
          id: "00000007-0000-4000-8000-000000001913-b",
          label: "B",
          bodyMarkdown: "The function only needs to be defined at the endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000001913-c",
          label: "C",
          bodyMarkdown: "The target value must equal one of the endpoint values."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001913-a"]
      },
      hints: [
        "Before naming a theorem in C3.3 Intermediate value theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001914",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C3.3-H: Fill the IVT setup for proving $e^x=2\\cos x$ has a positive solution.",
      promptLatex: "e^x=2\\cos x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019291",
            promptMarkdown: "Continuous function to test.",
            acceptedLatex: ["e^x-2\\cos x", "g(x)=e^x-2\\cos x"],
            hintMarkdown: "Move all terms to one side."
          },
          {
            id: "00000012-0000-4000-8000-000000019292",
            promptMarkdown: "Value at $0$.",
            acceptedLatex: ["-1"],
            hintMarkdown: "Evaluate $e^0-2\\cos0$."
          },
          {
            id: "00000012-0000-4000-8000-000000019293",
            promptMarkdown: "Value at $\\pi/2$.",
            acceptedLatex: ["e^{\\pi/2}", "e^{\\frac{\\pi}{2}}"],
            hintMarkdown: "Evaluate at $\\pi/2$, where $\\cos(\\pi/2)=0$."
          }
        ]
      },
      hints: [
        "Before naming a theorem in C3.3 Intermediate value theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001915",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000192",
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
        "Before naming a theorem in C3.3 Intermediate value theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001921",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000193",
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
        "Before naming a theorem in C3.3 Intermediate value theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001922",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000193",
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
        "Before naming a theorem in C3.3 Intermediate value theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001923",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000193",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C3.3-C: Choose the correct IVT hypothesis package.",
      promptLatex: "\\text{IVT}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001923-a",
          label: "A",
          bodyMarkdown:
            "The function must be continuous on a closed interval, and the target value must lie between the endpoint values."
        },
        {
          id: "00000007-0000-4000-8000-000000001923-b",
          label: "B",
          bodyMarkdown: "The function only needs to be defined at the endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000001923-c",
          label: "C",
          bodyMarkdown: "The target value must equal one of the endpoint values."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001923-a"]
      },
      hints: [
        "Before naming a theorem in C3.3 Intermediate value theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001924",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000193",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C3.3-C: Fill the IVT setup for proving $e^x=2\\cos x$ has a positive solution.",
      promptLatex: "e^x=2\\cos x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019391",
            promptMarkdown: "Continuous function to test.",
            acceptedLatex: ["e^x-2\\cos x", "g(x)=e^x-2\\cos x"],
            hintMarkdown: "Move all terms to one side."
          },
          {
            id: "00000012-0000-4000-8000-000000019392",
            promptMarkdown: "Value at $0$.",
            acceptedLatex: ["-1"],
            hintMarkdown: "Evaluate $e^0-2\\cos0$."
          },
          {
            id: "00000012-0000-4000-8000-000000019393",
            promptMarkdown: "Value at $\\pi/2$.",
            acceptedLatex: ["e^{\\pi/2}", "e^{\\frac{\\pi}{2}}"],
            hintMarkdown: "Evaluate at $\\pi/2$, where $\\cos(\\pi/2)=0$."
          }
        ]
      },
      hints: [
        "Before naming a theorem in C3.3 Intermediate value theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001925",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000193",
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
        "Before naming a theorem in C3.3 Intermediate value theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001931",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000194",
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
        "Before naming a theorem in C3.4 Maximum-minimum theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000001932",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000194",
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
        "Before naming a theorem in C3.4 Maximum-minimum theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001933",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000194",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C3.4-H: Choose the maximum-minimum theorem statement.",
      promptLatex: "[a,b]",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001933-a",
          label: "A",
          bodyMarkdown:
            "A continuous function on a closed interval attains both an absolute maximum and an absolute minimum."
        },
        {
          id: "00000007-0000-4000-8000-000000001933-b",
          label: "B",
          bodyMarkdown:
            "A continuous function on any open interval attains both extrema."
        },
        {
          id: "00000007-0000-4000-8000-000000001933-c",
          label: "C",
          bodyMarkdown:
            "A function on a closed interval attains both extrema even if it is discontinuous."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001933-a"]
      },
      hints: [
        "Before naming a theorem in C3.4 Maximum-minimum theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001934",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000194",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C3.4-H: Fill why $f(x)=x+1$ on $(0,1)$ does not attain a maximum.",
      promptLatex: "f(x)=x+1\\text{ on }(0,1)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019491",
            promptMarkdown: "Least upper target value.",
            acceptedLatex: ["2"],
            hintMarkdown: "As $x\\to1^-$, $x+1$ approaches this value."
          },
          {
            id: "00000012-0000-4000-8000-000000019492",
            promptMarkdown: "Reason the maximum-minimum conclusion fails.",
            acceptedLatex: ["\\text{not attained}", "\\text{no maximum}"],
            hintMarkdown: "The endpoint $1$ is not in the interval."
          }
        ]
      },
      hints: [
        "Before naming a theorem in C3.4 Maximum-minimum theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001935",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000194",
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
        "Before naming a theorem in C3.4 Maximum-minimum theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001941",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000195",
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
        "Before naming a theorem in C3.4 Maximum-minimum theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000001942",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000195",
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
        "Before naming a theorem in C3.4 Maximum-minimum theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001943",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C3.4-C: Choose the maximum-minimum theorem statement.",
      promptLatex: "[a,b]",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001943-a",
          label: "A",
          bodyMarkdown:
            "A continuous function on a closed interval attains both an absolute maximum and an absolute minimum."
        },
        {
          id: "00000007-0000-4000-8000-000000001943-b",
          label: "B",
          bodyMarkdown:
            "A continuous function on any open interval attains both extrema."
        },
        {
          id: "00000007-0000-4000-8000-000000001943-c",
          label: "C",
          bodyMarkdown:
            "A function on a closed interval attains both extrema even if it is discontinuous."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001943-a"]
      },
      hints: [
        "Before naming a theorem in C3.4 Maximum-minimum theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001944",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C3.4-C: Fill why $f(x)=x+1$ on $(0,1)$ does not attain a maximum.",
      promptLatex: "f(x)=x+1\\text{ on }(0,1)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019591",
            promptMarkdown: "Least upper target value.",
            acceptedLatex: ["2"],
            hintMarkdown: "As $x\\to1^-$, $x+1$ approaches this value."
          },
          {
            id: "00000012-0000-4000-8000-000000019592",
            promptMarkdown: "Reason the maximum-minimum conclusion fails.",
            acceptedLatex: ["\\text{not attained}", "\\text{no maximum}"],
            hintMarkdown: "The endpoint $1$ is not in the interval."
          }
        ]
      },
      hints: [
        "Before naming a theorem in C3.4 Maximum-minimum theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001945",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000195",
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
        "Before naming a theorem in C3.4 Maximum-minimum theorem, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000196",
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
        "Before naming a theorem in C3.P Problems for Chapter 3, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001952",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000196",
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
        "Before naming a theorem in C3.P Problems for Chapter 3, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001953",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C3.P-Q: Choose the correct theorem-selection habit.",
      promptLatex: "\\text{C3 theorem choice}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001953-a",
          label: "A",
          bodyMarkdown:
            "Use IVT for guaranteed intermediate values and maximum-minimum for guaranteed extrema."
        },
        {
          id: "00000007-0000-4000-8000-000000001953-b",
          label: "B",
          bodyMarkdown: "Use maximum-minimum theorem to prove every root exists."
        },
        {
          id: "00000007-0000-4000-8000-000000001953-c",
          label: "C",
          bodyMarkdown: "Use IVT to prove a maximum value is attained."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001953-a"]
      },
      hints: [
        "Before naming a theorem in C3.P Problems for Chapter 3, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001954",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C3.P-Q: Fill the root-existence theorem structure.",
      promptLatex: "f(a)<0<f(b)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019691",
            promptMarkdown: "Hypothesis.",
            acceptedLatex: ["\\text{continuous on }[a,b]"],
            hintMarkdown: "State the interval-continuity hypothesis."
          },
          {
            id: "00000012-0000-4000-8000-000000019692",
            promptMarkdown: "Intermediate value.",
            acceptedLatex: ["0"],
            hintMarkdown: "The target value for a root."
          },
          {
            id: "00000012-0000-4000-8000-000000019693",
            promptMarkdown: "Conclusion.",
            acceptedLatex: ["f(c)=0"],
            hintMarkdown: "A zero means the function value is zero."
          }
        ]
      },
      hints: [
        "Before naming a theorem in C3.P Problems for Chapter 3, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001955",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000196",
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
        "Before naming a theorem in C3.P Problems for Chapter 3, check its hypotheses: is the function continuous, and is the interval the closed [a,b] the theorem requires?",
        "For a join point, test continuity directly - the left limit, the value, and the right limit must all agree.",
        "State the conclusion the verified theorem gives (IVT, EVT, or MVT), explicit about every precondition. Type interval and theorem statements in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000008",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C3",
      topicId: "00000002-0000-4000-8000-000000000008",
      title: "C3 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000001871",
        "00000007-0000-4000-8000-000000001872",
        "00000007-0000-4000-8000-000000001873",
        "00000007-0000-4000-8000-000000001874",
        "00000007-0000-4000-8000-000000001875",
        "00000007-0000-4000-8000-000000001881"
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
      id: "00000014-0000-4000-8000-000000000067",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C3",
      topicId: "00000002-0000-4000-8000-000000000008",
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
      id: "00000014-0000-4000-8000-000000000068",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C3",
      topicId: "00000002-0000-4000-8000-000000000008",
      widgetKey: "c3-combining",
      title: "C3: c3 combining",
      promptMarkdown:
        "Use the c3 combining to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000069",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C3",
      topicId: "00000002-0000-4000-8000-000000000008",
      widgetKey: "c3-interval-continuity",
      title: "C3: c3 interval continuity",
      promptMarkdown:
        "Use the c3 interval continuity to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000070",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C3",
      topicId: "00000002-0000-4000-8000-000000000008",
      widgetKey: "c3-ivt",
      title: "C3: c3 ivt",
      promptMarkdown:
        "Use the c3 ivt to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C3",
      topicId: "00000002-0000-4000-8000-000000000008",
      widgetKey: "c3-extreme-value",
      title: "C3: c3 extreme value",
      promptMarkdown:
        "Use the c3 extreme value to connect the visual model to the formal course technique.",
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
      id: "00000010-0000-4000-8000-000000001871",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001871",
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
      id: "00000010-0000-4000-8000-000000001872",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001872",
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
      id: "00000010-0000-4000-8000-000000001873",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001873",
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
      id: "00000010-0000-4000-8000-000000001874",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001874",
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
      id: "00000010-0000-4000-8000-000000001875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001875",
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
      id: "00000010-0000-4000-8000-000000001881",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001881",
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
      id: "00000010-0000-4000-8000-000000001882",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001882",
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
      id: "00000010-0000-4000-8000-000000001883",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001883",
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
      id: "00000010-0000-4000-8000-000000001884",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001884",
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
      id: "00000010-0000-4000-8000-000000001885",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001885",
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
      id: "00000010-0000-4000-8000-000000001891",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001891",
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
      id: "00000010-0000-4000-8000-000000001892",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001892",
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
      id: "00000010-0000-4000-8000-000000001893",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001893",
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
      id: "00000010-0000-4000-8000-000000001894",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001894",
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
      id: "00000010-0000-4000-8000-000000001895",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001895",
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
      id: "00000010-0000-4000-8000-000000001901",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001901",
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
      id: "00000010-0000-4000-8000-000000001902",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001902",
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
      id: "00000010-0000-4000-8000-000000001903",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001903",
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
      id: "00000010-0000-4000-8000-000000001904",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001904",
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
      id: "00000010-0000-4000-8000-000000001905",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001905",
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
      id: "00000010-0000-4000-8000-000000001911",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001911",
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
      id: "00000010-0000-4000-8000-000000001912",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001912",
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
      id: "00000010-0000-4000-8000-000000001913",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001913",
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
      id: "00000010-0000-4000-8000-000000001914",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001914",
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
      id: "00000010-0000-4000-8000-000000001915",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001915",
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
      id: "00000010-0000-4000-8000-000000001921",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001921",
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
      id: "00000010-0000-4000-8000-000000001922",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001922",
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
      id: "00000010-0000-4000-8000-000000001923",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001923",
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
      id: "00000010-0000-4000-8000-000000001924",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001924",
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
      id: "00000010-0000-4000-8000-000000001925",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001925",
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
      id: "00000010-0000-4000-8000-000000001931",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001931",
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
      id: "00000010-0000-4000-8000-000000001932",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001932",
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
      id: "00000010-0000-4000-8000-000000001933",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001933",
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
      id: "00000010-0000-4000-8000-000000001934",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001934",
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
      id: "00000010-0000-4000-8000-000000001935",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001935",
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
      id: "00000010-0000-4000-8000-000000001941",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001941",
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
      id: "00000010-0000-4000-8000-000000001942",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001942",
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
      id: "00000010-0000-4000-8000-000000001943",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001943",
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
      id: "00000010-0000-4000-8000-000000001944",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001944",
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
      id: "00000010-0000-4000-8000-000000001945",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001945",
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
      id: "00000010-0000-4000-8000-000000001951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001951",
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
      id: "00000010-0000-4000-8000-000000001952",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001952",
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
      id: "00000010-0000-4000-8000-000000001953",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001953",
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
      id: "00000010-0000-4000-8000-000000001954",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001954",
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
      id: "00000010-0000-4000-8000-000000001955",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001955",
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
    id: "00000008-0000-4000-8000-000000000008",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c3-boss",
    title: "C3 Boss Fight: Properties of Continuous Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000008",
    questionIds: [
      "00000007-0000-4000-8000-000000001871",
      "00000007-0000-4000-8000-000000001872",
      "00000007-0000-4000-8000-000000001873",
      "00000007-0000-4000-8000-000000001875",
      "00000007-0000-4000-8000-000000001881",
      "00000007-0000-4000-8000-000000001882",
      "00000007-0000-4000-8000-000000001883",
      "00000007-0000-4000-8000-000000001885",
      "00000007-0000-4000-8000-000000001891",
      "00000007-0000-4000-8000-000000001892"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000009"],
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
      leafKey: "C3.1-H#188",
      code: "C3.1-H",
      chapterCode: "C3",
      sectionCode: "C3.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001871",
        "00000007-0000-4000-8000-000000001872",
        "00000007-0000-4000-8000-000000001873",
        "00000007-0000-4000-8000-000000001874",
        "00000007-0000-4000-8000-000000001875"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c3-combining",
      authoredOverlay: true,
      authoredReview: "C3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001871",
        "00000007-0000-4000-8000-000000001872",
        "00000007-0000-4000-8000-000000001873",
        "00000007-0000-4000-8000-000000001875"
      ]
    },
    {
      leafKey: "C3.1-C#189",
      code: "C3.1-C",
      chapterCode: "C3",
      sectionCode: "C3.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001881",
        "00000007-0000-4000-8000-000000001882",
        "00000007-0000-4000-8000-000000001883",
        "00000007-0000-4000-8000-000000001884",
        "00000007-0000-4000-8000-000000001885"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c3-combining",
      authoredOverlay: true,
      authoredReview: "C3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001881",
        "00000007-0000-4000-8000-000000001882",
        "00000007-0000-4000-8000-000000001883",
        "00000007-0000-4000-8000-000000001885"
      ]
    },
    {
      leafKey: "C3.2-D#190",
      code: "C3.2-D",
      chapterCode: "C3",
      sectionCode: "C3.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001891",
        "00000007-0000-4000-8000-000000001892",
        "00000007-0000-4000-8000-000000001893",
        "00000007-0000-4000-8000-000000001894",
        "00000007-0000-4000-8000-000000001895"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c3-interval-continuity",
      authoredOverlay: true,
      authoredReview: "C3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001891",
        "00000007-0000-4000-8000-000000001892",
        "00000007-0000-4000-8000-000000001893",
        "00000007-0000-4000-8000-000000001895"
      ]
    },
    {
      leafKey: "C3.2-C#191",
      code: "C3.2-C",
      chapterCode: "C3",
      sectionCode: "C3.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001901",
        "00000007-0000-4000-8000-000000001902",
        "00000007-0000-4000-8000-000000001903",
        "00000007-0000-4000-8000-000000001904",
        "00000007-0000-4000-8000-000000001905"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c3-interval-continuity",
      authoredOverlay: true,
      authoredReview: "C3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001901",
        "00000007-0000-4000-8000-000000001902",
        "00000007-0000-4000-8000-000000001903",
        "00000007-0000-4000-8000-000000001905"
      ]
    },
    {
      leafKey: "C3.3-H#192",
      code: "C3.3-H",
      chapterCode: "C3",
      sectionCode: "C3.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001911",
        "00000007-0000-4000-8000-000000001912",
        "00000007-0000-4000-8000-000000001913",
        "00000007-0000-4000-8000-000000001914",
        "00000007-0000-4000-8000-000000001915"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c3-ivt",
      authoredOverlay: true,
      authoredReview: "C3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001911",
        "00000007-0000-4000-8000-000000001912",
        "00000007-0000-4000-8000-000000001913",
        "00000007-0000-4000-8000-000000001915"
      ]
    },
    {
      leafKey: "C3.3-C#193",
      code: "C3.3-C",
      chapterCode: "C3",
      sectionCode: "C3.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001921",
        "00000007-0000-4000-8000-000000001922",
        "00000007-0000-4000-8000-000000001923",
        "00000007-0000-4000-8000-000000001924",
        "00000007-0000-4000-8000-000000001925"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c3-ivt",
      authoredOverlay: true,
      authoredReview: "C3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001921",
        "00000007-0000-4000-8000-000000001922",
        "00000007-0000-4000-8000-000000001923",
        "00000007-0000-4000-8000-000000001925"
      ]
    },
    {
      leafKey: "C3.4-H#194",
      code: "C3.4-H",
      chapterCode: "C3",
      sectionCode: "C3.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001931",
        "00000007-0000-4000-8000-000000001932",
        "00000007-0000-4000-8000-000000001933",
        "00000007-0000-4000-8000-000000001934",
        "00000007-0000-4000-8000-000000001935"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "c3-extreme-value",
      authoredOverlay: true,
      authoredReview: "C3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001931",
        "00000007-0000-4000-8000-000000001932",
        "00000007-0000-4000-8000-000000001933",
        "00000007-0000-4000-8000-000000001935"
      ]
    },
    {
      leafKey: "C3.4-C#195",
      code: "C3.4-C",
      chapterCode: "C3",
      sectionCode: "C3.4",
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
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "c3-extreme-value",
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
      leafKey: "C3.P-Q#196",
      code: "C3.P-Q",
      chapterCode: "C3",
      sectionCode: "C3.P",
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
      widgetKey: "continuity-ivt",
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
    }
  ]
};
