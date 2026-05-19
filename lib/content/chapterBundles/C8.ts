import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000015",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C8",
    strand: "calculus",
    title: "Integration",
    order: 15,
    topicIds: ["00000002-0000-4000-8000-000000000015"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C8",
        note: "C8"
      }
    ],
    summary: "Full-course study track for Integration."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000015",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C8",
    strand: "calculus",
    course: "shared",
    title: "Integration",
    summary:
      "area under a curve; partition; Riemann sum; Riemann integral; integrability. area of regions with curved boundaries. approximations of area using Riemann sums.",
    order: 15,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000014"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000279",
      "00000003-0000-4000-8000-000000000280",
      "00000003-0000-4000-8000-000000000281",
      "00000003-0000-4000-8000-000000000282",
      "00000003-0000-4000-8000-000000000283",
      "00000003-0000-4000-8000-000000000284",
      "00000003-0000-4000-8000-000000000285",
      "00000003-0000-4000-8000-000000000286",
      "00000003-0000-4000-8000-000000000287",
      "00000003-0000-4000-8000-000000000288",
      "00000003-0000-4000-8000-000000000289",
      "00000003-0000-4000-8000-000000000290",
      "00000003-0000-4000-8000-000000000291",
      "00000003-0000-4000-8000-000000000292",
      "00000003-0000-4000-8000-000000000293",
      "00000003-0000-4000-8000-000000000294",
      "00000003-0000-4000-8000-000000000295",
      "00000003-0000-4000-8000-000000000296",
      "00000003-0000-4000-8000-000000000297",
      "00000003-0000-4000-8000-000000000298",
      "00000003-0000-4000-8000-000000000299",
      "00000003-0000-4000-8000-000000000300",
      "00000003-0000-4000-8000-000000000301",
      "00000003-0000-4000-8000-000000000302",
      "00000003-0000-4000-8000-000000000303",
      "00000003-0000-4000-8000-000000000304",
      "00000003-0000-4000-8000-000000000305",
      "00000003-0000-4000-8000-000000000306",
      "00000003-0000-4000-8000-000000000307",
      "00000003-0000-4000-8000-000000000308",
      "00000003-0000-4000-8000-000000000309",
      "00000003-0000-4000-8000-000000000310"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C8",
        note: "C8"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000279",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.1-D",
      title: "Definitions: area under a curve",
      order: 279,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002781",
        "00000007-0000-4000-8000-000000002782",
        "00000007-0000-4000-8000-000000002783",
        "00000007-0000-4000-8000-000000002784",
        "00000007-0000-4000-8000-000000002785"
      ],
      lessonMarkdown:
        "What this means:\nA partition $P=\\{a_0,a_1,\\ldots,a_n\\}$ cuts $[a,b]$ into subintervals. On each subinterval, the lower sum uses the smallest function value and the upper sum uses the largest function value. A bounded function is Riemann integrable when there is a unique number $I$ trapped between every lower and upper sum:\n\n$$s_P(f)\\le I\\le S_P(f).$$\n\nThat number is written as the definite integral $\\int_a^b f(x)\\,dx$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000280",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.1-T",
      title: "Subtopic: area of regions with curved boundaries",
      order: 280,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002791",
        "00000007-0000-4000-8000-000000002792",
        "00000007-0000-4000-8000-000000002793",
        "00000007-0000-4000-8000-000000002794",
        "00000007-0000-4000-8000-000000002795"
      ],
      lessonMarkdown:
        "What this means:\nFor a non-negative function on $[a,b]$, the definite integral is the area under the graph. The notes build this by approximating the curved region with rectangles, then tightening the approximation until the lower and upper estimates force a single area. In exam work, identify the interval, the height function, and whether the question wants geometric area or signed area.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.1-T",
      title: "Subtopic: approximations of area using Riemann sums",
      order: 281,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002801",
        "00000007-0000-4000-8000-000000002802",
        "00000007-0000-4000-8000-000000002803",
        "00000007-0000-4000-8000-000000002804",
        "00000007-0000-4000-8000-000000002805"
      ],
      lessonMarkdown:
        "What this means:\nA Riemann sum approximates area by rectangles. For equal-width rectangles on $[a,b]$, the width is $\\Delta x=(b-a)/n$. The sample point $x_k^*$ can be left, right, midpoint, or any point in the subinterval. Increasing $n$ usually improves the approximation, but the formal integral is defined by what happens as all subinterval widths shrink.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.1-T",
      title:
        "Subtopic: definition of area under the graph of a function and the Riemann integral",
      order: 282,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002811",
        "00000007-0000-4000-8000-000000002812",
        "00000007-0000-4000-8000-000000002813",
        "00000007-0000-4000-8000-000000002814",
        "00000007-0000-4000-8000-000000002815"
      ],
      lessonMarkdown:
        "What this means:\nThe upper sum is\n\n$$S_P(f)=\\sum_{k=1}^n (a_k-a_{k-1})\\overline f_k,$$\n\nwhere $\\overline f_k$ is the supremum of $f$ on the $k$th subinterval. The lower sum uses $\\underline f_k$ instead. Integrability means all possible partitions agree on one trapped value. This definition is more robust than a picture because it works for functions that are not simply increasing or decreasing.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.1-C",
      title: "Worked examples: approximate area with rectangles",
      order: 283,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002821",
        "00000007-0000-4000-8000-000000002822",
        "00000007-0000-4000-8000-000000002823",
        "00000007-0000-4000-8000-000000002824",
        "00000007-0000-4000-8000-000000002825"
      ],
      lessonMarkdown:
        "What this means:\nFor $f(x)=x^2$ on $[0,1]$, the notes compute lower and upper sums using the partition $\\{0,1/n,2/n,\\ldots,1\\}$. The lower sum is\n\n$$\\frac13-\\frac{1}{2n}+\\frac{1}{6n^2},$$\n\nand the upper sum is\n\n$$\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}.$$\n\nBoth tend to $1/3$, so the integral equals $1/3$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.2-H",
      title:
        "Theorem: bounded piecewise continuous functions on a closed interval are Riemann integrable",
      order: 284,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002831",
        "00000007-0000-4000-8000-000000002832",
        "00000007-0000-4000-8000-000000002833"
      ],
      lessonMarkdown:
        "What this means:\nThe main theorem in this section says that every bounded piecewise continuous function on a closed interval is Riemann integrable. This is the practical permission to integrate most functions in MATH1A: polynomials, trig functions, exponentials, and functions with finitely many jumps or corners, provided they remain bounded on the interval.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.2-C",
      title: "Worked examples: evaluate definite integrals as limits of Riemann sums",
      order: 285,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002841",
        "00000007-0000-4000-8000-000000002842",
        "00000007-0000-4000-8000-000000002843",
        "00000007-0000-4000-8000-000000002844",
        "00000007-0000-4000-8000-000000002845"
      ],
      lessonMarkdown:
        "What this means:\nA definite integral can be evaluated as a limit of Riemann sums. The exam move is to identify $\\Delta x$, express the sample point in terms of $k$, substitute into $f$, and use known summation formulae. For $x^2$ on $[0,1]$, the limit recovers $1/3$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000286",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.3-D",
      title: "Definitions: signed area and orientation relative to the x-axis",
      order: 286,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002851",
        "00000007-0000-4000-8000-000000002852",
        "00000007-0000-4000-8000-000000002853",
        "00000007-0000-4000-8000-000000002854",
        "00000007-0000-4000-8000-000000002855"
      ],
      lessonMarkdown:
        "What this means:\nA definite integral records signed area. Regions above the $x$-axis contribute positively; regions below the $x$-axis contribute negatively. Total geometric area is different: it is found by integrating $|f(x)|$ or by splitting at zeros and adding positive areas.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000287",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.3-C",
      title:
        "Worked examples: compute net signed area and separate positive/negative contributions",
      order: 287,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002861",
        "00000007-0000-4000-8000-000000002862",
        "00000007-0000-4000-8000-000000002863",
        "00000007-0000-4000-8000-000000002864",
        "00000007-0000-4000-8000-000000002865"
      ],
      lessonMarkdown:
        "What this means:\nWhen a graph crosses the $x$-axis, compute total area by splitting at the intercepts. The signed integral can be positive, negative, or zero even when the total area is large. The notes' quadratic example $f(x)=(x-2)(x-4)$ shows this distinction clearly: signed area keeps the below-axis part negative, while total area flips it positive.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000288",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.4-H",
      title: "Theorem/proposition family: basic properties of the Riemann integral",
      order: 288,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002871",
        "00000007-0000-4000-8000-000000002872",
        "00000007-0000-4000-8000-000000002873",
        "00000007-0000-4000-8000-000000002874",
        "00000007-0000-4000-8000-000000002875"
      ],
      lessonMarkdown:
        "What this means:\nThe basic properties let you simplify integrals before calculating. Linearity separates sums and constants. Interval additivity says\n\n$$\\int_a^b f=\\int_a^c f+\\int_c^b f.$$\n\nComparison says $f\\le g$ implies $\\int_a^b f\\le\\int_a^b g$. If $m\\le f\\le M$, then\n\n$$m(b-a)\\le\\int_a^b f\\le M(b-a).$$\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000289",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.4-C",
      title: "Worked examples: simplify integrals using properties",
      order: 289,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002881",
        "00000007-0000-4000-8000-000000002882",
        "00000007-0000-4000-8000-000000002883",
        "00000007-0000-4000-8000-000000002884",
        "00000007-0000-4000-8000-000000002885"
      ],
      lessonMarkdown:
        "What this means:\nReversed limits change the sign of a definite integral, and equal limits give zero. These conventions make interval additivity work even when the splitting point lies outside or the limits are written in the reverse order. A common exam trap is losing the minus sign when swapping limits.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000290",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.5-H",
      title:
        "Theorem: first fundamental theorem of calculus for accumulation functions",
      order: 290,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002891",
        "00000007-0000-4000-8000-000000002892",
        "00000007-0000-4000-8000-000000002893",
        "00000007-0000-4000-8000-000000002894",
        "00000007-0000-4000-8000-000000002895"
      ],
      lessonMarkdown:
        "What this means:\nThe first fundamental theorem says that if $f$ is continuous and\n\n$$F(x)=\\int_a^x f(t)\\,dt,$$\n\nthen $F$ is differentiable and $F'(x)=f(x)$. It turns an accumulation function into an antiderivative. The variable inside the integral is a dummy variable; the upper limit $x$ is what drives the derivative.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.5-C",
      title: "Worked examples: differentiate functions defined by integrals",
      order: 291,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002901",
        "00000007-0000-4000-8000-000000002902",
        "00000007-0000-4000-8000-000000002903",
        "00000007-0000-4000-8000-000000002904",
        "00000007-0000-4000-8000-000000002905"
      ],
      lessonMarkdown:
        "What this means:\nWhen the upper limit is $g(x)$ rather than $x$, combine the first fundamental theorem with the chain rule. First view the integral as an accumulation function $F(g(x))$, where $F'(u)=f(u)$. Then differentiate to get $f(g(x))g'(x)$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.6-H",
      title: "Theorem: second fundamental theorem of calculus/evaluation theorem",
      order: 292,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002911",
        "00000007-0000-4000-8000-000000002912",
        "00000007-0000-4000-8000-000000002913",
        "00000007-0000-4000-8000-000000002914",
        "00000007-0000-4000-8000-000000002915"
      ],
      lessonMarkdown:
        "What this means:\nThe second fundamental theorem, also called the evaluation theorem, says that a definite integral of a continuous function can be evaluated using any antiderivative $F$:\n\n$$\\int_a^b f(t)\\,dt=F(b)-F(a).$$\n\nThis is why definite integrals become endpoint computations once an antiderivative is known.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.6-H",
      title:
        "Corollary: integrating a derivative recovers f(x)-f(a), linking differentiation, integration...",
      order: 293,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002921",
        "00000007-0000-4000-8000-000000002922",
        "00000007-0000-4000-8000-000000002923",
        "00000007-0000-4000-8000-000000002924",
        "00000007-0000-4000-8000-000000002925"
      ],
      lessonMarkdown:
        "What this means:\nA direct corollary of the second fundamental theorem is\n\n$$\\int_a^x f'(t)\\,dt=f(x)-f(a).$$\n\nIt says integration recovers net change. The constant $f(a)$ matters; antiderivatives are only determined up to a constant, while a definite integral fixes the constant through the lower limit.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.6-C",
      title: "Worked examples: evaluate definite integrals using antiderivatives",
      order: 294,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002931",
        "00000007-0000-4000-8000-000000002932",
        "00000007-0000-4000-8000-000000002933",
        "00000007-0000-4000-8000-000000002934",
        "00000007-0000-4000-8000-000000002935"
      ],
      lessonMarkdown:
        "What this means:\nWhen evaluating a definite integral, write an antiderivative, substitute the upper limit, then subtract the lower-limit value. For signed area problems, do not automatically take absolute values. In the notes' quadratic example, $\\int_0^4(x-2)(x-4)\\,dx=16/3$, while total area requires splitting at $x=2$ and $x=4$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.7-D",
      title: "Definitions: indefinite integral and constant of integration",
      order: 295,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002941",
        "00000007-0000-4000-8000-000000002942",
        "00000007-0000-4000-8000-000000002943",
        "00000007-0000-4000-8000-000000002944",
        "00000007-0000-4000-8000-000000002945"
      ],
      lessonMarkdown:
        "What this means:\nAn indefinite integral is the family of all antiderivatives. If $F'(x)=f(x)$, then\n\n$$\\int f(x)\\,dx=F(x)+C.$$\n\nThe constant $C$ is not optional in an indefinite integral because any two antiderivatives of the same function differ by a constant.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000296",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.7-H",
      title: "Theorem/proposition family: linearity rules for indefinite integrals",
      order: 296,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002951",
        "00000007-0000-4000-8000-000000002952",
        "00000007-0000-4000-8000-000000002953",
        "00000007-0000-4000-8000-000000002954",
        "00000007-0000-4000-8000-000000002955"
      ],
      lessonMarkdown:
        "What this means:\nIndefinite integrals are linear: constants can be pulled out and sums can be integrated term by term. After using linearity, apply the basic antiderivative table. The course table includes powers $x^r$ for $r\\ne-1$, $\\sin x$, $\\cos x$, exponentials, and the logarithmic form $\\int f'(x)/f(x)\\,dx=\\ln|f(x)|+C$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000297",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.7-C",
      title: "Worked examples: use basic antiderivative rules",
      order: 297,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002961",
        "00000007-0000-4000-8000-000000002962",
        "00000007-0000-4000-8000-000000002963",
        "00000007-0000-4000-8000-000000002964",
        "00000007-0000-4000-8000-000000002965"
      ],
      lessonMarkdown:
        "What this means:\nThe notes' model computation is\n\n$$\\int(10x^4+8\\sin x-9e^x)\\,dx=2x^5-8\\cos x-9e^x+C.$$\n\nDifferentiate your answer to check it. This is especially useful for signs: the antiderivative of $\\sin x$ is $-\\cos x$, while the antiderivative of $\\cos x$ is $\\sin x$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000298",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.8-H",
      title: "Theorem/proposition family: substitution rule for indefinite integrals",
      order: 298,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002971",
        "00000007-0000-4000-8000-000000002972",
        "00000007-0000-4000-8000-000000002973",
        "00000007-0000-4000-8000-000000002974",
        "00000007-0000-4000-8000-000000002975"
      ],
      lessonMarkdown:
        "What this means:\nSubstitution is the reverse chain rule. If $u=g(x)$ and $du=g'(x)\\,dx$, then the integrand should simplify to a function of $u$. For definite integrals, change the limits as well:\n\n$$\\int_a^b f(g(x))g'(x)\\,dx=\\int_{g(a)}^{g(b)}f(u)\\,du.$$\n\nThe notes also use symmetry identities for even, odd, and periodic functions.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000299",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.8-C",
      title: "Worked examples: choose substitutions",
      order: 299,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002981",
        "00000007-0000-4000-8000-000000002982",
        "00000007-0000-4000-8000-000000002983",
        "00000007-0000-4000-8000-000000002984",
        "00000007-0000-4000-8000-000000002985"
      ],
      lessonMarkdown:
        "What this means:\nFor a definite substitution, change limits immediately. In the notes' example\n\n$$\\int_0^2 3x^2\\sqrt{1+x^3}\\,dx,$$\n\nuse $u=1+x^3$. The limits become $u=1$ and $u=9$, so the integral is $\\int_1^9u^{1/2}\\,du=52/3$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000300",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.9-H",
      title: "Theorem/formula family: integration by parts formula",
      order: 300,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002991",
        "00000007-0000-4000-8000-000000002992",
        "00000007-0000-4000-8000-000000002993"
      ],
      lessonMarkdown:
        "What this means:\nIntegration by parts comes from the product rule. In differential notation,\n\n$$\\int u\\,dv=uv-\\int v\\,du.$$\n\nFor definite integrals, use\n\n$$\\int_a^b u(x)v'(x)\\,dx=[u(x)v(x)]_a^b-\\int_a^b v(x)u'(x)\\,dx.$$\n\nChoose $u$ so that differentiating it simplifies the problem, and choose $dv$ so it can be integrated.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.9-C",
      title: "Worked examples: choose u and dv",
      order: 301,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003001",
        "00000007-0000-4000-8000-000000003002",
        "00000007-0000-4000-8000-000000003003",
        "00000007-0000-4000-8000-000000003004",
        "00000007-0000-4000-8000-000000003005"
      ],
      lessonMarkdown:
        "What this means:\nThe notes' first by-parts example is\n\n$$\\int xe^{2x}\\,dx=\\frac12xe^{2x}-\\frac14e^{2x}+C.$$\n\nThe check is quick: differentiate the answer. The derivative of the first term creates both $e^{2x}/2$ and $xe^{2x}$; the derivative of the second term cancels the extra $e^{2x}/2$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.10-D",
      title:
        "Definitions: improper integral over infinite intervals and with infinite discontinuities",
      order: 302,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003011",
        "00000007-0000-4000-8000-000000003012",
        "00000007-0000-4000-8000-000000003013",
        "00000007-0000-4000-8000-000000003014",
        "00000007-0000-4000-8000-000000003015"
      ],
      lessonMarkdown:
        "What this means:\nImproper integrals are defined by limits. For an infinite interval,\n\n$$\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx.$$\n\nFor an infinite discontinuity, replace the bad endpoint or internal point with a one-sided limit. The integral converges only if the defining limit exists as a finite real number.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.10-H",
      title: "Theorem/proposition family: convergence and divergence of p-integrals",
      order: 303,
      contentType: "theorem",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003021",
        "00000007-0000-4000-8000-000000003022",
        "00000007-0000-4000-8000-000000003023",
        "00000007-0000-4000-8000-000000003024",
        "00000007-0000-4000-8000-000000003025"
      ],
      lessonMarkdown:
        "What this means:\nThe standard comparison family is\n\n$$\\int_1^\\infty \\frac{1}{x^p}\\,dx.$$\n\nIt converges exactly when $p>1$ and diverges when $p\\le1$. This is a high-use result for comparison tests: match the long-run behaviour of the integrand to a power of $x$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.10-C",
      title: "Worked examples: determine convergence/divergence by limits",
      order: 304,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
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
        "What this means:\nTo compute an improper integral directly, first integrate on a finite interval, then take the limiting endpoint. The notes use\n\n$$\\int_0^\\infty \\frac{1}{1+x^2}\\,dx=\\lim_{R\\to\\infty}\\tan^{-1}R=\\frac{\\pi}{2}.$$\n\nIf the limit is infinite or does not exist, the improper integral diverges.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.11-H",
      title: "Theorems: comparison and limit-comparison tests for improper integrals",
      order: 305,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003041",
        "00000007-0000-4000-8000-000000003042",
        "00000007-0000-4000-8000-000000003043"
      ],
      lessonMarkdown:
        "What this means:\nThe comparison test uses inequalities between non-negative functions. If $0\\le f(x)\\le g(x)$ and $\\int_a^\\infty g(x)\\,dx$ converges, then $\\int_a^\\infty f(x)\\,dx$ also converges. If $0\\le f(x)\\le g(x)$ and $\\int_a^\\infty f(x)\\,dx$ diverges, then $\\int_a^\\infty g(x)\\,dx$ diverges. The limit-comparison test says that if $f/g\\to L$ with $0<L<\\infty$, then the two improper integrals share the same convergence behaviour.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000306",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.11-C",
      title: "Worked examples: prove convergence/divergence using comparison",
      order: 306,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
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
        "What this means:\nFor rational functions or roots of polynomials, limit comparison often avoids awkward inequality work. Choose $g$ from the dominant term. If\n\n$$\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=L$$\n\nwith $0<L<\\infty$, then $f$ and $g$ have the same convergence behaviour. This is why $1/\\sqrt{1+x+x^2}$ behaves like $1/x$ and diverges.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000307",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.12-A",
      title:
        "Application: functions defined by variable-limit integrals and their derivatives/properties",
      order: 307,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003061",
        "00000007-0000-4000-8000-000000003062",
        "00000007-0000-4000-8000-000000003063"
      ],
      lessonMarkdown:
        "What this means:\nMany important functions are defined by integrals. If $f$ is continuous, then $F(x)=\\int_a^x f(t)\\,dt$ can be differentiated by FTC I, approximated by Riemann sums, analysed with symmetry, and studied at infinity using improper integrals. The sine integral example uses $f(t)=\\sin t/t$ for $t\\ne0$ and $f(0)=1$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000308",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.12-C",
      title: "Worked examples: analyze accumulation functions",
      order: 308,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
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
        "What this means:\nFor an integral-defined function with a non-linear upper limit, use FTC I and the chain rule. In the notes, if $G(x)=\\int_0^{x^2}f(t)\\,dt$, then\n\n$$G'(x)=2xf(x^2).$$\n\nFor the sine-integral integrand, this becomes $2\\sin(x^2)/x$ when $x\\ne0$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000309",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.13-A",
      title:
        "Application: Maple definite/indefinite integration and plotting integral functions",
      order: 309,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003081",
        "00000007-0000-4000-8000-000000003082",
        "00000007-0000-4000-8000-000000003083"
      ],
      lessonMarkdown:
        "What this means:\nThe Maple command for an indefinite integral is shown as $\\texttt{int}(f(x),x)$. For a definite integral, include the range: $\\texttt{int}(f(x),x=a..b)$. If Maple leaves an integral unevaluated, the notes use $\\texttt{evalf}$ to request a decimal approximation. In this app, the Maple-style sandbox is local and math.js-backed, so Maple syntax is taught as course notation rather than as an external dependency.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000310",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.P-Q",
      title:
        "Practice categories: Riemann sums, signed area, integral properties, FTC, indefinite integrals, substi...",
      order: 310,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003091",
        "00000007-0000-4000-8000-000000003092",
        "00000007-0000-4000-8000-000000003093"
      ],
      lessonMarkdown:
        "What this means:\nThe Chapter 8 problem set mixes all integration skills: Riemann sums, signed area, integral properties, FTC I and II, indefinite integrals, substitution, integration by parts, improper integrals, comparison tests, integral-defined functions, and Maple notation. The exam habit is to classify the integral before calculating: definition, property, FTC, technique, or convergence test.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000279",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      inventoryCode: "C8.1-D",
      kind: "definition",
      title: "C8.1 Riemann Integral Definitions",
      bodyMarkdown:
        "What this means:\nA partition $P=\\{a_0,a_1,\\ldots,a_n\\}$ cuts $[a,b]$ into subintervals. On each subinterval, the lower sum uses the smallest function value and the upper sum uses the largest function value. A bounded function is Riemann integrable when there is a unique number $I$ trapped between every lower and upper sum:\n\n$$s_P(f)\\le I\\le S_P(f).$$\n\nThat number is written as the definite integral $\\int_a^b f(x)\\,dx$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "s_P(f)\\le I\\le S_P(f),\\qquad \\int_a^b f(x)\\,dx=I",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002781",
        "00000007-0000-4000-8000-000000002782",
        "00000007-0000-4000-8000-000000002783",
        "00000007-0000-4000-8000-000000002784",
        "00000007-0000-4000-8000-000000002785"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000280",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      inventoryCode: "C8.1-T",
      kind: "application",
      title: "C8.1 Area With Curved Boundaries",
      bodyMarkdown:
        "What this means:\nFor a non-negative function on $[a,b]$, the definite integral is the area under the graph. The notes build this by approximating the curved region with rectangles, then tightening the approximation until the lower and upper estimates force a single area. In exam work, identify the interval, the height function, and whether the question wants geometric area or signed area.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "A=\\int_a^b f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002791",
        "00000007-0000-4000-8000-000000002792",
        "00000007-0000-4000-8000-000000002793",
        "00000007-0000-4000-8000-000000002794",
        "00000007-0000-4000-8000-000000002795"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      inventoryCode: "C8.1-T",
      kind: "computation",
      title: "C8.1 Riemann Sum Approximation",
      bodyMarkdown:
        "What this means:\nA Riemann sum approximates area by rectangles. For equal-width rectangles on $[a,b]$, the width is $\\Delta x=(b-a)/n$. The sample point $x_k^*$ can be left, right, midpoint, or any point in the subinterval. Increasing $n$ usually improves the approximation, but the formal integral is defined by what happens as all subinterval widths shrink.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\Delta x=\\frac{b-a}{n},\\qquad \\sum_{k=1}^n f(x_k^*)\\Delta x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "riemann-sum",
      questionIds: [
        "00000007-0000-4000-8000-000000002801",
        "00000007-0000-4000-8000-000000002802",
        "00000007-0000-4000-8000-000000002803",
        "00000007-0000-4000-8000-000000002804",
        "00000007-0000-4000-8000-000000002805"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      inventoryCode: "C8.1-T",
      kind: "definition",
      title: "C8.1 Integral Definition From Upper and Lower Sums",
      bodyMarkdown:
        "What this means:\nThe upper sum is\n\n$$S_P(f)=\\sum_{k=1}^n (a_k-a_{k-1})\\overline f_k,$$\n\nwhere $\\overline f_k$ is the supremum of $f$ on the $k$th subinterval. The lower sum uses $\\underline f_k$ instead. Integrability means all possible partitions agree on one trapped value. This definition is more robust than a picture because it works for functions that are not simply increasing or decreasing.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "S_P(f)=\\sum_{k=1}^n (a_k-a_{k-1})\\overline f_k",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002811",
        "00000007-0000-4000-8000-000000002812",
        "00000007-0000-4000-8000-000000002813",
        "00000007-0000-4000-8000-000000002814",
        "00000007-0000-4000-8000-000000002815"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      inventoryCode: "C8.1-C",
      kind: "computation",
      title: "C8.1 Worked Rectangle Estimates",
      bodyMarkdown:
        "What this means:\nFor $f(x)=x^2$ on $[0,1]$, the notes compute lower and upper sums using the partition $\\{0,1/n,2/n,\\ldots,1\\}$. The lower sum is\n\n$$\\frac13-\\frac{1}{2n}+\\frac{1}{6n^2},$$\n\nand the upper sum is\n\n$$\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}.$$\n\nBoth tend to $1/3$, so the integral equals $1/3$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\frac13-\\frac{1}{2n}+\\frac{1}{6n^2}\\le A\\le \\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "riemann-sum",
      questionIds: [
        "00000007-0000-4000-8000-000000002821",
        "00000007-0000-4000-8000-000000002822",
        "00000007-0000-4000-8000-000000002823",
        "00000007-0000-4000-8000-000000002824",
        "00000007-0000-4000-8000-000000002825"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      inventoryCode: "C8.2-H",
      kind: "theorem",
      title: "C8.2 Piecewise Continuous Functions Are Integrable",
      bodyMarkdown:
        "What this means:\nThe main theorem in this section says that every bounded piecewise continuous function on a closed interval is Riemann integrable. This is the practical permission to integrate most functions in MATH1A: polynomials, trig functions, exponentials, and functions with finitely many jumps or corners, provided they remain bounded on the interval.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "f\\text{ bounded and piecewise continuous on }[a,b]\\Rightarrow f\\text{ is integrable}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002831",
        "00000007-0000-4000-8000-000000002832",
        "00000007-0000-4000-8000-000000002833"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      inventoryCode: "C8.2-C",
      kind: "computation",
      title: "C8.2 Integrals From Riemann Sum Limits",
      bodyMarkdown:
        "What this means:\nA definite integral can be evaluated as a limit of Riemann sums. The exam move is to identify $\\Delta x$, express the sample point in terms of $k$, substitute into $f$, and use known summation formulae. For $x^2$ on $[0,1]$, the limit recovers $1/3$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{k=1}^n f(x_k^*)\\Delta x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002841",
        "00000007-0000-4000-8000-000000002842",
        "00000007-0000-4000-8000-000000002843",
        "00000007-0000-4000-8000-000000002844",
        "00000007-0000-4000-8000-000000002845"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000286",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      inventoryCode: "C8.3-D",
      kind: "definition",
      title: "C8.3 Signed Area",
      bodyMarkdown:
        "What this means:\nA definite integral records signed area. Regions above the $x$-axis contribute positively; regions below the $x$-axis contribute negatively. Total geometric area is different: it is found by integrating $|f(x)|$ or by splitting at zeros and adding positive areas.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\int_a^b f(x)\\,dx=\\text{area above the axis}-\\text{area below the axis}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002851",
        "00000007-0000-4000-8000-000000002852",
        "00000007-0000-4000-8000-000000002853",
        "00000007-0000-4000-8000-000000002854",
        "00000007-0000-4000-8000-000000002855"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000287",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      inventoryCode: "C8.3-C",
      kind: "computation",
      title: "C8.3 Net Versus Total Area",
      bodyMarkdown:
        "What this means:\nWhen a graph crosses the $x$-axis, compute total area by splitting at the intercepts. The signed integral can be positive, negative, or zero even when the total area is large. The notes' quadratic example $f(x)=(x-2)(x-4)$ shows this distinction clearly: signed area keeps the below-axis part negative, while total area flips it positive.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\text{total area}=\\int_a^b |f(x)|\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002861",
        "00000007-0000-4000-8000-000000002862",
        "00000007-0000-4000-8000-000000002863",
        "00000007-0000-4000-8000-000000002864",
        "00000007-0000-4000-8000-000000002865"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000288",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      inventoryCode: "C8.4-H",
      kind: "theorem",
      title: "C8.4 Basic Properties Of The Definite Integral",
      bodyMarkdown:
        "What this means:\nThe basic properties let you simplify integrals before calculating. Linearity separates sums and constants. Interval additivity says\n\n$$\\int_a^b f=\\int_a^c f+\\int_c^b f.$$\n\nComparison says $f\\le g$ implies $\\int_a^b f\\le\\int_a^b g$. If $m\\le f\\le M$, then\n\n$$m(b-a)\\le\\int_a^b f\\le M(b-a).$$\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int_a^b(\\alpha f+\\beta g)=\\alpha\\int_a^b f+\\beta\\int_a^b g",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002871",
        "00000007-0000-4000-8000-000000002872",
        "00000007-0000-4000-8000-000000002873",
        "00000007-0000-4000-8000-000000002874",
        "00000007-0000-4000-8000-000000002875"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000289",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      inventoryCode: "C8.4-C",
      kind: "computation",
      title: "C8.4 Simplifying With Integral Properties",
      bodyMarkdown:
        "What this means:\nReversed limits change the sign of a definite integral, and equal limits give zero. These conventions make interval additivity work even when the splitting point lies outside or the limits are written in the reverse order. A common exam trap is losing the minus sign when swapping limits.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int_b^a f(x)\\,dx=-\\int_a^b f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
      questionIds: [
        "00000007-0000-4000-8000-000000002881",
        "00000007-0000-4000-8000-000000002882",
        "00000007-0000-4000-8000-000000002883",
        "00000007-0000-4000-8000-000000002884",
        "00000007-0000-4000-8000-000000002885"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000290",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      inventoryCode: "C8.5-H",
      kind: "theorem",
      title: "C8.5 First Fundamental Theorem Of Calculus",
      bodyMarkdown:
        "What this means:\nThe first fundamental theorem says that if $f$ is continuous and\n\n$$F(x)=\\int_a^x f(t)\\,dt,$$\n\nthen $F$ is differentiable and $F'(x)=f(x)$. It turns an accumulation function into an antiderivative. The variable inside the integral is a dummy variable; the upper limit $x$ is what drives the derivative.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "F(x)=\\int_a^x f(t)\\,dt\\quad\\Rightarrow\\quad F'(x)=f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002891",
        "00000007-0000-4000-8000-000000002892",
        "00000007-0000-4000-8000-000000002893",
        "00000007-0000-4000-8000-000000002894",
        "00000007-0000-4000-8000-000000002895"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      inventoryCode: "C8.5-C",
      kind: "computation",
      title: "C8.5 Differentiating Integral Functions",
      bodyMarkdown:
        "What this means:\nWhen the upper limit is $g(x)$ rather than $x$, combine the first fundamental theorem with the chain rule. First view the integral as an accumulation function $F(g(x))$, where $F'(u)=f(u)$. Then differentiate to get $f(g(x))g'(x)$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{d}{dx}\\int_a^{g(x)} f(t)\\,dt=f(g(x))g'(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002901",
        "00000007-0000-4000-8000-000000002902",
        "00000007-0000-4000-8000-000000002903",
        "00000007-0000-4000-8000-000000002904",
        "00000007-0000-4000-8000-000000002905"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      inventoryCode: "C8.6-H",
      kind: "theorem",
      title: "C8.6 Second Fundamental Theorem Of Calculus",
      bodyMarkdown:
        "What this means:\nThe second fundamental theorem, also called the evaluation theorem, says that a definite integral of a continuous function can be evaluated using any antiderivative $F$:\n\n$$\\int_a^b f(t)\\,dt=F(b)-F(a).$$\n\nThis is why definite integrals become endpoint computations once an antiderivative is known.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int_a^b f(t)\\,dt=F(b)-F(a)\\quad\\text{where }F'=f",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000002911",
        "00000007-0000-4000-8000-000000002912",
        "00000007-0000-4000-8000-000000002913",
        "00000007-0000-4000-8000-000000002914",
        "00000007-0000-4000-8000-000000002915"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      inventoryCode: "C8.6-H",
      kind: "theorem",
      title: "C8.6 Integrating A Derivative",
      bodyMarkdown:
        "What this means:\nA direct corollary of the second fundamental theorem is\n\n$$\\int_a^x f'(t)\\,dt=f(x)-f(a).$$\n\nIt says integration recovers net change. The constant $f(a)$ matters; antiderivatives are only determined up to a constant, while a definite integral fixes the constant through the lower limit.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int_a^x f'(t)\\,dt=f(x)-f(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002921",
        "00000007-0000-4000-8000-000000002922",
        "00000007-0000-4000-8000-000000002923",
        "00000007-0000-4000-8000-000000002924",
        "00000007-0000-4000-8000-000000002925"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      inventoryCode: "C8.6-C",
      kind: "computation",
      title: "C8.6 Definite Integral Worked Examples",
      bodyMarkdown:
        "What this means:\nWhen evaluating a definite integral, write an antiderivative, substitute the upper limit, then subtract the lower-limit value. For signed area problems, do not automatically take absolute values. In the notes' quadratic example, $\\int_0^4(x-2)(x-4)\\,dx=16/3$, while total area requires splitting at $x=2$ and $x=4$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int_0^4 (x-2)(x-4)\\,dx=\\frac{16}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002931",
        "00000007-0000-4000-8000-000000002932",
        "00000007-0000-4000-8000-000000002933",
        "00000007-0000-4000-8000-000000002934",
        "00000007-0000-4000-8000-000000002935"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      inventoryCode: "C8.7-D",
      kind: "definition",
      title: "C8.7 Indefinite Integrals",
      bodyMarkdown:
        "What this means:\nAn indefinite integral is the family of all antiderivatives. If $F'(x)=f(x)$, then\n\n$$\\int f(x)\\,dx=F(x)+C.$$\n\nThe constant $C$ is not optional in an indefinite integral because any two antiderivatives of the same function differ by a constant.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int f(x)\\,dx=F(x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
      questionIds: [
        "00000007-0000-4000-8000-000000002941",
        "00000007-0000-4000-8000-000000002942",
        "00000007-0000-4000-8000-000000002943",
        "00000007-0000-4000-8000-000000002944",
        "00000007-0000-4000-8000-000000002945"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000296",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      inventoryCode: "C8.7-H",
      kind: "theorem",
      title: "C8.7 Linearity Of Indefinite Integrals",
      bodyMarkdown:
        "What this means:\nIndefinite integrals are linear: constants can be pulled out and sums can be integrated term by term. After using linearity, apply the basic antiderivative table. The course table includes powers $x^r$ for $r\\ne-1$, $\\sin x$, $\\cos x$, exponentials, and the logarithmic form $\\int f'(x)/f(x)\\,dx=\\ln|f(x)|+C$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\int(\\alpha f+\\beta g)\\,dx=\\alpha\\int f\\,dx+\\beta\\int g\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002951",
        "00000007-0000-4000-8000-000000002952",
        "00000007-0000-4000-8000-000000002953",
        "00000007-0000-4000-8000-000000002954",
        "00000007-0000-4000-8000-000000002955"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000297",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      inventoryCode: "C8.7-C",
      kind: "computation",
      title: "C8.7 Basic Antiderivative Rules",
      bodyMarkdown:
        "What this means:\nThe notes' model computation is\n\n$$\\int(10x^4+8\\sin x-9e^x)\\,dx=2x^5-8\\cos x-9e^x+C.$$\n\nDifferentiate your answer to check it. This is especially useful for signs: the antiderivative of $\\sin x$ is $-\\cos x$, while the antiderivative of $\\cos x$ is $\\sin x$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int(10x^4+8\\sin x-9e^x)\\,dx=2x^5-8\\cos x-9e^x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002961",
        "00000007-0000-4000-8000-000000002962",
        "00000007-0000-4000-8000-000000002963",
        "00000007-0000-4000-8000-000000002964",
        "00000007-0000-4000-8000-000000002965"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000298",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      inventoryCode: "C8.8-H",
      kind: "theorem",
      title: "C8.8 Substitution And Change Of Variables",
      bodyMarkdown:
        "What this means:\nSubstitution is the reverse chain rule. If $u=g(x)$ and $du=g'(x)\\,dx$, then the integrand should simplify to a function of $u$. For definite integrals, change the limits as well:\n\n$$\\int_a^b f(g(x))g'(x)\\,dx=\\int_{g(a)}^{g(b)}f(u)\\,du.$$\n\nThe notes also use symmetry identities for even, odd, and periodic functions.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int f(g(x))g'(x)\\,dx=F(g(x))+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
      questionIds: [
        "00000007-0000-4000-8000-000000002971",
        "00000007-0000-4000-8000-000000002972",
        "00000007-0000-4000-8000-000000002973",
        "00000007-0000-4000-8000-000000002974",
        "00000007-0000-4000-8000-000000002975"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000299",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      inventoryCode: "C8.8-C",
      kind: "computation",
      title: "C8.8 Substitution Worked Examples",
      bodyMarkdown:
        "What this means:\nFor a definite substitution, change limits immediately. In the notes' example\n\n$$\\int_0^2 3x^2\\sqrt{1+x^3}\\,dx,$$\n\nuse $u=1+x^3$. The limits become $u=1$ and $u=9$, so the integral is $\\int_1^9u^{1/2}\\,du=52/3$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int_0^2 3x^2\\sqrt{1+x^3}\\,dx=\\frac{52}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002981",
        "00000007-0000-4000-8000-000000002982",
        "00000007-0000-4000-8000-000000002983",
        "00000007-0000-4000-8000-000000002984",
        "00000007-0000-4000-8000-000000002985"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000300",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      inventoryCode: "C8.9-H",
      kind: "theorem",
      title: "C8.9 Integration By Parts Formula",
      bodyMarkdown:
        "What this means:\nIntegration by parts comes from the product rule. In differential notation,\n\n$$\\int u\\,dv=uv-\\int v\\,du.$$\n\nFor definite integrals, use\n\n$$\\int_a^b u(x)v'(x)\\,dx=[u(x)v(x)]_a^b-\\int_a^b v(x)u'(x)\\,dx.$$\n\nChoose $u$ so that differentiating it simplifies the problem, and choose $dv$ so it can be integrated.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int u\\,dv=uv-\\int v\\,du",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
      questionIds: [
        "00000007-0000-4000-8000-000000002991",
        "00000007-0000-4000-8000-000000002992",
        "00000007-0000-4000-8000-000000002993"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      inventoryCode: "C8.9-C",
      kind: "computation",
      title: "C8.9 Parts Worked Examples",
      bodyMarkdown:
        "What this means:\nThe notes' first by-parts example is\n\n$$\\int xe^{2x}\\,dx=\\frac12xe^{2x}-\\frac14e^{2x}+C.$$\n\nThe check is quick: differentiate the answer. The derivative of the first term creates both $e^{2x}/2$ and $xe^{2x}$; the derivative of the second term cancels the extra $e^{2x}/2$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int xe^{2x}\\,dx=\\frac12xe^{2x}-\\frac14e^{2x}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
      questionIds: [
        "00000007-0000-4000-8000-000000003001",
        "00000007-0000-4000-8000-000000003002",
        "00000007-0000-4000-8000-000000003003",
        "00000007-0000-4000-8000-000000003004",
        "00000007-0000-4000-8000-000000003005"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      inventoryCode: "C8.10-D",
      kind: "definition",
      title: "C8.10 Improper Integral Definitions",
      bodyMarkdown:
        "What this means:\nImproper integrals are defined by limits. For an infinite interval,\n\n$$\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx.$$\n\nFor an infinite discontinuity, replace the bad endpoint or internal point with a one-sided limit. The integral converges only if the defining limit exists as a finite real number.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
      questionIds: [
        "00000007-0000-4000-8000-000000003011",
        "00000007-0000-4000-8000-000000003012",
        "00000007-0000-4000-8000-000000003013",
        "00000007-0000-4000-8000-000000003014",
        "00000007-0000-4000-8000-000000003015"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      inventoryCode: "C8.10-H",
      kind: "theorem",
      title: "C8.10 p-Integrals",
      bodyMarkdown:
        "What this means:\nThe standard comparison family is\n\n$$\\int_1^\\infty \\frac{1}{x^p}\\,dx.$$\n\nIt converges exactly when $p>1$ and diverges when $p\\le1$. This is a high-use result for comparison tests: match the long-run behaviour of the integrand to a power of $x$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int_1^\\infty \\frac{1}{x^p}\\,dx\\text{ converges iff }p>1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
      questionIds: [
        "00000007-0000-4000-8000-000000003021",
        "00000007-0000-4000-8000-000000003022",
        "00000007-0000-4000-8000-000000003023",
        "00000007-0000-4000-8000-000000003024",
        "00000007-0000-4000-8000-000000003025"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      inventoryCode: "C8.10-C",
      kind: "computation",
      title: "C8.10 Improper Integral Limit Calculations",
      bodyMarkdown:
        "What this means:\nTo compute an improper integral directly, first integrate on a finite interval, then take the limiting endpoint. The notes use\n\n$$\\int_0^\\infty \\frac{1}{1+x^2}\\,dx=\\lim_{R\\to\\infty}\\tan^{-1}R=\\frac{\\pi}{2}.$$\n\nIf the limit is infinite or does not exist, the improper integral diverges.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int_0^\\infty \\frac{1}{1+x^2}\\,dx=\\frac{\\pi}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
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
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      inventoryCode: "C8.11-H",
      kind: "theorem",
      title: "C8.11 Comparison Tests",
      bodyMarkdown:
        "What this means:\nThe comparison test uses inequalities between non-negative functions. If $0\\le f(x)\\le g(x)$ and $\\int_a^\\infty g(x)\\,dx$ converges, then $\\int_a^\\infty f(x)\\,dx$ also converges. If $0\\le f(x)\\le g(x)$ and $\\int_a^\\infty f(x)\\,dx$ diverges, then $\\int_a^\\infty g(x)\\,dx$ diverges. The limit-comparison test says that if $f/g\\to L$ with $0<L<\\infty$, then the two improper integrals share the same convergence behaviour.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "0\\le f\\le g,\\ \\int_a^\\infty g\\text{ converges}\\Rightarrow\\int_a^\\infty f\\text{ converges}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000003041",
        "00000007-0000-4000-8000-000000003042",
        "00000007-0000-4000-8000-000000003043"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000306",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      inventoryCode: "C8.11-C",
      kind: "computation",
      title: "C8.11 Comparison Worked Examples",
      bodyMarkdown:
        "What this means:\nFor rational functions or roots of polynomials, limit comparison often avoids awkward inequality work. Choose $g$ from the dominant term. If\n\n$$\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=L$$\n\nwith $0<L<\\infty$, then $f$ and $g$ have the same convergence behaviour. This is why $1/\\sqrt{1+x+x^2}$ behaves like $1/x$ and diverges.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=L,\\quad 0<L<\\infty",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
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
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      inventoryCode: "C8.12-A",
      kind: "application",
      title: "C8.12 Functions Defined By Integrals",
      bodyMarkdown:
        "What this means:\nMany important functions are defined by integrals. If $f$ is continuous, then $F(x)=\\int_a^x f(t)\\,dt$ can be differentiated by FTC I, approximated by Riemann sums, analysed with symmetry, and studied at infinity using improper integrals. The sine integral example uses $f(t)=\\sin t/t$ for $t\\ne0$ and $f(0)=1$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "F(x)=\\int_a^x f(t)\\,dt",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003061",
        "00000007-0000-4000-8000-000000003062",
        "00000007-0000-4000-8000-000000003063"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000308",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      inventoryCode: "C8.12-C",
      kind: "computation",
      title: "C8.12 Accumulation Function Analysis",
      bodyMarkdown:
        "What this means:\nFor an integral-defined function with a non-linear upper limit, use FTC I and the chain rule. In the notes, if $G(x)=\\int_0^{x^2}f(t)\\,dt$, then\n\n$$G'(x)=2xf(x^2).$$\n\nFor the sine-integral integrand, this becomes $2\\sin(x^2)/x$ when $x\\ne0$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "G(x)=\\int_0^{x^2} f(t)\\,dt\\quad\\Rightarrow\\quad G'(x)=2x f(x^2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      inventoryCode: "C8.13-A",
      kind: "application",
      title: "C8.13 Maple Integration Commands",
      bodyMarkdown:
        "What this means:\nThe Maple command for an indefinite integral is shown as $\\texttt{int}(f(x),x)$. For a definite integral, include the range: $\\texttt{int}(f(x),x=a..b)$. If Maple leaves an integral unevaluated, the notes use $\\texttt{evalf}$ to request a decimal approximation. In this app, the Maple-style sandbox is local and math.js-backed, so Maple syntax is taught as course notation rather than as an external dependency.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\texttt{int}(f(x),x),\\qquad \\texttt{int}(f(x),x=a..b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000003081",
        "00000007-0000-4000-8000-000000003082",
        "00000007-0000-4000-8000-000000003083"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000310",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      inventoryCode: "C8.P-Q",
      kind: "computation",
      title: "C8 Problems Integration Review",
      bodyMarkdown:
        "What this means:\nThe Chapter 8 problem set mixes all integration skills: Riemann sums, signed area, integral properties, FTC I and II, indefinite integrals, substitution, integration by parts, improper integrals, comparison tests, integral-defined functions, and Maple notation. The exam habit is to classify the integral before calculating: definition, property, FTC, technique, or convergence test.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\text{Riemann sums}\\to\\text{FTC}\\to\\text{technique}\\to\\text{improper/comparison}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000003091",
        "00000007-0000-4000-8000-000000003092",
        "00000007-0000-4000-8000-000000003093"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000279",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      inventoryCode: "C8.1-D",
      title: "Recognise the Riemann integral",
      promptMarkdown:
        "Goal: Explain what it means for $I$ to be the Riemann integral of $f$ on $[a,b]$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: area under a curve; partition; Riemann sum; Riemann integral; integrability.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Choose any partition $P$ of $[a,b]$.",
        "Compute or estimate the lower sum $s_P(f)$ and upper sum $S_P(f)$.",
        "The same number $I$ must lie between those sums for every partition.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown:
        "The integral is the unique value forced by all possible lower and upper sums.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000280",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      inventoryCode: "C8.1-T",
      title: "Area under $x^2$ on $[0,1]$",
      promptMarkdown:
        "Goal: Use the course result for $f(x)=x^2$ on $[0,1]$ to state the area. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: area of regions with curved boundaries.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The lower sums tend to $1/3$.",
        "The upper sums also tend to $1/3$.",
        "The area is the only number trapped between them.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "The area is $\\int_0^1 x^2\\,dx=1/3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      inventoryCode: "C8.1-T",
      title: "Right-endpoint sum for $x^2$",
      promptMarkdown:
        "Goal: For $f(x)=x^2$ on $[0,1]$ with $n$ equal subintervals, write the right-endpoint sum. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: approximations of area using Riemann sums.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The width is $\\Delta x=1/n$.",
        "The right endpoint in the $k$th subinterval is $k/n$.",
        "Sum height times width over $k=1,\\ldots,n$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "The right sum is $\\sum_{k=1}^n (k/n)^2(1/n)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      inventoryCode: "C8.1-T",
      title: "Write an upper sum",
      promptMarkdown:
        "Goal: State the upper sum for a partition $P=\\{a_0,\\ldots,a_n\\}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: definition of area under the graph of a function and the Riemann integral.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use each subinterval width $a_k-a_{k-1}$.",
        "Multiply by the largest value $\\overline f_k$ on that subinterval.",
        "Add the products over all subintervals.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "$S_P(f)=\\sum_{k=1}^n (a_k-a_{k-1})\\overline f_k$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      inventoryCode: "C8.1-C",
      title: "Squeeze the area of $x^2$",
      promptMarkdown:
        "Goal: Use the lower and upper sums for $x^2$ on $[0,1]$ to find the integral. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Record the lower sum $1/3-1/(2n)+1/(6n^2)$.",
        "Record the upper sum $1/3+1/(2n)+1/(6n^2)$.",
        "Let $n\\to\\infty$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "Both estimates tend to $1/3$, so $\\int_0^1x^2\\,dx=1/3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      inventoryCode: "C8.2-H",
      title: "Apply the integrability theorem",
      promptMarkdown:
        "Goal: Decide whether a bounded function with one jump discontinuity on $[0,1]$ is Riemann integrable. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: bounded piecewise continuous functions on a closed interval are Riemann integrable.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "It is bounded on the closed interval.",
        "It is continuous except at finitely many points.",
        "Therefore it is piecewise continuous.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "The theorem applies, so the function is Riemann integrable.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      inventoryCode: "C8.2-C",
      title: "Evaluate a Riemann sum limit",
      promptMarkdown:
        "Goal: Evaluate $\\lim_{n\\to\\infty}\\sum_{k=1}^n (k/n)^2(1/n)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: evaluate definite integrals as limits of Riemann sums.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Rewrite the sum as $n^{-3}\\sum_{k=1}^n k^2$.",
        "Use $\\sum k^2=n(n+1)(2n+1)/6$.",
        "Take the limit as $n\\to\\infty$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "The limit is $1/3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000286",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      inventoryCode: "C8.3-D",
      title: "Net area for an odd function",
      promptMarkdown:
        "Goal: Find the signed area $\\int_{-1}^1 x\\,dx$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: signed area and orientation relative to the x-axis.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$x$ is positive on $(0,1)$ and negative on $(-1,0)$.",
        "The two triangular regions have equal geometric area.",
        "Signed contributions cancel.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "$\\int_{-1}^1x\\,dx=0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000287",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      inventoryCode: "C8.3-C",
      title: "Split at a zero",
      promptMarkdown:
        "Goal: Describe how to compute total area if $f$ changes sign at $c$ in $[a,b]$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: compute net signed area and separate positive/negative contributions.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Integrate on $[a,c]$ and $[c,b]$ separately.",
        "Decide the sign of $f$ on each interval.",
        "Add geometric areas, not signed contributions.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown:
        "Use $\\int_a^b |f(x)|\\,dx$, or split and make each region positive.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000288",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      inventoryCode: "C8.4-H",
      title: "Use interval additivity",
      promptMarkdown:
        "Goal: Rewrite $\\int_0^4 f(x)\\,dx$ by splitting at $2$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use the additivity property with $a=0$, $c=2$, $b=4$.",
        "Keep the same integrand on both intervals.",
        "Add the two definite integrals.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown:
        "$\\int_0^4 f(x)\\,dx=\\int_0^2 f(x)\\,dx+\\int_2^4 f(x)\\,dx$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000289",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      inventoryCode: "C8.4-C",
      title: "Reverse limits",
      promptMarkdown:
        "Goal: Evaluate $\\int_2^0 3\\,dx$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: simplify integrals using properties.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Reverse the limits to compare with $\\int_0^2 3\\,dx$.",
        "Insert a minus sign.",
        "Compute the rectangle area $3\\cdot2$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "$\\int_2^0 3\\,dx=-6$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000290",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      inventoryCode: "C8.5-H",
      title: "Differentiate an accumulation function",
      promptMarkdown:
        "Goal: Find $\\frac{d}{dx}\\int_0^x (t^2+1)\\,dt$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: first fundamental theorem of calculus for accumulation functions.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The integrand is continuous.",
        "The upper limit is exactly $x$.",
        "Apply the first fundamental theorem.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "$\\frac{d}{dx}\\int_0^x(t^2+1)\\,dt=x^2+1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      inventoryCode: "C8.5-C",
      title: "Use FTC I with the chain rule",
      promptMarkdown:
        "Goal: Differentiate $G(x)=\\int_1^{x^2}\\cos t\\,dt$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: differentiate functions defined by integrals.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Let $F(u)=\\int_1^u\\cos t\\,dt$.",
        "Then $F'(u)=\\cos u$.",
        "Apply the chain rule to $F(x^2)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "$G'(x)=2x\\cos(x^2)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      inventoryCode: "C8.6-H",
      title: "Evaluate with an antiderivative",
      promptMarkdown:
        "Goal: Evaluate $\\int_0^1 t^2\\,dt$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: second fundamental theorem of calculus/evaluation theorem.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Choose the antiderivative $F(t)=t^3/3$.",
        "Compute $F(1)-F(0)$.",
        "Simplify.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "$\\int_0^1t^2\\,dt=1/3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      inventoryCode: "C8.6-H",
      title: "Recover net change",
      promptMarkdown:
        "Goal: Simplify $\\int_2^x f'(t)\\,dt$ using the FTC corollary. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The integrand is a derivative.",
        "The lower limit is $2$ and the upper limit is $x$.",
        "Use net change.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "$\\int_2^x f'(t)\\,dt=f(x)-f(2)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      inventoryCode: "C8.6-C",
      title: "Evaluate a signed quadratic integral",
      promptMarkdown:
        "Goal: Evaluate the signed integral $\\int_0^4 (x-2)(x-4)\\,dx$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: evaluate definite integrals using antiderivatives.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Expand to $x^2-6x+8$.",
        "Use antiderivative $x^3/3-3x^2+8x$.",
        "Compute upper minus lower.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "The signed integral is $16/3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      inventoryCode: "C8.7-D",
      title: "State an antiderivative family",
      promptMarkdown:
        "Goal: Find $\\int x^2\\,dx$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: indefinite integral and constant of integration.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Increase the power by $1$.",
        "Divide by the new power.",
        "Add the constant of integration.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "$\\int x^2\\,dx=x^3/3+C$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000296",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      inventoryCode: "C8.7-H",
      title: "Separate an indefinite integral",
      promptMarkdown:
        "Goal: Explain how to begin $\\int(10x^4+8\\sin x-9e^x)\\,dx$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: linearity rules for indefinite integrals.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Split the sum into three integrals.",
        "Pull out the constants $10$, $8$, and $-9$.",
        "Apply the basic antiderivative table.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown:
        "Linearity reduces the expression to three standard antiderivatives.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000297",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      inventoryCode: "C8.7-C",
      title: "Integrate term by term",
      promptMarkdown:
        "Goal: Find $\\int(10x^4+8\\sin x-9e^x)\\,dx$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: use basic antiderivative rules.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$\\int10x^4\\,dx=2x^5$.",
        "$\\int8\\sin x\\,dx=-8\\cos x$.",
        "$\\int-9e^x\\,dx=-9e^x$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "$\\int(10x^4+8\\sin x-9e^x)\\,dx=2x^5-8\\cos x-9e^x+C$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000298",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      inventoryCode: "C8.8-H",
      title: "Use a direct substitution",
      promptMarkdown:
        "Goal: Evaluate $\\int(2x-3)\\cos(x^2-3x+4)\\,dx$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Let $u=x^2-3x+4$.",
        "Then $du=(2x-3)\\,dx$.",
        "Integrate $\\cos u$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "$\\int(2x-3)\\cos(x^2-3x+4)\\,dx=\\sin(x^2-3x+4)+C$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000299",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      inventoryCode: "C8.8-C",
      title: "Change the limits",
      promptMarkdown:
        "Goal: Evaluate $\\int_0^2 3x^2\\sqrt{1+x^3}\\,dx$ using $u=1+x^3$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: choose substitutions; change limits; evaluate substituted integrals.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute $du=3x^2\\,dx$.",
        "Change limits: $x=0$ gives $u=1$, and $x=2$ gives $u=9$.",
        "Integrate $u^{1/2}$ from $1$ to $9$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "The value is $52/3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000300",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      inventoryCode: "C8.9-H",
      title: "Set up integration by parts",
      promptMarkdown:
        "Goal: For $\\int xe^{2x}\\,dx$, choose $u$ and $dv$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: integration by parts formula.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Choose $u=x$ so $du=dx$.",
        "Choose $dv=e^{2x}\\,dx$ so $v=e^{2x}/2$.",
        "Substitute into $\\int u\\,dv=uv-\\int v\\,du$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown:
        "This gives $\\int xe^{2x}\\,dx=\\frac12xe^{2x}-\\frac12\\int e^{2x}\\,dx$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      inventoryCode: "C8.9-C",
      title: "Complete a by-parts integral",
      promptMarkdown:
        "Goal: Evaluate $\\int xe^{2x}\\,dx$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: choose u and dv; repeated parts.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Let $u=x$ and $dv=e^{2x}\\,dx$.",
        "Then $du=dx$ and $v=e^{2x}/2$.",
        "Apply $uv-\\int v\\,du$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "$\\int xe^{2x}\\,dx=\\frac12xe^{2x}-\\frac14e^{2x}+C$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      inventoryCode: "C8.10-D",
      title: "Write the defining limit",
      promptMarkdown:
        "Goal: Rewrite $\\int_1^\\infty f(x)\\,dx$ as a limit over finite intervals. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: improper integral over infinite intervals and with infinite discontinuities.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Replace the upper infinite endpoint by $R$.",
        "Integrate from $1$ to $R$.",
        "Let $R\\to\\infty$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown:
        "$\\int_1^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_1^R f(x)\\,dx$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      inventoryCode: "C8.10-H",
      title: "Classify a p-integral",
      promptMarkdown:
        "Goal: Decide whether $\\int_1^\\infty x^{-3/2}\\,dx$ converges. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: convergence and divergence of p-integrals.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Rewrite the integrand as $1/x^{3/2}$.",
        "Here $p=3/2$.",
        "Since $p>1$, the p-integral converges.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "$\\int_1^\\infty x^{-3/2}\\,dx$ converges.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      inventoryCode: "C8.10-C",
      title: "Compute an arctangent improper integral",
      promptMarkdown:
        "Goal: Evaluate $\\int_0^\\infty \\frac{1}{1+x^2}\\,dx$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: determine convergence/divergence by limits.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use antiderivative $\\tan^{-1}x$.",
        "Evaluate $\\tan^{-1}R-\\tan^{-1}0$.",
        "Let $R\\to\\infty$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "The integral equals $\\pi/2$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      inventoryCode: "C8.11-H",
      title: "Compare to a p-integral",
      promptMarkdown:
        "Goal: Show why $\\int_1^\\infty\\frac{1}{x^3+1}\\,dx$ converges. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: comparison and limit-comparison tests for improper integrals.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "For $x>1$, $x^3+1>x^3$.",
        "Therefore $0<1/(x^3+1)<1/x^3$.",
        "$\\int_1^\\infty1/x^3\\,dx$ converges.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown:
        "The comparison test proves $\\int_1^\\infty1/(x^3+1)\\,dx$ converges.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000306",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      inventoryCode: "C8.11-C",
      title: "Use limit comparison",
      promptMarkdown:
        "Goal: Classify $\\int_1^\\infty\\frac{1}{\\sqrt{1+x+x^2}}\\,dx$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: prove convergence/divergence using comparison.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compare with $g(x)=1/x$.",
        "The ratio tends to $1$.",
        "$\\int_1^\\infty1/x\\,dx$ diverges.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "By limit comparison, the given integral diverges.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000307",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      inventoryCode: "C8.12-A",
      title: "Find an initial value",
      promptMarkdown:
        "Goal: For $F(x)=\\int_0^x f(t)\\,dt$, find $F(0)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: functions defined by variable-limit integrals and their derivatives/properties.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The lower and upper limits are both $0$.",
        "A definite integral over a zero-width interval is $0$.",
        "No formula for $f$ is needed.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "$F(0)=0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000308",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      inventoryCode: "C8.12-C",
      title: "Differentiate a squared upper limit",
      promptMarkdown:
        "Goal: Differentiate $G(x)=\\int_0^{x^2}\\cos t\\,dt$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: analyze accumulation functions.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The outer accumulation derivative is $\\cos u$.",
        "The upper limit is $u=x^2$.",
        "Multiply by $du/dx=2x$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown: "$G'(x)=2x\\cos(x^2)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000309",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      inventoryCode: "C8.13-A",
      title: "Write a Maple definite integral command",
      promptMarkdown:
        "Goal: Write the Maple-style command for $\\int_2^\\infty \\frac{1}{x(\\ln x)^2}\\,dx$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Maple definite/indefinite integration and plotting integral functions.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use the command name $\\texttt{int}$.",
        "Put the integrand first.",
        "Use the range $x=2..infinity$ as the second argument.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown:
        "$\\texttt{int}(1/(x*log(x)^2),x=2..infinity)$ is the Maple-style command.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000310",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      inventoryCode: "C8.P-Q",
      title: "Choose an integration strategy",
      promptMarkdown:
        "Goal: Give a decision order for a mixed Chapter 8 integration problem. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Riemann sums, signed area, integral properties, FTC, indefinite integrals, substitution, parts, improper integrals, comparison tests, integral-defined functions, Maple.",
        "Write the formal anchor before calculating: $\\int_a^b f(x)\\,dx$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "First decide whether the problem asks for area, value, derivative, antiderivative, or convergence.",
        "Use FTC or basic properties before heavier techniques.",
        "For infinite intervals or singularities, set up the improper limit or comparison test.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting constants, limits, or convergence checks."
      ],
      conclusionMarkdown:
        "Correct classification is the fastest path through the C8 problem set.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000279",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      inventoryCode: "C8.1-D",
      title: "Practice set: C8.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002781",
        "00000007-0000-4000-8000-000000002782",
        "00000007-0000-4000-8000-000000002783",
        "00000007-0000-4000-8000-000000002784",
        "00000007-0000-4000-8000-000000002785"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000280",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      inventoryCode: "C8.1-T",
      title: "Practice set: C8.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002791",
        "00000007-0000-4000-8000-000000002792",
        "00000007-0000-4000-8000-000000002793",
        "00000007-0000-4000-8000-000000002794",
        "00000007-0000-4000-8000-000000002795"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      inventoryCode: "C8.1-T",
      title: "Practice set: C8.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002801",
        "00000007-0000-4000-8000-000000002802",
        "00000007-0000-4000-8000-000000002803",
        "00000007-0000-4000-8000-000000002804",
        "00000007-0000-4000-8000-000000002805"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      inventoryCode: "C8.1-T",
      title: "Practice set: C8.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002811",
        "00000007-0000-4000-8000-000000002812",
        "00000007-0000-4000-8000-000000002813",
        "00000007-0000-4000-8000-000000002814",
        "00000007-0000-4000-8000-000000002815"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      inventoryCode: "C8.1-C",
      title: "Practice set: C8.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002821",
        "00000007-0000-4000-8000-000000002822",
        "00000007-0000-4000-8000-000000002823",
        "00000007-0000-4000-8000-000000002824",
        "00000007-0000-4000-8000-000000002825"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      inventoryCode: "C8.2-H",
      title: "Practice set: C8.2-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002831",
        "00000007-0000-4000-8000-000000002832",
        "00000007-0000-4000-8000-000000002833"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      inventoryCode: "C8.2-C",
      title: "Practice set: C8.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002841",
        "00000007-0000-4000-8000-000000002842",
        "00000007-0000-4000-8000-000000002843",
        "00000007-0000-4000-8000-000000002844",
        "00000007-0000-4000-8000-000000002845"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000286",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      inventoryCode: "C8.3-D",
      title: "Practice set: C8.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002851",
        "00000007-0000-4000-8000-000000002852",
        "00000007-0000-4000-8000-000000002853",
        "00000007-0000-4000-8000-000000002854",
        "00000007-0000-4000-8000-000000002855"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000287",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      inventoryCode: "C8.3-C",
      title: "Practice set: C8.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002861",
        "00000007-0000-4000-8000-000000002862",
        "00000007-0000-4000-8000-000000002863",
        "00000007-0000-4000-8000-000000002864",
        "00000007-0000-4000-8000-000000002865"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000288",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      inventoryCode: "C8.4-H",
      title: "Practice set: C8.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002871",
        "00000007-0000-4000-8000-000000002872",
        "00000007-0000-4000-8000-000000002873",
        "00000007-0000-4000-8000-000000002874",
        "00000007-0000-4000-8000-000000002875"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000289",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      inventoryCode: "C8.4-C",
      title: "Practice set: C8.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002881",
        "00000007-0000-4000-8000-000000002882",
        "00000007-0000-4000-8000-000000002883",
        "00000007-0000-4000-8000-000000002884",
        "00000007-0000-4000-8000-000000002885"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000290",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      inventoryCode: "C8.5-H",
      title: "Practice set: C8.5-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002891",
        "00000007-0000-4000-8000-000000002892",
        "00000007-0000-4000-8000-000000002893",
        "00000007-0000-4000-8000-000000002894",
        "00000007-0000-4000-8000-000000002895"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      inventoryCode: "C8.5-C",
      title: "Practice set: C8.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002901",
        "00000007-0000-4000-8000-000000002902",
        "00000007-0000-4000-8000-000000002903",
        "00000007-0000-4000-8000-000000002904",
        "00000007-0000-4000-8000-000000002905"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      inventoryCode: "C8.6-H",
      title: "Practice set: C8.6-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002911",
        "00000007-0000-4000-8000-000000002912",
        "00000007-0000-4000-8000-000000002913",
        "00000007-0000-4000-8000-000000002914",
        "00000007-0000-4000-8000-000000002915"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      inventoryCode: "C8.6-H",
      title: "Practice set: C8.6-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002921",
        "00000007-0000-4000-8000-000000002922",
        "00000007-0000-4000-8000-000000002923",
        "00000007-0000-4000-8000-000000002924",
        "00000007-0000-4000-8000-000000002925"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      inventoryCode: "C8.6-C",
      title: "Practice set: C8.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002931",
        "00000007-0000-4000-8000-000000002932",
        "00000007-0000-4000-8000-000000002933",
        "00000007-0000-4000-8000-000000002934",
        "00000007-0000-4000-8000-000000002935"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      inventoryCode: "C8.7-D",
      title: "Practice set: C8.7-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002941",
        "00000007-0000-4000-8000-000000002942",
        "00000007-0000-4000-8000-000000002943",
        "00000007-0000-4000-8000-000000002944",
        "00000007-0000-4000-8000-000000002945"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000296",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      inventoryCode: "C8.7-H",
      title: "Practice set: C8.7-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002951",
        "00000007-0000-4000-8000-000000002952",
        "00000007-0000-4000-8000-000000002953",
        "00000007-0000-4000-8000-000000002954",
        "00000007-0000-4000-8000-000000002955"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000297",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      inventoryCode: "C8.7-C",
      title: "Practice set: C8.7-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002961",
        "00000007-0000-4000-8000-000000002962",
        "00000007-0000-4000-8000-000000002963",
        "00000007-0000-4000-8000-000000002964",
        "00000007-0000-4000-8000-000000002965"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000298",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      inventoryCode: "C8.8-H",
      title: "Practice set: C8.8-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002971",
        "00000007-0000-4000-8000-000000002972",
        "00000007-0000-4000-8000-000000002973",
        "00000007-0000-4000-8000-000000002974",
        "00000007-0000-4000-8000-000000002975"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000299",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      inventoryCode: "C8.8-C",
      title: "Practice set: C8.8-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002981",
        "00000007-0000-4000-8000-000000002982",
        "00000007-0000-4000-8000-000000002983",
        "00000007-0000-4000-8000-000000002984",
        "00000007-0000-4000-8000-000000002985"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000300",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      inventoryCode: "C8.9-H",
      title: "Practice set: C8.9-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002991",
        "00000007-0000-4000-8000-000000002992",
        "00000007-0000-4000-8000-000000002993"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      inventoryCode: "C8.9-C",
      title: "Practice set: C8.9-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003001",
        "00000007-0000-4000-8000-000000003002",
        "00000007-0000-4000-8000-000000003003",
        "00000007-0000-4000-8000-000000003004",
        "00000007-0000-4000-8000-000000003005"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      inventoryCode: "C8.10-D",
      title: "Practice set: C8.10-D",
      questionIds: [
        "00000007-0000-4000-8000-000000003011",
        "00000007-0000-4000-8000-000000003012",
        "00000007-0000-4000-8000-000000003013",
        "00000007-0000-4000-8000-000000003014",
        "00000007-0000-4000-8000-000000003015"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      inventoryCode: "C8.10-H",
      title: "Practice set: C8.10-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003021",
        "00000007-0000-4000-8000-000000003022",
        "00000007-0000-4000-8000-000000003023",
        "00000007-0000-4000-8000-000000003024",
        "00000007-0000-4000-8000-000000003025"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      inventoryCode: "C8.10-C",
      title: "Practice set: C8.10-C",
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
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      inventoryCode: "C8.11-H",
      title: "Practice set: C8.11-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003041",
        "00000007-0000-4000-8000-000000003042",
        "00000007-0000-4000-8000-000000003043"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000306",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      inventoryCode: "C8.11-C",
      title: "Practice set: C8.11-C",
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
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000307",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      inventoryCode: "C8.12-A",
      title: "Practice set: C8.12-A",
      questionIds: [
        "00000007-0000-4000-8000-000000003061",
        "00000007-0000-4000-8000-000000003062",
        "00000007-0000-4000-8000-000000003063"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000308",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      inventoryCode: "C8.12-C",
      title: "Practice set: C8.12-C",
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
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000309",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      inventoryCode: "C8.13-A",
      title: "Practice set: C8.13-A",
      questionIds: [
        "00000007-0000-4000-8000-000000003081",
        "00000007-0000-4000-8000-000000003082",
        "00000007-0000-4000-8000-000000003083"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000310",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      inventoryCode: "C8.P-Q",
      title: "Practice set: C8.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003091",
        "00000007-0000-4000-8000-000000003092",
        "00000007-0000-4000-8000-000000003093"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000002781",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.1-D: Type the definite integral notation for $f$ on $[a,b]$.",
      promptLatex: "f\\text{ integrable on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f(x)\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "The integral is the unique number trapped by all lower and upper sums.",
      solutionLatex: "\\int_a^b f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002782",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.1-D: Enter $\\int_0^1x^2\\,dx$ as a decimal approximation.",
      promptLatex: "\\int_0^1 x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The lower and upper sums both tend to $1/3$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002783",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.1-D: Choose the correct meaning of a partition.",
      promptLatex: "P=\\{a_0,\\ldots,a_n\\}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002783-a",
          label: "A",
          bodyMarkdown:
            "A partition is an ordered finite list $a=a_0<a_1<\\cdots<a_n=b$."
        },
        {
          id: "00000007-0000-4000-8000-000000002783-b",
          label: "B",
          bodyMarkdown: "A partition is a single sample point chosen inside $[a,b]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002783-c",
          label: "C",
          bodyMarkdown:
            "A partition is the antiderivative used to evaluate the integral."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002783-a"]
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "Partitions cut the interval into subintervals for lower and upper sums.",
      solutionLatex: "a=a_0<a_1<\\cdots<a_n=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002784",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C8.1-D: Fill the right-endpoint upper-sum setup for $x^2$ on $[0,1]$.",
      promptLatex: "f(x)=x^2,\\quad [0,1],\\quad P_n=\\{0,1/n,\\ldots,1\\}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000027991",
            promptMarkdown: "Rectangle width.",
            acceptedLatex: ["\\frac1n", "1/n"],
            hintMarkdown:
              "There are $n$ equal subintervals in an interval of length $1$."
          },
          {
            id: "00000012-0000-4000-8000-000000027992",
            promptMarkdown: "Height in the $k$th rectangle.",
            acceptedLatex: ["\\left(\\frac{k}{n}\\right)^2", "(k/n)^2"],
            hintMarkdown: "Use the right endpoint $k/n$ in $f(x)=x^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000027993",
            promptMarkdown: "Simplified upper sum.",
            acceptedLatex: [
              "\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
              "1/3+1/(2n)+1/(6n^2)"
            ],
            hintMarkdown: "Use the notes' simplification of the upper sum."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Letting $n\\to\\infty$ gives area $1/3$.",
      solutionLatex: "S_{P_n}(f)=\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002785",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.1-D: Type the lower/upper sum trapping condition for the Riemann integral.",
      promptLatex: "I=\\int_a^b f",
      validation: {
        kind: "latex",
        acceptedLatex: ["s_P(f)\\le I\\le S_P(f)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This must hold for every partition $P$.",
      solutionLatex: "s_P(f)\\le I\\le S_P(f)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002791",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Type the definite integral notation for $f$ on $[a,b]$.",
      promptLatex: "f\\text{ integrable on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f(x)\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "The integral is the unique number trapped by all lower and upper sums.",
      solutionLatex: "\\int_a^b f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "application",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002792",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Enter $\\int_0^1x^2\\,dx$ as a decimal approximation.",
      promptLatex: "\\int_0^1 x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The lower and upper sums both tend to $1/3$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "application",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002793",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Choose the correct meaning of a partition.",
      promptLatex: "P=\\{a_0,\\ldots,a_n\\}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002793-a",
          label: "A",
          bodyMarkdown:
            "A partition is an ordered finite list $a=a_0<a_1<\\cdots<a_n=b$."
        },
        {
          id: "00000007-0000-4000-8000-000000002793-b",
          label: "B",
          bodyMarkdown: "A partition is a single sample point chosen inside $[a,b]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002793-c",
          label: "C",
          bodyMarkdown:
            "A partition is the antiderivative used to evaluate the integral."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002793-a"]
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "Partitions cut the interval into subintervals for lower and upper sums.",
      solutionLatex: "a=a_0<a_1<\\cdots<a_n=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "application",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002794",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C8.1-T: Fill the right-endpoint upper-sum setup for $x^2$ on $[0,1]$.",
      promptLatex: "f(x)=x^2,\\quad [0,1],\\quad P_n=\\{0,1/n,\\ldots,1\\}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028091",
            promptMarkdown: "Rectangle width.",
            acceptedLatex: ["\\frac1n", "1/n"],
            hintMarkdown:
              "There are $n$ equal subintervals in an interval of length $1$."
          },
          {
            id: "00000012-0000-4000-8000-000000028092",
            promptMarkdown: "Height in the $k$th rectangle.",
            acceptedLatex: ["\\left(\\frac{k}{n}\\right)^2", "(k/n)^2"],
            hintMarkdown: "Use the right endpoint $k/n$ in $f(x)=x^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000028093",
            promptMarkdown: "Simplified upper sum.",
            acceptedLatex: [
              "\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
              "1/3+1/(2n)+1/(6n^2)"
            ],
            hintMarkdown: "Use the notes' simplification of the upper sum."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Letting $n\\to\\infty$ gives area $1/3$.",
      solutionLatex: "S_{P_n}(f)=\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "application",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002795",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.1-T: Type the lower/upper sum trapping condition for the Riemann integral.",
      promptLatex: "I=\\int_a^b f",
      validation: {
        kind: "latex",
        acceptedLatex: ["s_P(f)\\le I\\le S_P(f)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This must hold for every partition $P$.",
      solutionLatex: "s_P(f)\\le I\\le S_P(f)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "application",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002801",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Type the definite integral notation for $f$ on $[a,b]$.",
      promptLatex: "f\\text{ integrable on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f(x)\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "The integral is the unique number trapped by all lower and upper sums.",
      solutionLatex: "\\int_a^b f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002802",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Enter $\\int_0^1x^2\\,dx$ as a decimal approximation.",
      promptLatex: "\\int_0^1 x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The lower and upper sums both tend to $1/3$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002803",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Choose the correct meaning of a partition.",
      promptLatex: "P=\\{a_0,\\ldots,a_n\\}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002803-a",
          label: "A",
          bodyMarkdown:
            "A partition is an ordered finite list $a=a_0<a_1<\\cdots<a_n=b$."
        },
        {
          id: "00000007-0000-4000-8000-000000002803-b",
          label: "B",
          bodyMarkdown: "A partition is a single sample point chosen inside $[a,b]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002803-c",
          label: "C",
          bodyMarkdown:
            "A partition is the antiderivative used to evaluate the integral."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002803-a"]
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "Partitions cut the interval into subintervals for lower and upper sums.",
      solutionLatex: "a=a_0<a_1<\\cdots<a_n=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002804",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C8.1-T: Fill the right-endpoint upper-sum setup for $x^2$ on $[0,1]$.",
      promptLatex: "f(x)=x^2,\\quad [0,1],\\quad P_n=\\{0,1/n,\\ldots,1\\}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028191",
            promptMarkdown: "Rectangle width.",
            acceptedLatex: ["\\frac1n", "1/n"],
            hintMarkdown:
              "There are $n$ equal subintervals in an interval of length $1$."
          },
          {
            id: "00000012-0000-4000-8000-000000028192",
            promptMarkdown: "Height in the $k$th rectangle.",
            acceptedLatex: ["\\left(\\frac{k}{n}\\right)^2", "(k/n)^2"],
            hintMarkdown: "Use the right endpoint $k/n$ in $f(x)=x^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000028193",
            promptMarkdown: "Simplified upper sum.",
            acceptedLatex: [
              "\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
              "1/3+1/(2n)+1/(6n^2)"
            ],
            hintMarkdown: "Use the notes' simplification of the upper sum."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Letting $n\\to\\infty$ gives area $1/3$.",
      solutionLatex: "S_{P_n}(f)=\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002805",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.1-T: Type the lower/upper sum trapping condition for the Riemann integral.",
      promptLatex: "I=\\int_a^b f",
      validation: {
        kind: "latex",
        acceptedLatex: ["s_P(f)\\le I\\le S_P(f)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This must hold for every partition $P$.",
      solutionLatex: "s_P(f)\\le I\\le S_P(f)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002811",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Type the definite integral notation for $f$ on $[a,b]$.",
      promptLatex: "f\\text{ integrable on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f(x)\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "The integral is the unique number trapped by all lower and upper sums.",
      solutionLatex: "\\int_a^b f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002812",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Enter $\\int_0^1x^2\\,dx$ as a decimal approximation.",
      promptLatex: "\\int_0^1 x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The lower and upper sums both tend to $1/3$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002813",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Choose the correct meaning of a partition.",
      promptLatex: "P=\\{a_0,\\ldots,a_n\\}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002813-a",
          label: "A",
          bodyMarkdown:
            "A partition is an ordered finite list $a=a_0<a_1<\\cdots<a_n=b$."
        },
        {
          id: "00000007-0000-4000-8000-000000002813-b",
          label: "B",
          bodyMarkdown: "A partition is a single sample point chosen inside $[a,b]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002813-c",
          label: "C",
          bodyMarkdown:
            "A partition is the antiderivative used to evaluate the integral."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002813-a"]
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "Partitions cut the interval into subintervals for lower and upper sums.",
      solutionLatex: "a=a_0<a_1<\\cdots<a_n=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002814",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C8.1-T: Fill the right-endpoint upper-sum setup for $x^2$ on $[0,1]$.",
      promptLatex: "f(x)=x^2,\\quad [0,1],\\quad P_n=\\{0,1/n,\\ldots,1\\}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028291",
            promptMarkdown: "Rectangle width.",
            acceptedLatex: ["\\frac1n", "1/n"],
            hintMarkdown:
              "There are $n$ equal subintervals in an interval of length $1$."
          },
          {
            id: "00000012-0000-4000-8000-000000028292",
            promptMarkdown: "Height in the $k$th rectangle.",
            acceptedLatex: ["\\left(\\frac{k}{n}\\right)^2", "(k/n)^2"],
            hintMarkdown: "Use the right endpoint $k/n$ in $f(x)=x^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000028293",
            promptMarkdown: "Simplified upper sum.",
            acceptedLatex: [
              "\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
              "1/3+1/(2n)+1/(6n^2)"
            ],
            hintMarkdown: "Use the notes' simplification of the upper sum."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Letting $n\\to\\infty$ gives area $1/3$.",
      solutionLatex: "S_{P_n}(f)=\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002815",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.1-T: Type the lower/upper sum trapping condition for the Riemann integral.",
      promptLatex: "I=\\int_a^b f",
      validation: {
        kind: "latex",
        acceptedLatex: ["s_P(f)\\le I\\le S_P(f)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This must hold for every partition $P$.",
      solutionLatex: "s_P(f)\\le I\\le S_P(f)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002821",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.1-C: Type the definite integral notation for $f$ on $[a,b]$.",
      promptLatex: "f\\text{ integrable on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f(x)\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "The integral is the unique number trapped by all lower and upper sums.",
      solutionLatex: "\\int_a^b f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002822",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.1-C: Enter $\\int_0^1x^2\\,dx$ as a decimal approximation.",
      promptLatex: "\\int_0^1 x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The lower and upper sums both tend to $1/3$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002823",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.1-C: Choose the correct meaning of a partition.",
      promptLatex: "P=\\{a_0,\\ldots,a_n\\}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002823-a",
          label: "A",
          bodyMarkdown:
            "A partition is an ordered finite list $a=a_0<a_1<\\cdots<a_n=b$."
        },
        {
          id: "00000007-0000-4000-8000-000000002823-b",
          label: "B",
          bodyMarkdown: "A partition is a single sample point chosen inside $[a,b]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002823-c",
          label: "C",
          bodyMarkdown:
            "A partition is the antiderivative used to evaluate the integral."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002823-a"]
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "Partitions cut the interval into subintervals for lower and upper sums.",
      solutionLatex: "a=a_0<a_1<\\cdots<a_n=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002824",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C8.1-C: Fill the right-endpoint upper-sum setup for $x^2$ on $[0,1]$.",
      promptLatex: "f(x)=x^2,\\quad [0,1],\\quad P_n=\\{0,1/n,\\ldots,1\\}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028391",
            promptMarkdown: "Rectangle width.",
            acceptedLatex: ["\\frac1n", "1/n"],
            hintMarkdown:
              "There are $n$ equal subintervals in an interval of length $1$."
          },
          {
            id: "00000012-0000-4000-8000-000000028392",
            promptMarkdown: "Height in the $k$th rectangle.",
            acceptedLatex: ["\\left(\\frac{k}{n}\\right)^2", "(k/n)^2"],
            hintMarkdown: "Use the right endpoint $k/n$ in $f(x)=x^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000028393",
            promptMarkdown: "Simplified upper sum.",
            acceptedLatex: [
              "\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
              "1/3+1/(2n)+1/(6n^2)"
            ],
            hintMarkdown: "Use the notes' simplification of the upper sum."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Letting $n\\to\\infty$ gives area $1/3$.",
      solutionLatex: "S_{P_n}(f)=\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002825",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.1-C: Type the lower/upper sum trapping condition for the Riemann integral.",
      promptLatex: "I=\\int_a^b f",
      validation: {
        kind: "latex",
        acceptedLatex: ["s_P(f)\\le I\\le S_P(f)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.1 Area and Riemann integral: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This must hold for every partition $P$.",
      solutionLatex: "s_P(f)\\le I\\le S_P(f)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002831",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C8.2-H: Type the C8.2 integrability theorem in compact Maple-style input form.",
      promptLatex: "[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "f\\text{ bounded and piecewise continuous}\\Rightarrow f\\text{ integrable}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.2 Integration using Riemann sums: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "Bounded piecewise continuous functions on closed intervals are Riemann integrable.",
      solutionLatex:
        "f\\text{ bounded and piecewise continuous}\\Rightarrow f\\text{ integrable}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ],
      tags: ["C8", "C8.2", "theorem", "C8.2-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002832",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown: "C8.2-H: Evaluate the Riemann sum limit as a decimal.",
      promptLatex:
        "\\lim_{n\\to\\infty}\\sum_{k=1}^n\\left(\\frac{k}{n}\\right)^2\\frac1n",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.2 Integration using Riemann sums: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This is the standard Riemann sum for $\\int_0^1x^2\\,dx$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ],
      tags: ["C8", "C8.2", "theorem", "C8.2-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002833",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "C8.2-H: Choose why the notes' rational/irrational function fails.",
      promptLatex: "f(x)=2\\text{ on }\\mathbb Q,\\quad f(x)=1\\text{ otherwise}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002833-a",
          label: "A",
          bodyMarkdown:
            "The rational/irrational example is not Riemann integrable because upper and lower sums stay apart."
        },
        {
          id: "00000007-0000-4000-8000-000000002833-b",
          label: "B",
          bodyMarkdown: "It is not integrable only because it has no antiderivative."
        },
        {
          id: "00000007-0000-4000-8000-000000002833-c",
          label: "C",
          bodyMarkdown: "It is integrable because every bounded function is integrable."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002833-a"]
      },
      hints: [
        "Use the C8 method from C8.2 Integration using Riemann sums: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "Every interval contains rational and irrational numbers, so the sums cannot squeeze together.",
      solutionLatex: "S_P(f)=2(b-a),\\quad s_P(f)=1(b-a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ],
      tags: ["C8", "C8.2", "theorem", "C8.2-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002841",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.2-C: Type the C8.2 integrability theorem in compact Maple-style input form.",
      promptLatex: "[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "f\\text{ bounded and piecewise continuous}\\Rightarrow f\\text{ integrable}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.2 Integration using Riemann sums: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "Bounded piecewise continuous functions on closed intervals are Riemann integrable.",
      solutionLatex:
        "f\\text{ bounded and piecewise continuous}\\Rightarrow f\\text{ integrable}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      tags: [
        "C8",
        "C8.2",
        "computation",
        "C8.2-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002842",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.2-C: Evaluate the Riemann sum limit as a decimal.",
      promptLatex:
        "\\lim_{n\\to\\infty}\\sum_{k=1}^n\\left(\\frac{k}{n}\\right)^2\\frac1n",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.2 Integration using Riemann sums: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This is the standard Riemann sum for $\\int_0^1x^2\\,dx$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      tags: [
        "C8",
        "C8.2",
        "computation",
        "C8.2-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002843",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "C8.2-C: Choose why the notes' rational/irrational function fails.",
      promptLatex: "f(x)=2\\text{ on }\\mathbb Q,\\quad f(x)=1\\text{ otherwise}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002843-a",
          label: "A",
          bodyMarkdown:
            "The rational/irrational example is not Riemann integrable because upper and lower sums stay apart."
        },
        {
          id: "00000007-0000-4000-8000-000000002843-b",
          label: "B",
          bodyMarkdown: "It is not integrable only because it has no antiderivative."
        },
        {
          id: "00000007-0000-4000-8000-000000002843-c",
          label: "C",
          bodyMarkdown: "It is integrable because every bounded function is integrable."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002843-a"]
      },
      hints: [
        "Use the C8 method from C8.2 Integration using Riemann sums: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "Every interval contains rational and irrational numbers, so the sums cannot squeeze together.",
      solutionLatex: "S_P(f)=2(b-a),\\quad s_P(f)=1(b-a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      tags: [
        "C8",
        "C8.2",
        "computation",
        "C8.2-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002844",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C8.2-C: Fill the Riemann-sum limit calculation for $x^2$ on $[0,1]$.",
      promptLatex: "\\int_0^1x^2\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028591",
            promptMarkdown: "Sum rewritten before using the square-sum formula.",
            acceptedLatex: ["\\frac{1}{n^3}\\sum_{k=1}^n k^2"],
            hintMarkdown: "Pull $1/n^3$ outside the sum."
          },
          {
            id: "00000012-0000-4000-8000-000000028592",
            promptMarkdown: "Formula for $\\sum_{k=1}^n k^2$.",
            acceptedLatex: ["\\frac{n(n+1)(2n+1)}{6}"],
            hintMarkdown: "Use the standard formula for $\\sum k^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000028593",
            promptMarkdown: "Limit.",
            acceptedLatex: ["\\frac13", "1/3"],
            hintMarkdown: "Keep only the leading-order term as $n\\to\\infty$."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.2 Integration using Riemann sums: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The Riemann sum converges to $1/3$.",
      solutionLatex: "\\int_0^1x^2\\,dx=\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      tags: [
        "C8",
        "C8.2",
        "computation",
        "C8.2-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002845",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.2-C: Type the value of $\\int_a^b C\\,dx$.",
      promptLatex: "\\int_a^b C\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["C(b-a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.2 Integration using Riemann sums: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The graph is a rectangle of height $C$ and width $b-a$.",
      solutionLatex: "C(b-a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      tags: [
        "C8",
        "C8.2",
        "computation",
        "C8.2-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002851",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.3-D: Type the signed-area interpretation in compact form.",
      promptLatex: "\\text{signed area}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{area above}-\\text{area below}", "\\int_a^b f(x)\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.3 Signed area: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "Positive regions above the axis and negative regions below the axis are counted with signs.",
      solutionLatex: "\\text{area above}-\\text{area below}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "definition",
        "C8.3-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002852",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.3-D: Enter the signed area $\\int_{-1}^1x\\,dx$.",
      promptLatex: "\\int_{-1}^1 x\\,dx",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.3 Signed area: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The integrand is odd and the interval is symmetric.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "definition",
        "C8.3-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002853",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.3-D: Choose the correct total-area method.",
      promptLatex: "f\\text{ changes sign}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002853-a",
          label: "A",
          bodyMarkdown: "Total geometric area is $\\int_a^b |f(x)|\\,dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000002853-b",
          label: "B",
          bodyMarkdown:
            "Total geometric area is always the same as $\\int_a^b f(x)\\,dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000002853-c",
          label: "C",
          bodyMarkdown:
            "Total geometric area is found by ignoring intervals where $f<0$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002853-a"]
      },
      hints: [
        "Use the C8 method from C8.3 Signed area: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Absolute value flips below-axis regions positive.",
      solutionLatex: "\\int_a^b |f(x)|\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "definition",
        "C8.3-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002854",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.3-D: Fill the split formula for total area.",
      promptLatex: "f\\ge0\\text{ on }[a,c],\\quad f\\le0\\text{ on }[c,b]",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028691",
            promptMarkdown: "Positive-region contribution.",
            acceptedLatex: ["\\int_a^c f(x)\\,dx"],
            hintMarkdown: "The first region is already above the axis."
          },
          {
            id: "00000012-0000-4000-8000-000000028692",
            promptMarkdown: "Below-axis contribution as a positive area.",
            acceptedLatex: ["-\\int_c^b f(x)\\,dx"],
            hintMarkdown: "The signed integral on $[c,b]$ is negative, so flip it."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.3 Signed area: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The split keeps both geometric areas positive.",
      solutionLatex: "\\text{area}=\\int_a^c f(x)\\,dx-\\int_c^b f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "definition",
        "C8.3-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002855",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.3-D: Type the integral that gives total geometric area.",
      promptLatex: "\\text{total area}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b |f(x)|\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.3 Signed area: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Use absolute value when the graph can lie below the axis.",
      solutionLatex: "\\int_a^b |f(x)|\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "definition",
        "C8.3-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002861",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.3-C: Type the signed-area interpretation in compact form.",
      promptLatex: "\\text{signed area}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{area above}-\\text{area below}", "\\int_a^b f(x)\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.3 Signed area: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "Positive regions above the axis and negative regions below the axis are counted with signs.",
      solutionLatex: "\\text{area above}-\\text{area below}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "computation",
        "C8.3-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002862",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.3-C: Enter the signed area $\\int_{-1}^1x\\,dx$.",
      promptLatex: "\\int_{-1}^1 x\\,dx",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.3 Signed area: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The integrand is odd and the interval is symmetric.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "computation",
        "C8.3-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002863",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.3-C: Choose the correct total-area method.",
      promptLatex: "f\\text{ changes sign}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002863-a",
          label: "A",
          bodyMarkdown: "Total geometric area is $\\int_a^b |f(x)|\\,dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000002863-b",
          label: "B",
          bodyMarkdown:
            "Total geometric area is always the same as $\\int_a^b f(x)\\,dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000002863-c",
          label: "C",
          bodyMarkdown:
            "Total geometric area is found by ignoring intervals where $f<0$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002863-a"]
      },
      hints: [
        "Use the C8 method from C8.3 Signed area: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Absolute value flips below-axis regions positive.",
      solutionLatex: "\\int_a^b |f(x)|\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "computation",
        "C8.3-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002864",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.3-C: Fill the split formula for total area.",
      promptLatex: "f\\ge0\\text{ on }[a,c],\\quad f\\le0\\text{ on }[c,b]",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028791",
            promptMarkdown: "Positive-region contribution.",
            acceptedLatex: ["\\int_a^c f(x)\\,dx"],
            hintMarkdown: "The first region is already above the axis."
          },
          {
            id: "00000012-0000-4000-8000-000000028792",
            promptMarkdown: "Below-axis contribution as a positive area.",
            acceptedLatex: ["-\\int_c^b f(x)\\,dx"],
            hintMarkdown: "The signed integral on $[c,b]$ is negative, so flip it."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.3 Signed area: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The split keeps both geometric areas positive.",
      solutionLatex: "\\text{area}=\\int_a^c f(x)\\,dx-\\int_c^b f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "computation",
        "C8.3-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002865",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.3-C: Type the integral that gives total geometric area.",
      promptLatex: "\\text{total area}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b |f(x)|\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.3 Signed area: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Use absolute value when the graph can lie below the axis.",
      solutionLatex: "\\int_a^b |f(x)|\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "computation",
        "C8.3-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002871",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.4-H: Type the linearity rule for definite integrals.",
      promptLatex: "\\alpha f+\\beta g",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\int_a^b(\\alpha f+\\beta g)=\\alpha\\int_a^b f+\\beta\\int_a^b g"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.4 Basic properties: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "Linearity lets constants and sums be handled before evaluating.",
      solutionLatex:
        "\\int_a^b(\\alpha f+\\beta g)=\\alpha\\int_a^b f+\\beta\\int_a^b g",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      tags: ["C8", "C8.4", "theorem", "C8.4-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002872",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.4-H: Evaluate $\\int_2^0 3\\,dx$.",
      promptLatex: "\\int_2^0 3\\,dx",
      validation: {
        kind: "numeric",
        expected: -6,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.4 Basic properties: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Reversing limits gives $-\\int_0^2 3\\,dx=-6$.",
      solutionLatex: "-6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      tags: ["C8", "C8.4", "theorem", "C8.4-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002873",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.4-H: Choose the correct comparison property.",
      promptLatex: "f\\le g",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002873-a",
          label: "A",
          bodyMarkdown: "If $f\\le g$ on $[a,b]$, then $\\int_a^b f\\le\\int_a^b g$."
        },
        {
          id: "00000007-0000-4000-8000-000000002873-b",
          label: "B",
          bodyMarkdown: "If $f\\le g$, then $\\int_a^b f\\ge\\int_a^b g$."
        },
        {
          id: "00000007-0000-4000-8000-000000002873-c",
          label: "C",
          bodyMarkdown: "Comparison only works when both functions are constant."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002873-a"]
      },
      hints: [
        "Use the C8 method from C8.4 Basic properties: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The integral preserves order over the same interval.",
      solutionLatex: "\\int_a^b f\\le\\int_a^b g",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      tags: ["C8", "C8.4", "theorem", "C8.4-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002874",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.4-H: Fill the integral bounds forced by $m\\le f\\le M$.",
      promptLatex: "m\\le f(x)\\le M\\quad(a\\le x\\le b)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028891",
            promptMarkdown: "Lower comparison integral.",
            acceptedLatex: ["\\int_a^b m\\,dx"],
            hintMarkdown: "Integrate the lower constant bound."
          },
          {
            id: "00000012-0000-4000-8000-000000028892",
            promptMarkdown: "Upper comparison integral.",
            acceptedLatex: ["\\int_a^b M\\,dx"],
            hintMarkdown: "Integrate the upper constant bound."
          },
          {
            id: "00000012-0000-4000-8000-000000028893",
            promptMarkdown: "Final bound.",
            acceptedLatex: ["m(b-a)\\le\\int_a^b f(x)\\,dx\\le M(b-a)"],
            hintMarkdown: "Evaluate the constant integrals."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.4 Basic properties: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This is the bounding property from Proposition 8.4.1.",
      solutionLatex: "m(b-a)\\le\\int_a^b f(x)\\,dx\\le M(b-a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      tags: ["C8", "C8.4", "theorem", "C8.4-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.4-H: Type the interval-additivity rule.",
      promptLatex: "a,c,b",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f=\\int_a^c f+\\int_c^b f"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.4 Basic properties: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The rule holds with the sign conventions for reversed limits.",
      solutionLatex: "\\int_a^b f=\\int_a^c f+\\int_c^b f",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      tags: ["C8", "C8.4", "theorem", "C8.4-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002881",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.4-C: Type the linearity rule for definite integrals.",
      promptLatex: "\\alpha f+\\beta g",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\int_a^b(\\alpha f+\\beta g)=\\alpha\\int_a^b f+\\beta\\int_a^b g"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.4 Basic properties: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "Linearity lets constants and sums be handled before evaluating.",
      solutionLatex:
        "\\int_a^b(\\alpha f+\\beta g)=\\alpha\\int_a^b f+\\beta\\int_a^b g",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      tags: [
        "C8",
        "C8.4",
        "computation",
        "C8.4-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002882",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.4-C: Evaluate $\\int_2^0 3\\,dx$.",
      promptLatex: "\\int_2^0 3\\,dx",
      validation: {
        kind: "numeric",
        expected: -6,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.4 Basic properties: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Reversing limits gives $-\\int_0^2 3\\,dx=-6$.",
      solutionLatex: "-6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      tags: [
        "C8",
        "C8.4",
        "computation",
        "C8.4-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002883",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.4-C: Choose the correct comparison property.",
      promptLatex: "f\\le g",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002883-a",
          label: "A",
          bodyMarkdown: "If $f\\le g$ on $[a,b]$, then $\\int_a^b f\\le\\int_a^b g$."
        },
        {
          id: "00000007-0000-4000-8000-000000002883-b",
          label: "B",
          bodyMarkdown: "If $f\\le g$, then $\\int_a^b f\\ge\\int_a^b g$."
        },
        {
          id: "00000007-0000-4000-8000-000000002883-c",
          label: "C",
          bodyMarkdown: "Comparison only works when both functions are constant."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002883-a"]
      },
      hints: [
        "Use the C8 method from C8.4 Basic properties: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The integral preserves order over the same interval.",
      solutionLatex: "\\int_a^b f\\le\\int_a^b g",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      tags: [
        "C8",
        "C8.4",
        "computation",
        "C8.4-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002884",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.4-C: Fill the integral bounds forced by $m\\le f\\le M$.",
      promptLatex: "m\\le f(x)\\le M\\quad(a\\le x\\le b)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028991",
            promptMarkdown: "Lower comparison integral.",
            acceptedLatex: ["\\int_a^b m\\,dx"],
            hintMarkdown: "Integrate the lower constant bound."
          },
          {
            id: "00000012-0000-4000-8000-000000028992",
            promptMarkdown: "Upper comparison integral.",
            acceptedLatex: ["\\int_a^b M\\,dx"],
            hintMarkdown: "Integrate the upper constant bound."
          },
          {
            id: "00000012-0000-4000-8000-000000028993",
            promptMarkdown: "Final bound.",
            acceptedLatex: ["m(b-a)\\le\\int_a^b f(x)\\,dx\\le M(b-a)"],
            hintMarkdown: "Evaluate the constant integrals."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.4 Basic properties: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This is the bounding property from Proposition 8.4.1.",
      solutionLatex: "m(b-a)\\le\\int_a^b f(x)\\,dx\\le M(b-a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      tags: [
        "C8",
        "C8.4",
        "computation",
        "C8.4-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002885",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.4-C: Type the interval-additivity rule.",
      promptLatex: "a,c,b",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f=\\int_a^c f+\\int_c^b f"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.4 Basic properties: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The rule holds with the sign conventions for reversed limits.",
      solutionLatex: "\\int_a^b f=\\int_a^c f+\\int_c^b f",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      tags: [
        "C8",
        "C8.4",
        "computation",
        "C8.4-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002891",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.5-H: Type the first fundamental theorem derivative formula.",
      promptLatex: "F(x)=\\int_a^x f(t)\\,dt",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{d}{dx}\\int_a^x f(t)\\,dt=f(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.5 First fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Continuity of $f$ gives $F'(x)=f(x)$.",
      solutionLatex: "\\frac{d}{dx}\\int_a^x f(t)\\,dt=f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      tags: ["C8", "C8.5", "theorem", "C8.5-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002892",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.5-H: Enter $F'(2)$.",
      promptLatex: "F(x)=\\int_0^x(t^2+1)\\,dt",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.5 First fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "FTC I gives $F'(x)=x^2+1$, so $F'(2)=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      tags: ["C8", "C8.5", "theorem", "C8.5-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002893",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.5-H: Choose the correct dummy-variable statement.",
      promptLatex: "\\int_a^x f(t)\\,dt",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002893-a",
          label: "A",
          bodyMarkdown:
            "The integration variable inside $\\int_a^x f(t)\\,dt$ is a dummy variable."
        },
        {
          id: "00000007-0000-4000-8000-000000002893-b",
          label: "B",
          bodyMarkdown: "The dummy variable must always match the upper limit."
        },
        {
          id: "00000007-0000-4000-8000-000000002893-c",
          label: "C",
          bodyMarkdown: "Changing $t$ to another dummy variable changes the function."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002893-a"]
      },
      hints: [
        "Use the C8 method from C8.5 First fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "The upper limit is the active variable; $t$ is local to the integral.",
      solutionLatex: "\\text{dummy variable}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      tags: ["C8", "C8.5", "theorem", "C8.5-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002894",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.5-H: Fill the FTC I differentiation.",
      promptLatex: "\\frac{d}{dx}\\int_0^x\\cos t\\,dt",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029091",
            promptMarkdown: "Integrand.",
            acceptedLatex: ["f(t)=\\cos t"],
            hintMarkdown: "Identify the integrand."
          },
          {
            id: "00000012-0000-4000-8000-000000029092",
            promptMarkdown: "Upper limit.",
            acceptedLatex: ["x"],
            hintMarkdown: "The upper limit is exactly the outer variable."
          },
          {
            id: "00000012-0000-4000-8000-000000029093",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\cos x"],
            hintMarkdown: "Substitute the upper limit into the integrand."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.5 First fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "No antiderivative needs to be written.",
      solutionLatex: "\\frac{d}{dx}\\int_0^x\\cos t\\,dt=\\cos x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      tags: ["C8", "C8.5", "theorem", "C8.5-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002895",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.5-H: Type the standard area-function definition.",
      promptLatex: "\\text{area function}",
      validation: {
        kind: "latex",
        acceptedLatex: ["F(x)=\\int_a^x f(t)\\,dt"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.5 First fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This is the accumulation function used in FTC I.",
      solutionLatex: "F(x)=\\int_a^x f(t)\\,dt",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      tags: ["C8", "C8.5", "theorem", "C8.5-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002901",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.5-C: Type the first fundamental theorem derivative formula.",
      promptLatex: "F(x)=\\int_a^x f(t)\\,dt",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{d}{dx}\\int_a^x f(t)\\,dt=f(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.5 First fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Continuity of $f$ gives $F'(x)=f(x)$.",
      solutionLatex: "\\frac{d}{dx}\\int_a^x f(t)\\,dt=f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      tags: [
        "C8",
        "C8.5",
        "computation",
        "C8.5-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002902",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.5-C: Enter $F'(2)$.",
      promptLatex: "F(x)=\\int_0^x(t^2+1)\\,dt",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.5 First fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "FTC I gives $F'(x)=x^2+1$, so $F'(2)=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      tags: [
        "C8",
        "C8.5",
        "computation",
        "C8.5-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002903",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.5-C: Choose the correct dummy-variable statement.",
      promptLatex: "\\int_a^x f(t)\\,dt",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002903-a",
          label: "A",
          bodyMarkdown:
            "The integration variable inside $\\int_a^x f(t)\\,dt$ is a dummy variable."
        },
        {
          id: "00000007-0000-4000-8000-000000002903-b",
          label: "B",
          bodyMarkdown: "The dummy variable must always match the upper limit."
        },
        {
          id: "00000007-0000-4000-8000-000000002903-c",
          label: "C",
          bodyMarkdown: "Changing $t$ to another dummy variable changes the function."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002903-a"]
      },
      hints: [
        "Use the C8 method from C8.5 First fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "The upper limit is the active variable; $t$ is local to the integral.",
      solutionLatex: "\\text{dummy variable}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      tags: [
        "C8",
        "C8.5",
        "computation",
        "C8.5-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002904",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.5-C: Fill the FTC I differentiation.",
      promptLatex: "\\frac{d}{dx}\\int_0^x\\cos t\\,dt",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029191",
            promptMarkdown: "Integrand.",
            acceptedLatex: ["f(t)=\\cos t"],
            hintMarkdown: "Identify the integrand."
          },
          {
            id: "00000012-0000-4000-8000-000000029192",
            promptMarkdown: "Upper limit.",
            acceptedLatex: ["x"],
            hintMarkdown: "The upper limit is exactly the outer variable."
          },
          {
            id: "00000012-0000-4000-8000-000000029193",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\cos x"],
            hintMarkdown: "Substitute the upper limit into the integrand."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.5 First fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "No antiderivative needs to be written.",
      solutionLatex: "\\frac{d}{dx}\\int_0^x\\cos t\\,dt=\\cos x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      tags: [
        "C8",
        "C8.5",
        "computation",
        "C8.5-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002905",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.5-C: Type the standard area-function definition.",
      promptLatex: "\\text{area function}",
      validation: {
        kind: "latex",
        acceptedLatex: ["F(x)=\\int_a^x f(t)\\,dt"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.5 First fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This is the accumulation function used in FTC I.",
      solutionLatex: "F(x)=\\int_a^x f(t)\\,dt",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      tags: [
        "C8",
        "C8.5",
        "computation",
        "C8.5-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002911",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Type the second fundamental theorem formula.",
      promptLatex: "F'=f",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f(t)\\,dt=F(b)-F(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.6 Second fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Use any antiderivative $F$ of $f$.",
      solutionLatex: "\\int_a^b f(t)\\,dt=F(b)-F(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002912",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Evaluate $\\int_0^1x^2\\,dx$ as a decimal.",
      promptLatex: "\\int_0^1 x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.6 Second fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Use $F(x)=x^3/3$ and compute $F(1)-F(0)$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002913",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Choose the correct FTC II area warning.",
      promptLatex: "\\int_a^b f(x)\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002913-a",
          label: "A",
          bodyMarkdown:
            "The definite integral gives signed area unless the problem asks for total geometric area."
        },
        {
          id: "00000007-0000-4000-8000-000000002913-b",
          label: "B",
          bodyMarkdown:
            "The evaluation theorem automatically gives total geometric area."
        },
        {
          id: "00000007-0000-4000-8000-000000002913-c",
          label: "C",
          bodyMarkdown: "Signed area and total area are always the same."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002913-a"]
      },
      hints: [
        "Use the C8 method from C8.6 Second fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Split and use absolute values for total area.",
      solutionLatex: "\\text{signed area}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002914",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Fill the FTC II evaluation.",
      promptLatex: "\\int_0^2 x\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029291",
            promptMarkdown: "Antiderivative.",
            acceptedLatex: ["\\frac{x^2}{2}"],
            hintMarkdown: "Find an antiderivative of $x$."
          },
          {
            id: "00000012-0000-4000-8000-000000029292",
            promptMarkdown: "Endpoint subtraction.",
            acceptedLatex: ["\\frac{2^2}{2}-\\frac{0^2}{2}"],
            hintMarkdown: "Substitute upper and lower limits."
          },
          {
            id: "00000012-0000-4000-8000-000000029293",
            promptMarkdown: "Integral value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Simplify."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.6 Second fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The endpoint computation gives $2$.",
      solutionLatex: "\\int_0^2x\\,dx=2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002915",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Type the FTC corollary for integrating a derivative.",
      promptLatex: "\\int_a^x f'(t)\\,dt",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^x f'(t)\\,dt=f(x)-f(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.6 Second fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The integral records net change in $f$.",
      solutionLatex: "\\int_a^x f'(t)\\,dt=f(x)-f(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002921",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Type the second fundamental theorem formula.",
      promptLatex: "F'=f",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f(t)\\,dt=F(b)-F(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.6 Second fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Use any antiderivative $F$ of $f$.",
      solutionLatex: "\\int_a^b f(t)\\,dt=F(b)-F(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002922",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Evaluate $\\int_0^1x^2\\,dx$ as a decimal.",
      promptLatex: "\\int_0^1 x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.6 Second fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Use $F(x)=x^3/3$ and compute $F(1)-F(0)$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002923",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Choose the correct FTC II area warning.",
      promptLatex: "\\int_a^b f(x)\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002923-a",
          label: "A",
          bodyMarkdown:
            "The definite integral gives signed area unless the problem asks for total geometric area."
        },
        {
          id: "00000007-0000-4000-8000-000000002923-b",
          label: "B",
          bodyMarkdown:
            "The evaluation theorem automatically gives total geometric area."
        },
        {
          id: "00000007-0000-4000-8000-000000002923-c",
          label: "C",
          bodyMarkdown: "Signed area and total area are always the same."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002923-a"]
      },
      hints: [
        "Use the C8 method from C8.6 Second fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Split and use absolute values for total area.",
      solutionLatex: "\\text{signed area}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002924",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Fill the FTC II evaluation.",
      promptLatex: "\\int_0^2 x\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029391",
            promptMarkdown: "Antiderivative.",
            acceptedLatex: ["\\frac{x^2}{2}"],
            hintMarkdown: "Find an antiderivative of $x$."
          },
          {
            id: "00000012-0000-4000-8000-000000029392",
            promptMarkdown: "Endpoint subtraction.",
            acceptedLatex: ["\\frac{2^2}{2}-\\frac{0^2}{2}"],
            hintMarkdown: "Substitute upper and lower limits."
          },
          {
            id: "00000012-0000-4000-8000-000000029393",
            promptMarkdown: "Integral value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Simplify."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.6 Second fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The endpoint computation gives $2$.",
      solutionLatex: "\\int_0^2x\\,dx=2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002925",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Type the FTC corollary for integrating a derivative.",
      promptLatex: "\\int_a^x f'(t)\\,dt",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^x f'(t)\\,dt=f(x)-f(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.6 Second fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The integral records net change in $f$.",
      solutionLatex: "\\int_a^x f'(t)\\,dt=f(x)-f(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002931",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.6-C: Type the second fundamental theorem formula.",
      promptLatex: "F'=f",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f(t)\\,dt=F(b)-F(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.6 Second fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Use any antiderivative $F$ of $f$.",
      solutionLatex: "\\int_a^b f(t)\\,dt=F(b)-F(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      tags: [
        "C8",
        "C8.6",
        "computation",
        "C8.6-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002932",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.6-C: Evaluate $\\int_0^1x^2\\,dx$ as a decimal.",
      promptLatex: "\\int_0^1 x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.6 Second fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Use $F(x)=x^3/3$ and compute $F(1)-F(0)$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      tags: [
        "C8",
        "C8.6",
        "computation",
        "C8.6-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002933",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.6-C: Choose the correct FTC II area warning.",
      promptLatex: "\\int_a^b f(x)\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002933-a",
          label: "A",
          bodyMarkdown:
            "The definite integral gives signed area unless the problem asks for total geometric area."
        },
        {
          id: "00000007-0000-4000-8000-000000002933-b",
          label: "B",
          bodyMarkdown:
            "The evaluation theorem automatically gives total geometric area."
        },
        {
          id: "00000007-0000-4000-8000-000000002933-c",
          label: "C",
          bodyMarkdown: "Signed area and total area are always the same."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002933-a"]
      },
      hints: [
        "Use the C8 method from C8.6 Second fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Split and use absolute values for total area.",
      solutionLatex: "\\text{signed area}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      tags: [
        "C8",
        "C8.6",
        "computation",
        "C8.6-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002934",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.6-C: Fill the FTC II evaluation.",
      promptLatex: "\\int_0^2 x\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029491",
            promptMarkdown: "Antiderivative.",
            acceptedLatex: ["\\frac{x^2}{2}"],
            hintMarkdown: "Find an antiderivative of $x$."
          },
          {
            id: "00000012-0000-4000-8000-000000029492",
            promptMarkdown: "Endpoint subtraction.",
            acceptedLatex: ["\\frac{2^2}{2}-\\frac{0^2}{2}"],
            hintMarkdown: "Substitute upper and lower limits."
          },
          {
            id: "00000012-0000-4000-8000-000000029493",
            promptMarkdown: "Integral value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Simplify."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.6 Second fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The endpoint computation gives $2$.",
      solutionLatex: "\\int_0^2x\\,dx=2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      tags: [
        "C8",
        "C8.6",
        "computation",
        "C8.6-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002935",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.6-C: Type the FTC corollary for integrating a derivative.",
      promptLatex: "\\int_a^x f'(t)\\,dt",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^x f'(t)\\,dt=f(x)-f(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.6 Second fundamental theorem: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The integral records net change in $f$.",
      solutionLatex: "\\int_a^x f'(t)\\,dt=f(x)-f(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      tags: [
        "C8",
        "C8.6",
        "computation",
        "C8.6-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002941",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.7-D: Type the indefinite integral family notation.",
      promptLatex: "F'=f",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int f(x)\\,dx=F(x)+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.7 Indefinite integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The $+C$ records all antiderivatives.",
      solutionLatex: "\\int f(x)\\,dx=F(x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "definition",
        "C8.7-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002942",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.7-D: Enter the coefficient of $x^5$ in $\\int10x^4\\,dx$.",
      promptLatex: "\\int10x^4\\,dx",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.7 Indefinite integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "$10x^5/5=2x^5$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "definition",
        "C8.7-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002943",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.7-D: Choose the correct constant-of-integration statement.",
      promptLatex: "\\int f(x)\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002943-a",
          label: "A",
          bodyMarkdown: "An indefinite integral needs the constant $+C$."
        },
        {
          id: "00000007-0000-4000-8000-000000002943-b",
          label: "B",
          bodyMarkdown: "The constant is only needed for definite integrals."
        },
        {
          id: "00000007-0000-4000-8000-000000002943-c",
          label: "C",
          bodyMarkdown: "The constant can be ignored because it changes the derivative."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002943-a"]
      },
      hints: [
        "Use the C8 method from C8.7 Indefinite integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "All antiderivatives differ by a constant.",
      solutionLatex: "+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "definition",
        "C8.7-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002944",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.7-D: Fill the term-by-term antiderivative.",
      promptLatex: "\\int(10x^4+8\\sin x-9e^x)\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029591",
            promptMarkdown: "Antiderivative of $10x^4$.",
            acceptedLatex: ["2x^5"],
            hintMarkdown: "Use the power rule in reverse."
          },
          {
            id: "00000012-0000-4000-8000-000000029592",
            promptMarkdown: "Antiderivative of $8\\sin x$.",
            acceptedLatex: ["-8\\cos x"],
            hintMarkdown: "Differentiate $-\\cos x$ to get $\\sin x$."
          },
          {
            id: "00000012-0000-4000-8000-000000029593",
            promptMarkdown: "Antiderivative of $-9e^x$.",
            acceptedLatex: ["-9e^x"],
            hintMarkdown: "The derivative of $e^x$ is itself."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.7 Indefinite integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Add $C$ after integrating all terms.",
      solutionLatex: "2x^5-8\\cos x-9e^x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "definition",
        "C8.7-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002945",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.7-D: Type the full antiderivative.",
      promptLatex: "\\int(10x^4+8\\sin x-9e^x)\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x^5-8\\cos x-9e^x+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.7 Indefinite integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Differentiate to check all signs.",
      solutionLatex: "2x^5-8\\cos x-9e^x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "definition",
        "C8.7-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.7-H: Type the indefinite integral family notation.",
      promptLatex: "F'=f",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int f(x)\\,dx=F(x)+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.7 Indefinite integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The $+C$ records all antiderivatives.",
      solutionLatex: "\\int f(x)\\,dx=F(x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      tags: ["C8", "C8.7", "theorem", "C8.7-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002952",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.7-H: Enter the coefficient of $x^5$ in $\\int10x^4\\,dx$.",
      promptLatex: "\\int10x^4\\,dx",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.7 Indefinite integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "$10x^5/5=2x^5$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      tags: ["C8", "C8.7", "theorem", "C8.7-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002953",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.7-H: Choose the correct constant-of-integration statement.",
      promptLatex: "\\int f(x)\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002953-a",
          label: "A",
          bodyMarkdown: "An indefinite integral needs the constant $+C$."
        },
        {
          id: "00000007-0000-4000-8000-000000002953-b",
          label: "B",
          bodyMarkdown: "The constant is only needed for definite integrals."
        },
        {
          id: "00000007-0000-4000-8000-000000002953-c",
          label: "C",
          bodyMarkdown: "The constant can be ignored because it changes the derivative."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002953-a"]
      },
      hints: [
        "Use the C8 method from C8.7 Indefinite integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "All antiderivatives differ by a constant.",
      solutionLatex: "+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      tags: ["C8", "C8.7", "theorem", "C8.7-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002954",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.7-H: Fill the term-by-term antiderivative.",
      promptLatex: "\\int(10x^4+8\\sin x-9e^x)\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029691",
            promptMarkdown: "Antiderivative of $10x^4$.",
            acceptedLatex: ["2x^5"],
            hintMarkdown: "Use the power rule in reverse."
          },
          {
            id: "00000012-0000-4000-8000-000000029692",
            promptMarkdown: "Antiderivative of $8\\sin x$.",
            acceptedLatex: ["-8\\cos x"],
            hintMarkdown: "Differentiate $-\\cos x$ to get $\\sin x$."
          },
          {
            id: "00000012-0000-4000-8000-000000029693",
            promptMarkdown: "Antiderivative of $-9e^x$.",
            acceptedLatex: ["-9e^x"],
            hintMarkdown: "The derivative of $e^x$ is itself."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.7 Indefinite integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Add $C$ after integrating all terms.",
      solutionLatex: "2x^5-8\\cos x-9e^x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      tags: ["C8", "C8.7", "theorem", "C8.7-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002955",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.7-H: Type the full antiderivative.",
      promptLatex: "\\int(10x^4+8\\sin x-9e^x)\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x^5-8\\cos x-9e^x+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.7 Indefinite integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Differentiate to check all signs.",
      solutionLatex: "2x^5-8\\cos x-9e^x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      tags: ["C8", "C8.7", "theorem", "C8.7-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002961",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.7-C: Type the indefinite integral family notation.",
      promptLatex: "F'=f",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int f(x)\\,dx=F(x)+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.7 Indefinite integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The $+C$ records all antiderivatives.",
      solutionLatex: "\\int f(x)\\,dx=F(x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "computation",
        "C8.7-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002962",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.7-C: Enter the coefficient of $x^5$ in $\\int10x^4\\,dx$.",
      promptLatex: "\\int10x^4\\,dx",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.7 Indefinite integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "$10x^5/5=2x^5$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "computation",
        "C8.7-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002963",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.7-C: Choose the correct constant-of-integration statement.",
      promptLatex: "\\int f(x)\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002963-a",
          label: "A",
          bodyMarkdown: "An indefinite integral needs the constant $+C$."
        },
        {
          id: "00000007-0000-4000-8000-000000002963-b",
          label: "B",
          bodyMarkdown: "The constant is only needed for definite integrals."
        },
        {
          id: "00000007-0000-4000-8000-000000002963-c",
          label: "C",
          bodyMarkdown: "The constant can be ignored because it changes the derivative."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002963-a"]
      },
      hints: [
        "Use the C8 method from C8.7 Indefinite integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "All antiderivatives differ by a constant.",
      solutionLatex: "+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "computation",
        "C8.7-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002964",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.7-C: Fill the term-by-term antiderivative.",
      promptLatex: "\\int(10x^4+8\\sin x-9e^x)\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029791",
            promptMarkdown: "Antiderivative of $10x^4$.",
            acceptedLatex: ["2x^5"],
            hintMarkdown: "Use the power rule in reverse."
          },
          {
            id: "00000012-0000-4000-8000-000000029792",
            promptMarkdown: "Antiderivative of $8\\sin x$.",
            acceptedLatex: ["-8\\cos x"],
            hintMarkdown: "Differentiate $-\\cos x$ to get $\\sin x$."
          },
          {
            id: "00000012-0000-4000-8000-000000029793",
            promptMarkdown: "Antiderivative of $-9e^x$.",
            acceptedLatex: ["-9e^x"],
            hintMarkdown: "The derivative of $e^x$ is itself."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.7 Indefinite integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Add $C$ after integrating all terms.",
      solutionLatex: "2x^5-8\\cos x-9e^x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "computation",
        "C8.7-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002965",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.7-C: Type the full antiderivative.",
      promptLatex: "\\int(10x^4+8\\sin x-9e^x)\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x^5-8\\cos x-9e^x+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.7 Indefinite integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Differentiate to check all signs.",
      solutionLatex: "2x^5-8\\cos x-9e^x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "computation",
        "C8.7-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002971",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.8-H: Type the substitution rule for indefinite integrals.",
      promptLatex: "F'=f",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int f(g(x))g'(x)\\,dx=F(g(x))+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.8 Substitution: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This is the reverse chain rule.",
      solutionLatex: "\\int f(g(x))g'(x)\\,dx=F(g(x))+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      tags: ["C8", "C8.8", "theorem", "C8.8-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002972",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.8-H: Evaluate the substituted integral as a decimal.",
      promptLatex: "\\int_0^2 3x^2\\sqrt{1+x^3}\\,dx",
      validation: {
        kind: "numeric",
        expected: 17.333333,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.8 Substitution: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "With $u=1+x^3$, the limits are $1$ and $9$.",
      solutionLatex: "\\frac{52}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      tags: ["C8", "C8.8", "theorem", "C8.8-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002973",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.8-H: Choose the correct definite-substitution habit.",
      promptLatex: "u=g(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002973-a",
          label: "A",
          bodyMarkdown:
            "For a definite substitution, change the limits or substitute back before evaluating."
        },
        {
          id: "00000007-0000-4000-8000-000000002973-b",
          label: "B",
          bodyMarkdown:
            "For a definite substitution, keep the old $x$-limits with the new $u$ integrand."
        },
        {
          id: "00000007-0000-4000-8000-000000002973-c",
          label: "C",
          bodyMarkdown: "Definite substitutions never require changing limits."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002973-a"]
      },
      hints: [
        "Use the C8 method from C8.8 Substitution: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Changing limits prevents mixing variables.",
      solutionLatex: "x=a,b\\Rightarrow u=g(a),g(b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      tags: ["C8", "C8.8", "theorem", "C8.8-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002974",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.8-H: Fill the substitution.",
      promptLatex: "\\int(2x-3)\\cos(x^2-3x+4)\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029891",
            promptMarkdown: "Substitution.",
            acceptedLatex: ["u=x^2-3x+4"],
            hintMarkdown: "Choose the expression inside cosine."
          },
          {
            id: "00000012-0000-4000-8000-000000029892",
            promptMarkdown: "Differential.",
            acceptedLatex: ["du=(2x-3)\\,dx"],
            hintMarkdown: "Differentiate $u$."
          },
          {
            id: "00000012-0000-4000-8000-000000029893",
            promptMarkdown: "Final answer.",
            acceptedLatex: ["\\sin(x^2-3x+4)+C"],
            hintMarkdown: "Integrate $\\cos u$ and substitute back."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.8 Substitution: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The derivative of the inside is exactly present.",
      solutionLatex: "\\sin(x^2-3x+4)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      tags: ["C8", "C8.8", "theorem", "C8.8-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002975",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.8-H: Type the symmetry result for an odd function on $[-a,a]$.",
      promptLatex: "f\\text{ odd}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_{-a}^a f(x)\\,dx=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.8 Substitution: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Positive and negative signed areas cancel.",
      solutionLatex: "\\int_{-a}^a f(x)\\,dx=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      tags: ["C8", "C8.8", "theorem", "C8.8-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002981",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.8-C: Type the substitution rule for indefinite integrals.",
      promptLatex: "F'=f",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int f(g(x))g'(x)\\,dx=F(g(x))+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.8 Substitution: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This is the reverse chain rule.",
      solutionLatex: "\\int f(g(x))g'(x)\\,dx=F(g(x))+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      tags: [
        "C8",
        "C8.8",
        "computation",
        "C8.8-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002982",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.8-C: Evaluate the substituted integral as a decimal.",
      promptLatex: "\\int_0^2 3x^2\\sqrt{1+x^3}\\,dx",
      validation: {
        kind: "numeric",
        expected: 17.333333,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.8 Substitution: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "With $u=1+x^3$, the limits are $1$ and $9$.",
      solutionLatex: "\\frac{52}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      tags: [
        "C8",
        "C8.8",
        "computation",
        "C8.8-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002983",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.8-C: Choose the correct definite-substitution habit.",
      promptLatex: "u=g(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002983-a",
          label: "A",
          bodyMarkdown:
            "For a definite substitution, change the limits or substitute back before evaluating."
        },
        {
          id: "00000007-0000-4000-8000-000000002983-b",
          label: "B",
          bodyMarkdown:
            "For a definite substitution, keep the old $x$-limits with the new $u$ integrand."
        },
        {
          id: "00000007-0000-4000-8000-000000002983-c",
          label: "C",
          bodyMarkdown: "Definite substitutions never require changing limits."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002983-a"]
      },
      hints: [
        "Use the C8 method from C8.8 Substitution: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Changing limits prevents mixing variables.",
      solutionLatex: "x=a,b\\Rightarrow u=g(a),g(b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      tags: [
        "C8",
        "C8.8",
        "computation",
        "C8.8-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002984",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.8-C: Fill the substitution.",
      promptLatex: "\\int(2x-3)\\cos(x^2-3x+4)\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029991",
            promptMarkdown: "Substitution.",
            acceptedLatex: ["u=x^2-3x+4"],
            hintMarkdown: "Choose the expression inside cosine."
          },
          {
            id: "00000012-0000-4000-8000-000000029992",
            promptMarkdown: "Differential.",
            acceptedLatex: ["du=(2x-3)\\,dx"],
            hintMarkdown: "Differentiate $u$."
          },
          {
            id: "00000012-0000-4000-8000-000000029993",
            promptMarkdown: "Final answer.",
            acceptedLatex: ["\\sin(x^2-3x+4)+C"],
            hintMarkdown: "Integrate $\\cos u$ and substitute back."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.8 Substitution: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The derivative of the inside is exactly present.",
      solutionLatex: "\\sin(x^2-3x+4)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      tags: [
        "C8",
        "C8.8",
        "computation",
        "C8.8-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002985",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.8-C: Type the symmetry result for an odd function on $[-a,a]$.",
      promptLatex: "f\\text{ odd}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_{-a}^a f(x)\\,dx=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.8 Substitution: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Positive and negative signed areas cancel.",
      solutionLatex: "\\int_{-a}^a f(x)\\,dx=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      tags: [
        "C8",
        "C8.8",
        "computation",
        "C8.8-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002991",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C8.9-H: Type the integration-by-parts formula.",
      promptLatex: "\\text{parts}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int u\\,dv=uv-\\int v\\,du"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.9 Integration by parts: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The formula comes from the product rule.",
      solutionLatex: "\\int u\\,dv=uv-\\int v\\,du",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ],
      tags: ["C8", "C8.9", "theorem", "C8.9-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002992",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C8.9-H: Enter the coefficient of $xe^{2x}$ in the by-parts result.",
      promptLatex: "\\int xe^{2x}\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.5,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.9 Integration by parts: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The result begins $\\frac12xe^{2x}$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ],
      tags: ["C8", "C8.9", "theorem", "C8.9-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002993",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C8.9-H: Choose the standard by-parts setup.",
      promptLatex: "\\int xe^{2x}\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002993-a",
          label: "A",
          bodyMarkdown: "Choose $u=x$ and $dv=e^{2x}\\,dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000002993-b",
          label: "B",
          bodyMarkdown:
            "Choose $u=e^{2x}$ and $dv=x\\,dx$ because exponentials always go in $u$."
        },
        {
          id: "00000007-0000-4000-8000-000000002993-c",
          label: "C",
          bodyMarkdown:
            "Choose $u=xe^{2x}$ and $dv=dx$ to avoid differentiating anything."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002993-a"]
      },
      hints: [
        "Use the C8 method from C8.9 Integration by parts: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Differentiating $x$ simplifies the problem.",
      solutionLatex: "u=x,\\quad dv=e^{2x}\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ],
      tags: ["C8", "C8.9", "theorem", "C8.9-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.9-C: Type the integration-by-parts formula.",
      promptLatex: "\\text{parts}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int u\\,dv=uv-\\int v\\,du"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.9 Integration by parts: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The formula comes from the product rule.",
      solutionLatex: "\\int u\\,dv=uv-\\int v\\,du",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      tags: [
        "C8",
        "C8.9",
        "computation",
        "C8.9-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C8.9-C: Enter the coefficient of $xe^{2x}$ in the by-parts result.",
      promptLatex: "\\int xe^{2x}\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.5,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.9 Integration by parts: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The result begins $\\frac12xe^{2x}$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      tags: [
        "C8",
        "C8.9",
        "computation",
        "C8.9-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.9-C: Choose the standard by-parts setup.",
      promptLatex: "\\int xe^{2x}\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003003-a",
          label: "A",
          bodyMarkdown: "Choose $u=x$ and $dv=e^{2x}\\,dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000003003-b",
          label: "B",
          bodyMarkdown:
            "Choose $u=e^{2x}$ and $dv=x\\,dx$ because exponentials always go in $u$."
        },
        {
          id: "00000007-0000-4000-8000-000000003003-c",
          label: "C",
          bodyMarkdown:
            "Choose $u=xe^{2x}$ and $dv=dx$ to avoid differentiating anything."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003003-a"]
      },
      hints: [
        "Use the C8 method from C8.9 Integration by parts: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Differentiating $x$ simplifies the problem.",
      solutionLatex: "u=x,\\quad dv=e^{2x}\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      tags: [
        "C8",
        "C8.9",
        "computation",
        "C8.9-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.9-C: Fill the by-parts computation.",
      promptLatex: "\\int xe^{2x}\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000030191",
            promptMarkdown: "Choice of $u$ and $dv$.",
            acceptedLatex: ["u=x,\\ dv=e^{2x}\\,dx"],
            hintMarkdown: "Differentiate the polynomial and integrate the exponential."
          },
          {
            id: "00000012-0000-4000-8000-000000030192",
            promptMarkdown: "Antiderivative $v$.",
            acceptedLatex: ["v=\\frac12e^{2x}"],
            hintMarkdown: "Integrate $e^{2x}$."
          },
          {
            id: "00000012-0000-4000-8000-000000030193",
            promptMarkdown: "Final antiderivative.",
            acceptedLatex: [
              "\\frac12xe^{2x}-\\frac14e^{2x}+C",
              "\\frac{1}{2}xe^{2x}-\\frac{1}{4}e^{2x}+C"
            ],
            hintMarkdown: "Apply $uv-\\int v\\,du$."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.9 Integration by parts: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Differentiate the answer to confirm it returns $xe^{2x}$.",
      solutionLatex: "\\frac12xe^{2x}-\\frac14e^{2x}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      tags: [
        "C8",
        "C8.9",
        "computation",
        "C8.9-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.9-C: Type the completed by-parts result.",
      promptLatex: "\\int xe^{2x}\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac12xe^{2x}-\\frac14e^{2x}+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.9 Integration by parts: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This is the notes' model example.",
      solutionLatex: "\\frac12xe^{2x}-\\frac14e^{2x}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      tags: [
        "C8",
        "C8.9",
        "computation",
        "C8.9-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.10-D: Type the definition of an improper integral over $[a,\\infty)$.",
      promptLatex: "\\int_a^\\infty f(x)\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.10 Improper integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Convergence means this limit exists as a finite number.",
      solutionLatex:
        "\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "definition",
        "C8.10-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C8.10-D: Evaluate $\\int_0^\\infty\\frac{1}{1+x^2}\\,dx$ as a decimal.",
      promptLatex: "\\int_0^\\infty\\frac{1}{1+x^2}\\,dx",
      validation: {
        kind: "numeric",
        expected: 1.570796,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.10 Improper integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The antiderivative is $\\tan^{-1}x$.",
      solutionLatex: "\\frac{\\pi}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "definition",
        "C8.10-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.10-D: Choose the p-integral convergence rule.",
      promptLatex: "\\int_1^\\infty \\frac1{x^p}\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003013-a",
          label: "A",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges exactly when $p>1$."
        },
        {
          id: "00000007-0000-4000-8000-000000003013-b",
          label: "B",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges exactly when $p<1$."
        },
        {
          id: "00000007-0000-4000-8000-000000003013-c",
          label: "C",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges for every positive $p$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003013-a"]
      },
      hints: [
        "Use the C8 method from C8.10 Improper integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The case $p=1$ is the divergent logarithmic case.",
      solutionLatex: "p>1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "definition",
        "C8.10-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.10-D: Fill the improper-integral calculation.",
      promptLatex: "\\int_1^\\infty\\frac1{x^2}\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000030291",
            promptMarkdown: "Defining limit.",
            acceptedLatex: ["\\lim_{R\\to\\infty}\\int_1^R\\frac1{x^2}\\,dx"],
            hintMarkdown: "Replace $\\infty$ by $R$."
          },
          {
            id: "00000012-0000-4000-8000-000000030292",
            promptMarkdown: "Endpoint expression.",
            acceptedLatex: ["\\left[-\\frac1x\\right]_1^R"],
            hintMarkdown: "An antiderivative of $x^{-2}$ is $-x^{-1}$."
          },
          {
            id: "00000012-0000-4000-8000-000000030293",
            promptMarkdown: "Integral value.",
            acceptedLatex: ["1"],
            hintMarkdown: "$-1/R\\to0$ as $R\\to\\infty$."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.10 Improper integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The finite limit means the improper integral converges.",
      solutionLatex: "\\int_1^\\infty\\frac1{x^2}\\,dx=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "definition",
        "C8.10-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.10-D: Type the condition on $p$ for convergence.",
      promptLatex: "\\int_1^\\infty\\frac1{x^p}\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["p>1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.10 Improper integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "It diverges when $p\\le1$.",
      solutionLatex: "p>1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "definition",
        "C8.10-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.10-H: Type the definition of an improper integral over $[a,\\infty)$.",
      promptLatex: "\\int_a^\\infty f(x)\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.10 Improper integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Convergence means this limit exists as a finite number.",
      solutionLatex:
        "\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      tags: ["C8", "C8.10", "theorem", "C8.10-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C8.10-H: Evaluate $\\int_0^\\infty\\frac{1}{1+x^2}\\,dx$ as a decimal.",
      promptLatex: "\\int_0^\\infty\\frac{1}{1+x^2}\\,dx",
      validation: {
        kind: "numeric",
        expected: 1.570796,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.10 Improper integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The antiderivative is $\\tan^{-1}x$.",
      solutionLatex: "\\frac{\\pi}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      tags: ["C8", "C8.10", "theorem", "C8.10-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.10-H: Choose the p-integral convergence rule.",
      promptLatex: "\\int_1^\\infty \\frac1{x^p}\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003023-a",
          label: "A",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges exactly when $p>1$."
        },
        {
          id: "00000007-0000-4000-8000-000000003023-b",
          label: "B",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges exactly when $p<1$."
        },
        {
          id: "00000007-0000-4000-8000-000000003023-c",
          label: "C",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges for every positive $p$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003023-a"]
      },
      hints: [
        "Use the C8 method from C8.10 Improper integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The case $p=1$ is the divergent logarithmic case.",
      solutionLatex: "p>1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      tags: ["C8", "C8.10", "theorem", "C8.10-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.10-H: Fill the improper-integral calculation.",
      promptLatex: "\\int_1^\\infty\\frac1{x^2}\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000030391",
            promptMarkdown: "Defining limit.",
            acceptedLatex: ["\\lim_{R\\to\\infty}\\int_1^R\\frac1{x^2}\\,dx"],
            hintMarkdown: "Replace $\\infty$ by $R$."
          },
          {
            id: "00000012-0000-4000-8000-000000030392",
            promptMarkdown: "Endpoint expression.",
            acceptedLatex: ["\\left[-\\frac1x\\right]_1^R"],
            hintMarkdown: "An antiderivative of $x^{-2}$ is $-x^{-1}$."
          },
          {
            id: "00000012-0000-4000-8000-000000030393",
            promptMarkdown: "Integral value.",
            acceptedLatex: ["1"],
            hintMarkdown: "$-1/R\\to0$ as $R\\to\\infty$."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.10 Improper integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The finite limit means the improper integral converges.",
      solutionLatex: "\\int_1^\\infty\\frac1{x^2}\\,dx=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      tags: ["C8", "C8.10", "theorem", "C8.10-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.10-H: Type the condition on $p$ for convergence.",
      promptLatex: "\\int_1^\\infty\\frac1{x^p}\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["p>1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.10 Improper integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "It diverges when $p\\le1$.",
      solutionLatex: "p>1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      tags: ["C8", "C8.10", "theorem", "C8.10-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.10-C: Type the definition of an improper integral over $[a,\\infty)$.",
      promptLatex: "\\int_a^\\infty f(x)\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.10 Improper integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Convergence means this limit exists as a finite number.",
      solutionLatex:
        "\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "computation",
        "C8.10-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C8.10-C: Evaluate $\\int_0^\\infty\\frac{1}{1+x^2}\\,dx$ as a decimal.",
      promptLatex: "\\int_0^\\infty\\frac{1}{1+x^2}\\,dx",
      validation: {
        kind: "numeric",
        expected: 1.570796,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.10 Improper integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The antiderivative is $\\tan^{-1}x$.",
      solutionLatex: "\\frac{\\pi}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "computation",
        "C8.10-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.10-C: Choose the p-integral convergence rule.",
      promptLatex: "\\int_1^\\infty \\frac1{x^p}\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003033-a",
          label: "A",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges exactly when $p>1$."
        },
        {
          id: "00000007-0000-4000-8000-000000003033-b",
          label: "B",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges exactly when $p<1$."
        },
        {
          id: "00000007-0000-4000-8000-000000003033-c",
          label: "C",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges for every positive $p$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003033-a"]
      },
      hints: [
        "Use the C8 method from C8.10 Improper integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The case $p=1$ is the divergent logarithmic case.",
      solutionLatex: "p>1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "computation",
        "C8.10-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.10-C: Fill the improper-integral calculation.",
      promptLatex: "\\int_1^\\infty\\frac1{x^2}\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000030491",
            promptMarkdown: "Defining limit.",
            acceptedLatex: ["\\lim_{R\\to\\infty}\\int_1^R\\frac1{x^2}\\,dx"],
            hintMarkdown: "Replace $\\infty$ by $R$."
          },
          {
            id: "00000012-0000-4000-8000-000000030492",
            promptMarkdown: "Endpoint expression.",
            acceptedLatex: ["\\left[-\\frac1x\\right]_1^R"],
            hintMarkdown: "An antiderivative of $x^{-2}$ is $-x^{-1}$."
          },
          {
            id: "00000012-0000-4000-8000-000000030493",
            promptMarkdown: "Integral value.",
            acceptedLatex: ["1"],
            hintMarkdown: "$-1/R\\to0$ as $R\\to\\infty$."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.10 Improper integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The finite limit means the improper integral converges.",
      solutionLatex: "\\int_1^\\infty\\frac1{x^2}\\,dx=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "computation",
        "C8.10-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.10-C: Type the condition on $p$ for convergence.",
      promptLatex: "\\int_1^\\infty\\frac1{x^p}\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["p>1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.10 Improper integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "It diverges when $p\\le1$.",
      solutionLatex: "p>1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "computation",
        "C8.10-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C8.11-H: Type the convergence direction of the comparison test.",
      promptLatex: "0\\le f\\le g",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "0\\le f\\le g,\\ \\int_a^\\infty g\\text{ converges}\\Rightarrow\\int_a^\\infty f\\text{ converges}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.11 Comparison tests: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "A smaller non-negative area is finite if the larger comparison area is finite.",
      solutionLatex:
        "0\\le f\\le g,\\ \\int_a^\\infty g\\text{ converges}\\Rightarrow\\int_a^\\infty f\\text{ converges}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ],
      tags: ["C8", "C8.11", "theorem", "C8.11-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C8.11-H: Enter $1$ if comparison with $1/x^2$ proves convergence, and $0$ otherwise.",
      promptLatex: "\\int_1^\\infty\\frac{1}{x^2+x}\\,dx",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.11 Comparison tests: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "For $x\\ge1$, $1/(x^2+x)\\le1/x^2$, and $\\int_1^\\infty1/x^2\\,dx$ converges.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ],
      tags: ["C8", "C8.11", "theorem", "C8.11-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C8.11-H: Choose the limit-comparison condition.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=L",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003043-a",
          label: "A",
          bodyMarkdown:
            "If $\\lim_{x\\to\\infty}f(x)/g(x)=L$ with $0<L<\\infty$, the two integrals share convergence behaviour."
        },
        {
          id: "00000007-0000-4000-8000-000000003043-b",
          label: "B",
          bodyMarkdown: "Limit comparison works only when the limit is $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000003043-c",
          label: "C",
          bodyMarkdown: "Limit comparison proves every rational integral converges."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003043-a"]
      },
      hints: [
        "Use the C8 method from C8.11 Comparison tests: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "A positive finite limit means the functions have the same long-run size.",
      solutionLatex: "0<L<\\infty",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ],
      tags: ["C8", "C8.11", "theorem", "C8.11-H", "exam-style", "authored-c8-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.11-C: Type the convergence direction of the comparison test.",
      promptLatex: "0\\le f\\le g",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "0\\le f\\le g,\\ \\int_a^\\infty g\\text{ converges}\\Rightarrow\\int_a^\\infty f\\text{ converges}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.11 Comparison tests: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "A smaller non-negative area is finite if the larger comparison area is finite.",
      solutionLatex:
        "0\\le f\\le g,\\ \\int_a^\\infty g\\text{ converges}\\Rightarrow\\int_a^\\infty f\\text{ converges}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      tags: [
        "C8",
        "C8.11",
        "computation",
        "C8.11-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C8.11-C: Enter $1$ if comparison with $1/x^2$ proves convergence, and $0$ otherwise.",
      promptLatex: "\\int_1^\\infty\\frac{1}{x^2+x}\\,dx",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.11 Comparison tests: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "For $x\\ge1$, $1/(x^2+x)\\le1/x^2$, and $\\int_1^\\infty1/x^2\\,dx$ converges.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      tags: [
        "C8",
        "C8.11",
        "computation",
        "C8.11-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.11-C: Choose the limit-comparison condition.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=L",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003053-a",
          label: "A",
          bodyMarkdown:
            "If $\\lim_{x\\to\\infty}f(x)/g(x)=L$ with $0<L<\\infty$, the two integrals share convergence behaviour."
        },
        {
          id: "00000007-0000-4000-8000-000000003053-b",
          label: "B",
          bodyMarkdown: "Limit comparison works only when the limit is $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000003053-c",
          label: "C",
          bodyMarkdown: "Limit comparison proves every rational integral converges."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003053-a"]
      },
      hints: [
        "Use the C8 method from C8.11 Comparison tests: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "A positive finite limit means the functions have the same long-run size.",
      solutionLatex: "0<L<\\infty",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      tags: [
        "C8",
        "C8.11",
        "computation",
        "C8.11-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.11-C: Fill the direct comparison proof of convergence.",
      promptLatex: "\\int_1^\\infty\\frac{1}{x^3+1}\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000030691",
            promptMarkdown: "Denominator inequality.",
            acceptedLatex: ["x^3+1>x^3"],
            hintMarkdown: "Compare denominators for $x>1$."
          },
          {
            id: "00000012-0000-4000-8000-000000030692",
            promptMarkdown: "Integrand inequality.",
            acceptedLatex: ["\\frac{1}{x^3+1}<\\frac1{x^3}"],
            hintMarkdown: "Larger positive denominator gives smaller reciprocal."
          },
          {
            id: "00000012-0000-4000-8000-000000030693",
            promptMarkdown: "Conclusion.",
            acceptedLatex: ["\\text{converges}"],
            hintMarkdown: "$\\int_1^\\infty1/x^3\\,dx$ is a convergent p-integral."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.11 Comparison tests: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Comparison with $1/x^3$ proves convergence.",
      solutionLatex: "\\int_1^\\infty\\frac{1}{x^3+1}\\,dx\\text{ converges}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      tags: [
        "C8",
        "C8.11",
        "computation",
        "C8.11-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.11-C: Type the positive finite limit condition for limit comparison.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=L",
      validation: {
        kind: "latex",
        acceptedLatex: ["0<L<\\infty"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.11 Comparison tests: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "This is the hypothesis that gives matching convergence behaviour.",
      solutionLatex: "0<L<\\infty",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      tags: [
        "C8",
        "C8.11",
        "computation",
        "C8.11-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C8.12-A: Type the derivative of an accumulation function.",
      promptLatex: "F(x)=\\int_a^x f(t)\\,dt",
      validation: {
        kind: "latex",
        acceptedLatex: ["F'(x)=f(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.12 Functions defined by integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This is FTC I applied to an integral-defined function.",
      solutionLatex: "F'(x)=f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ],
      tags: [
        "C8",
        "C8.12",
        "application",
        "C8.12-A",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown: "C8.12-A: Enter $G'(1)$.",
      promptLatex: "G(x)=\\int_0^{x^2}t^3\\,dt",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.12 Functions defined by integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "$G'(x)=(x^2)^3(2x)=2x^7$, so $G'(1)=2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ],
      tags: [
        "C8",
        "C8.12",
        "application",
        "C8.12-A",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C8.12-A: Choose the correct variable-limit derivative method.",
      promptLatex: "\\int_0^{g(x)} f(t)\\,dt",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003063-a",
          label: "A",
          bodyMarkdown: "Use FTC I, then multiply by the derivative of the upper limit."
        },
        {
          id: "00000007-0000-4000-8000-000000003063-b",
          label: "B",
          bodyMarkdown: "Ignore the derivative of the upper limit."
        },
        {
          id: "00000007-0000-4000-8000-000000003063-c",
          label: "C",
          bodyMarkdown: "Differentiate the dummy variable $t$ with respect to $x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003063-a"]
      },
      hints: [
        "Use the C8 method from C8.12 Functions defined by integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This is the chain rule after FTC I.",
      solutionLatex: "f(g(x))g'(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ],
      tags: [
        "C8",
        "C8.12",
        "application",
        "C8.12-A",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.12-C: Type the derivative of an accumulation function.",
      promptLatex: "F(x)=\\int_a^x f(t)\\,dt",
      validation: {
        kind: "latex",
        acceptedLatex: ["F'(x)=f(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.12 Functions defined by integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This is FTC I applied to an integral-defined function.",
      solutionLatex: "F'(x)=f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      tags: [
        "C8",
        "C8.12",
        "computation",
        "C8.12-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.12-C: Enter $G'(1)$.",
      promptLatex: "G(x)=\\int_0^{x^2}t^3\\,dt",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.12 Functions defined by integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "$G'(x)=(x^2)^3(2x)=2x^7$, so $G'(1)=2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      tags: [
        "C8",
        "C8.12",
        "computation",
        "C8.12-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.12-C: Choose the correct variable-limit derivative method.",
      promptLatex: "\\int_0^{g(x)} f(t)\\,dt",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003073-a",
          label: "A",
          bodyMarkdown: "Use FTC I, then multiply by the derivative of the upper limit."
        },
        {
          id: "00000007-0000-4000-8000-000000003073-b",
          label: "B",
          bodyMarkdown: "Ignore the derivative of the upper limit."
        },
        {
          id: "00000007-0000-4000-8000-000000003073-c",
          label: "C",
          bodyMarkdown: "Differentiate the dummy variable $t$ with respect to $x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003073-a"]
      },
      hints: [
        "Use the C8 method from C8.12 Functions defined by integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "This is the chain rule after FTC I.",
      solutionLatex: "f(g(x))g'(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      tags: [
        "C8",
        "C8.12",
        "computation",
        "C8.12-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.12-C: Fill the variable-limit derivative.",
      promptLatex: "\\frac{d}{dx}\\int_1^{x^2}\\cos t\\,dt",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000030891",
            promptMarkdown: "FTC I part.",
            acceptedLatex: ["\\cos(x^2)"],
            hintMarkdown: "Substitute the upper limit into the integrand."
          },
          {
            id: "00000012-0000-4000-8000-000000030892",
            promptMarkdown: "Chain-rule factor.",
            acceptedLatex: ["2x"],
            hintMarkdown: "Differentiate $x^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000030893",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["2x\\cos(x^2)"],
            hintMarkdown: "Multiply the two factors."
          }
        ]
      },
      hints: [
        "Use the C8 method from C8.12 Functions defined by integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The lower limit is constant, so it contributes no term.",
      solutionLatex: "2x\\cos(x^2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      tags: [
        "C8",
        "C8.12",
        "computation",
        "C8.12-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.12-C: Type the derivative.",
      promptLatex: "\\frac{d}{dx}\\int_1^{x^2}\\cos t\\,dt",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x\\cos(x^2)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.12 Functions defined by integrals: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Use FTC I with the chain rule.",
      solutionLatex: "2x\\cos(x^2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      tags: [
        "C8",
        "C8.12",
        "computation",
        "C8.12-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C8.13-A: Type the Maple-style command for the indefinite integral of $x^2$.",
      promptLatex: "\\int x^2\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\texttt{int}(x^2,x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.13 Maple notes: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "Maple uses $\\texttt{int}(f(x),x)$ for indefinite integrals.",
      solutionLatex: "\\texttt{int}(x^2,x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ],
      tags: [
        "C8",
        "C8.13",
        "application",
        "C8.13-A",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C8.13-A: Enter $1$ if $\\texttt{evalf}$ is used for a decimal approximation in the notes.",
      promptLatex: "\\texttt{evalf}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.13 Maple notes: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "The notes use $\\texttt{evalf}$ after Maple leaves an integral unevaluated.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ],
      tags: [
        "C8",
        "C8.13",
        "application",
        "C8.13-A",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C8.13-A: Choose the Maple-style definite-integral command.",
      promptLatex: "\\int_a^b f(x)\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003083-a",
          label: "A",
          bodyMarkdown:
            "$\\texttt{int}(f(x),x=a..b)$ is the Maple-style command for a definite integral."
        },
        {
          id: "00000007-0000-4000-8000-000000003083-b",
          label: "B",
          bodyMarkdown: "$\\texttt{int}(f(x),a,b)$ is the syntax used in the notes."
        },
        {
          id: "00000007-0000-4000-8000-000000003083-c",
          label: "C",
          bodyMarkdown:
            "$\\texttt{evalf}(f,x)$ is the syntax for exact definite integration."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003083-a"]
      },
      hints: [
        "Use the C8 method from C8.13 Maple notes: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The variable range is written as $x=a..b$.",
      solutionLatex: "\\texttt{int}(f(x),x=a..b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ],
      tags: [
        "C8",
        "C8.13",
        "application",
        "C8.13-A",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C8.P-Q: Type the C8 mixed-integration checklist.",
      promptLatex: "C8\\text{ checklist}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\text{classify}\\to\\text{setup}\\to\\text{evaluate}\\to\\text{check}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C8 method from C8.P Problems for Chapter 8: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "Classify the task before choosing FTC, substitution, parts, or a convergence test.",
      solutionLatex:
        "\\text{classify}\\to\\text{setup}\\to\\text{evaluate}\\to\\text{check}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ],
      tags: [
        "C8",
        "C8.P",
        "computation",
        "C8.P-Q",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown: "C8.P-Q: As a C8 review, enter $\\int_0^1x^2\\,dx$ as a decimal.",
      promptLatex: "\\int_0^1x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Use the C8 method from C8.P Problems for Chapter 8: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown:
        "This appears both as a Riemann-sum result and an FTC II computation.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ],
      tags: [
        "C8",
        "C8.P",
        "computation",
        "C8.P-Q",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C8.P-Q: Choose the safest mixed-problem habit.",
      promptLatex: "\\text{Chapter 8 strategy}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003093-a",
          label: "A",
          bodyMarkdown:
            "First decide whether the task asks for area, a derivative, an antiderivative, a value, or convergence."
        },
        {
          id: "00000007-0000-4000-8000-000000003093-b",
          label: "B",
          bodyMarkdown: "Always start with integration by parts."
        },
        {
          id: "00000007-0000-4000-8000-000000003093-c",
          label: "C",
          bodyMarkdown: "Always convert every problem into a Riemann sum."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003093-a"]
      },
      hints: [
        "Use the C8 method from C8.P Problems for Chapter 8: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.",
        "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
      ],
      solutionMarkdown: "The problem type determines the correct integration tool.",
      solutionLatex: "\\text{classify first}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ],
      tags: [
        "C8",
        "C8.P",
        "computation",
        "C8.P-Q",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      title: "C8 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000002781",
        "00000007-0000-4000-8000-000000002782",
        "00000007-0000-4000-8000-000000002783",
        "00000007-0000-4000-8000-000000002784",
        "00000007-0000-4000-8000-000000002785",
        "00000007-0000-4000-8000-000000002791"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ],
      tags: ["C8", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000057",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "integration-technique",
      title: "C8: Integration Technique Trainer",
      promptMarkdown:
        "Use the integration technique trainer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000058",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "riemann-sum",
      title: "C8: Riemann Sum Lab",
      promptMarkdown:
        "Use the riemann sum lab to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000059",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "curve-sketching",
      title: "C8: Curve Sketching Lab",
      promptMarkdown:
        "Use the curve sketching lab to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000060",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "function-inequality-refresher",
      title: "C8: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "limit-explorer",
      title: "C8: Limit Explorer",
      promptMarkdown:
        "Use the limit explorer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "line-plane-explorer",
      title: "C8: Line and Plane Explorer",
      promptMarkdown:
        "Use the line and plane explorer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "proof-step-fill",
      title: "C8: Proof Step-Fill Trainer",
      promptMarkdown:
        "Use the proof step-fill trainer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "secant-tangent",
      title: "C8: Secant to Tangent Explorer",
      promptMarkdown:
        "Use the secant to tangent explorer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "maple-sandbox",
      title: "C8: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000002781",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002781",
      title: "C8.1-D C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002782",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002782",
      title: "C8.1-D C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002783",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002783",
      title: "C8.1-D C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002784",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002784",
      title: "C8.1-D C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002785",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002785",
      title: "C8.1-D C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002791",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002791",
      title: "C8.1-T C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002792",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002792",
      title: "C8.1-T C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002793",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002793",
      title: "C8.1-T C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002794",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002794",
      title: "C8.1-T C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002795",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002795",
      title: "C8.1-T C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002801",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002801",
      title: "C8.1-T C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002802",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002802",
      title: "C8.1-T C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002803",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002803",
      title: "C8.1-T C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002804",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002804",
      title: "C8.1-T C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002805",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002805",
      title: "C8.1-T C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002811",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002811",
      title: "C8.1-T C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002812",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002812",
      title: "C8.1-T C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002813",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002813",
      title: "C8.1-T C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002814",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002814",
      title: "C8.1-T C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002815",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002815",
      title: "C8.1-T C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002821",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002821",
      title: "C8.1-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002822",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002822",
      title: "C8.1-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002823",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002823",
      title: "C8.1-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002824",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002824",
      title: "C8.1-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002825",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002825",
      title: "C8.1-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002831",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002831",
      title: "C8.2-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002832",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002832",
      title: "C8.2-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002833",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002833",
      title: "C8.2-H C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002841",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002841",
      title: "C8.2-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002842",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002842",
      title: "C8.2-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002843",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002843",
      title: "C8.2-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002844",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002844",
      title: "C8.2-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002845",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002845",
      title: "C8.2-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002851",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002851",
      title: "C8.3-D C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002852",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002852",
      title: "C8.3-D C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002853",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002853",
      title: "C8.3-D C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002854",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002854",
      title: "C8.3-D C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002855",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002855",
      title: "C8.3-D C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002861",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002861",
      title: "C8.3-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002862",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002862",
      title: "C8.3-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002863",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002863",
      title: "C8.3-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002864",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002864",
      title: "C8.3-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002865",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002865",
      title: "C8.3-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002871",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002871",
      title: "C8.4-H C8 answer help",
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
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002872",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002872",
      title: "C8.4-H C8 answer help",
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
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002873",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002873",
      title: "C8.4-H C8 answer help",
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
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002874",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002874",
      title: "C8.4-H C8 answer help",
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
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002875",
      title: "C8.4-H C8 answer help",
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
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002881",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002881",
      title: "C8.4-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002882",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002882",
      title: "C8.4-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002883",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002883",
      title: "C8.4-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002884",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002884",
      title: "C8.4-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002885",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002885",
      title: "C8.4-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002891",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002891",
      title: "C8.5-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002892",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002892",
      title: "C8.5-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002893",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002893",
      title: "C8.5-H C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002894",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002894",
      title: "C8.5-H C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002895",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002895",
      title: "C8.5-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002901",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002901",
      title: "C8.5-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002902",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002902",
      title: "C8.5-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002903",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002903",
      title: "C8.5-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002904",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002904",
      title: "C8.5-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002905",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002905",
      title: "C8.5-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002911",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002911",
      title: "C8.6-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002912",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002912",
      title: "C8.6-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002913",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002913",
      title: "C8.6-H C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002914",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002914",
      title: "C8.6-H C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002915",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002915",
      title: "C8.6-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002921",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002921",
      title: "C8.6-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002922",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002922",
      title: "C8.6-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002923",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002923",
      title: "C8.6-H C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002924",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002924",
      title: "C8.6-H C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002925",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002925",
      title: "C8.6-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002931",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002931",
      title: "C8.6-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002932",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002932",
      title: "C8.6-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002933",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002933",
      title: "C8.6-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002934",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002934",
      title: "C8.6-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002935",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002935",
      title: "C8.6-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002941",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002941",
      title: "C8.7-D C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002942",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002942",
      title: "C8.7-D C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002943",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002943",
      title: "C8.7-D C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002944",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002944",
      title: "C8.7-D C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002945",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002945",
      title: "C8.7-D C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002951",
      title: "C8.7-H C8 answer help",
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
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002952",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002952",
      title: "C8.7-H C8 answer help",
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
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002953",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002953",
      title: "C8.7-H C8 answer help",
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
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002954",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002954",
      title: "C8.7-H C8 answer help",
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
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002955",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002955",
      title: "C8.7-H C8 answer help",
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
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002961",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002961",
      title: "C8.7-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002962",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002962",
      title: "C8.7-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002963",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002963",
      title: "C8.7-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002964",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002964",
      title: "C8.7-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002965",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002965",
      title: "C8.7-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002971",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002971",
      title: "C8.8-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002972",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002972",
      title: "C8.8-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002973",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002973",
      title: "C8.8-H C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002974",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002974",
      title: "C8.8-H C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002975",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002975",
      title: "C8.8-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002981",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002981",
      title: "C8.8-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002982",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002982",
      title: "C8.8-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002983",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002983",
      title: "C8.8-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002984",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002984",
      title: "C8.8-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002985",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002985",
      title: "C8.8-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002991",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002991",
      title: "C8.9-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002992",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002992",
      title: "C8.9-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002993",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002993",
      title: "C8.9-H C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003001",
      title: "C8.9-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003002",
      title: "C8.9-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003003",
      title: "C8.9-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003004",
      title: "C8.9-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003005",
      title: "C8.9-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003011",
      title: "C8.10-D C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003012",
      title: "C8.10-D C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003013",
      title: "C8.10-D C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003014",
      title: "C8.10-D C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003015",
      title: "C8.10-D C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003021",
      title: "C8.10-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003022",
      title: "C8.10-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003023",
      title: "C8.10-H C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003024",
      title: "C8.10-H C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003025",
      title: "C8.10-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003031",
      title: "C8.10-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003032",
      title: "C8.10-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003033",
      title: "C8.10-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003034",
      title: "C8.10-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003035",
      title: "C8.10-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003041",
      title: "C8.11-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003042",
      title: "C8.11-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003043",
      title: "C8.11-H C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003051",
      title: "C8.11-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003052",
      title: "C8.11-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003053",
      title: "C8.11-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003054",
      title: "C8.11-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003055",
      title: "C8.11-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003061",
      title: "C8.12-A C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003062",
      title: "C8.12-A C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003063",
      title: "C8.12-A C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003071",
      title: "C8.12-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003072",
      title: "C8.12-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003073",
      title: "C8.12-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003074",
      title: "C8.12-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003075",
      title: "C8.12-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003081",
      title: "C8.13-A C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003082",
      title: "C8.13-A C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003083",
      title: "C8.13-A C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003091",
      title: "C8.P-Q C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003092",
      title: "C8.P-Q C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003093",
      title: "C8.P-Q C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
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
    key: "c8-boss",
    title: "C8 Boss Fight: Integration",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000015",
    questionIds: [
      "00000007-0000-4000-8000-000000002781",
      "00000007-0000-4000-8000-000000002782",
      "00000007-0000-4000-8000-000000002783",
      "00000007-0000-4000-8000-000000002785",
      "00000007-0000-4000-8000-000000002791",
      "00000007-0000-4000-8000-000000002792",
      "00000007-0000-4000-8000-000000002793",
      "00000007-0000-4000-8000-000000002795",
      "00000007-0000-4000-8000-000000002801",
      "00000007-0000-4000-8000-000000002802"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000016"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C8",
        note: "C8"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C8.1-D#279",
      code: "C8.1-D",
      chapterCode: "C8",
      sectionCode: "C8.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002781",
        "00000007-0000-4000-8000-000000002782",
        "00000007-0000-4000-8000-000000002783",
        "00000007-0000-4000-8000-000000002784",
        "00000007-0000-4000-8000-000000002785"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "curve-sketching",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002781",
        "00000007-0000-4000-8000-000000002782",
        "00000007-0000-4000-8000-000000002783",
        "00000007-0000-4000-8000-000000002785"
      ]
    },
    {
      leafKey: "C8.1-T#280",
      code: "C8.1-T",
      chapterCode: "C8",
      sectionCode: "C8.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002791",
        "00000007-0000-4000-8000-000000002792",
        "00000007-0000-4000-8000-000000002793",
        "00000007-0000-4000-8000-000000002794",
        "00000007-0000-4000-8000-000000002795"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "curve-sketching",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002791",
        "00000007-0000-4000-8000-000000002792",
        "00000007-0000-4000-8000-000000002793",
        "00000007-0000-4000-8000-000000002795"
      ]
    },
    {
      leafKey: "C8.1-T#281",
      code: "C8.1-T",
      chapterCode: "C8",
      sectionCode: "C8.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002801",
        "00000007-0000-4000-8000-000000002802",
        "00000007-0000-4000-8000-000000002803",
        "00000007-0000-4000-8000-000000002804",
        "00000007-0000-4000-8000-000000002805"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "riemann-sum",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002801",
        "00000007-0000-4000-8000-000000002802",
        "00000007-0000-4000-8000-000000002803",
        "00000007-0000-4000-8000-000000002805"
      ]
    },
    {
      leafKey: "C8.1-T#282",
      code: "C8.1-T",
      chapterCode: "C8",
      sectionCode: "C8.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002811",
        "00000007-0000-4000-8000-000000002812",
        "00000007-0000-4000-8000-000000002813",
        "00000007-0000-4000-8000-000000002814",
        "00000007-0000-4000-8000-000000002815"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002811",
        "00000007-0000-4000-8000-000000002812",
        "00000007-0000-4000-8000-000000002813",
        "00000007-0000-4000-8000-000000002815"
      ]
    },
    {
      leafKey: "C8.1-C#283",
      code: "C8.1-C",
      chapterCode: "C8",
      sectionCode: "C8.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002821",
        "00000007-0000-4000-8000-000000002822",
        "00000007-0000-4000-8000-000000002823",
        "00000007-0000-4000-8000-000000002824",
        "00000007-0000-4000-8000-000000002825"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "riemann-sum",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002821",
        "00000007-0000-4000-8000-000000002822",
        "00000007-0000-4000-8000-000000002823",
        "00000007-0000-4000-8000-000000002825"
      ]
    },
    {
      leafKey: "C8.2-H#284",
      code: "C8.2-H",
      chapterCode: "C8",
      sectionCode: "C8.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002831",
        "00000007-0000-4000-8000-000000002832",
        "00000007-0000-4000-8000-000000002833"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002831",
        "00000007-0000-4000-8000-000000002832",
        "00000007-0000-4000-8000-000000002833"
      ]
    },
    {
      leafKey: "C8.2-C#285",
      code: "C8.2-C",
      chapterCode: "C8",
      sectionCode: "C8.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002841",
        "00000007-0000-4000-8000-000000002842",
        "00000007-0000-4000-8000-000000002843",
        "00000007-0000-4000-8000-000000002844",
        "00000007-0000-4000-8000-000000002845"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002841",
        "00000007-0000-4000-8000-000000002842",
        "00000007-0000-4000-8000-000000002843",
        "00000007-0000-4000-8000-000000002845"
      ]
    },
    {
      leafKey: "C8.3-D#286",
      code: "C8.3-D",
      chapterCode: "C8",
      sectionCode: "C8.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002851",
        "00000007-0000-4000-8000-000000002852",
        "00000007-0000-4000-8000-000000002853",
        "00000007-0000-4000-8000-000000002854",
        "00000007-0000-4000-8000-000000002855"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002851",
        "00000007-0000-4000-8000-000000002852",
        "00000007-0000-4000-8000-000000002853",
        "00000007-0000-4000-8000-000000002855"
      ]
    },
    {
      leafKey: "C8.3-C#287",
      code: "C8.3-C",
      chapterCode: "C8",
      sectionCode: "C8.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002861",
        "00000007-0000-4000-8000-000000002862",
        "00000007-0000-4000-8000-000000002863",
        "00000007-0000-4000-8000-000000002864",
        "00000007-0000-4000-8000-000000002865"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002861",
        "00000007-0000-4000-8000-000000002862",
        "00000007-0000-4000-8000-000000002863",
        "00000007-0000-4000-8000-000000002865"
      ]
    },
    {
      leafKey: "C8.4-H#288",
      code: "C8.4-H",
      chapterCode: "C8",
      sectionCode: "C8.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002871",
        "00000007-0000-4000-8000-000000002872",
        "00000007-0000-4000-8000-000000002873",
        "00000007-0000-4000-8000-000000002874",
        "00000007-0000-4000-8000-000000002875"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002871",
        "00000007-0000-4000-8000-000000002872",
        "00000007-0000-4000-8000-000000002873",
        "00000007-0000-4000-8000-000000002875"
      ]
    },
    {
      leafKey: "C8.4-C#289",
      code: "C8.4-C",
      chapterCode: "C8",
      sectionCode: "C8.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002881",
        "00000007-0000-4000-8000-000000002882",
        "00000007-0000-4000-8000-000000002883",
        "00000007-0000-4000-8000-000000002884",
        "00000007-0000-4000-8000-000000002885"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002881",
        "00000007-0000-4000-8000-000000002882",
        "00000007-0000-4000-8000-000000002883",
        "00000007-0000-4000-8000-000000002885"
      ]
    },
    {
      leafKey: "C8.5-H#290",
      code: "C8.5-H",
      chapterCode: "C8",
      sectionCode: "C8.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002891",
        "00000007-0000-4000-8000-000000002892",
        "00000007-0000-4000-8000-000000002893",
        "00000007-0000-4000-8000-000000002894",
        "00000007-0000-4000-8000-000000002895"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002891",
        "00000007-0000-4000-8000-000000002892",
        "00000007-0000-4000-8000-000000002893",
        "00000007-0000-4000-8000-000000002895"
      ]
    },
    {
      leafKey: "C8.5-C#291",
      code: "C8.5-C",
      chapterCode: "C8",
      sectionCode: "C8.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002901",
        "00000007-0000-4000-8000-000000002902",
        "00000007-0000-4000-8000-000000002903",
        "00000007-0000-4000-8000-000000002904",
        "00000007-0000-4000-8000-000000002905"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002901",
        "00000007-0000-4000-8000-000000002902",
        "00000007-0000-4000-8000-000000002903",
        "00000007-0000-4000-8000-000000002905"
      ]
    },
    {
      leafKey: "C8.6-H#292",
      code: "C8.6-H",
      chapterCode: "C8",
      sectionCode: "C8.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002911",
        "00000007-0000-4000-8000-000000002912",
        "00000007-0000-4000-8000-000000002913",
        "00000007-0000-4000-8000-000000002914",
        "00000007-0000-4000-8000-000000002915"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002911",
        "00000007-0000-4000-8000-000000002912",
        "00000007-0000-4000-8000-000000002913",
        "00000007-0000-4000-8000-000000002915"
      ]
    },
    {
      leafKey: "C8.6-H#293",
      code: "C8.6-H",
      chapterCode: "C8",
      sectionCode: "C8.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002921",
        "00000007-0000-4000-8000-000000002922",
        "00000007-0000-4000-8000-000000002923",
        "00000007-0000-4000-8000-000000002924",
        "00000007-0000-4000-8000-000000002925"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002921",
        "00000007-0000-4000-8000-000000002922",
        "00000007-0000-4000-8000-000000002923",
        "00000007-0000-4000-8000-000000002925"
      ]
    },
    {
      leafKey: "C8.6-C#294",
      code: "C8.6-C",
      chapterCode: "C8",
      sectionCode: "C8.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002931",
        "00000007-0000-4000-8000-000000002932",
        "00000007-0000-4000-8000-000000002933",
        "00000007-0000-4000-8000-000000002934",
        "00000007-0000-4000-8000-000000002935"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002931",
        "00000007-0000-4000-8000-000000002932",
        "00000007-0000-4000-8000-000000002933",
        "00000007-0000-4000-8000-000000002935"
      ]
    },
    {
      leafKey: "C8.7-D#295",
      code: "C8.7-D",
      chapterCode: "C8",
      sectionCode: "C8.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002941",
        "00000007-0000-4000-8000-000000002942",
        "00000007-0000-4000-8000-000000002943",
        "00000007-0000-4000-8000-000000002944",
        "00000007-0000-4000-8000-000000002945"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002941",
        "00000007-0000-4000-8000-000000002942",
        "00000007-0000-4000-8000-000000002943",
        "00000007-0000-4000-8000-000000002945"
      ]
    },
    {
      leafKey: "C8.7-H#296",
      code: "C8.7-H",
      chapterCode: "C8",
      sectionCode: "C8.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002951",
        "00000007-0000-4000-8000-000000002952",
        "00000007-0000-4000-8000-000000002953",
        "00000007-0000-4000-8000-000000002954",
        "00000007-0000-4000-8000-000000002955"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002951",
        "00000007-0000-4000-8000-000000002952",
        "00000007-0000-4000-8000-000000002953",
        "00000007-0000-4000-8000-000000002955"
      ]
    },
    {
      leafKey: "C8.7-C#297",
      code: "C8.7-C",
      chapterCode: "C8",
      sectionCode: "C8.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002961",
        "00000007-0000-4000-8000-000000002962",
        "00000007-0000-4000-8000-000000002963",
        "00000007-0000-4000-8000-000000002964",
        "00000007-0000-4000-8000-000000002965"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002961",
        "00000007-0000-4000-8000-000000002962",
        "00000007-0000-4000-8000-000000002963",
        "00000007-0000-4000-8000-000000002965"
      ]
    },
    {
      leafKey: "C8.8-H#298",
      code: "C8.8-H",
      chapterCode: "C8",
      sectionCode: "C8.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002971",
        "00000007-0000-4000-8000-000000002972",
        "00000007-0000-4000-8000-000000002973",
        "00000007-0000-4000-8000-000000002974",
        "00000007-0000-4000-8000-000000002975"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002971",
        "00000007-0000-4000-8000-000000002972",
        "00000007-0000-4000-8000-000000002973",
        "00000007-0000-4000-8000-000000002975"
      ]
    },
    {
      leafKey: "C8.8-C#299",
      code: "C8.8-C",
      chapterCode: "C8",
      sectionCode: "C8.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002981",
        "00000007-0000-4000-8000-000000002982",
        "00000007-0000-4000-8000-000000002983",
        "00000007-0000-4000-8000-000000002984",
        "00000007-0000-4000-8000-000000002985"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002981",
        "00000007-0000-4000-8000-000000002982",
        "00000007-0000-4000-8000-000000002983",
        "00000007-0000-4000-8000-000000002985"
      ]
    },
    {
      leafKey: "C8.9-H#300",
      code: "C8.9-H",
      chapterCode: "C8",
      sectionCode: "C8.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002991",
        "00000007-0000-4000-8000-000000002992",
        "00000007-0000-4000-8000-000000002993"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "integration-technique",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002991",
        "00000007-0000-4000-8000-000000002992",
        "00000007-0000-4000-8000-000000002993"
      ]
    },
    {
      leafKey: "C8.9-C#301",
      code: "C8.9-C",
      chapterCode: "C8",
      sectionCode: "C8.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003001",
        "00000007-0000-4000-8000-000000003002",
        "00000007-0000-4000-8000-000000003003",
        "00000007-0000-4000-8000-000000003004",
        "00000007-0000-4000-8000-000000003005"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003001",
        "00000007-0000-4000-8000-000000003002",
        "00000007-0000-4000-8000-000000003003",
        "00000007-0000-4000-8000-000000003005"
      ]
    },
    {
      leafKey: "C8.10-D#302",
      code: "C8.10-D",
      chapterCode: "C8",
      sectionCode: "C8.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003011",
        "00000007-0000-4000-8000-000000003012",
        "00000007-0000-4000-8000-000000003013",
        "00000007-0000-4000-8000-000000003014",
        "00000007-0000-4000-8000-000000003015"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003011",
        "00000007-0000-4000-8000-000000003012",
        "00000007-0000-4000-8000-000000003013",
        "00000007-0000-4000-8000-000000003015"
      ]
    },
    {
      leafKey: "C8.10-H#303",
      code: "C8.10-H",
      chapterCode: "C8",
      sectionCode: "C8.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003021",
        "00000007-0000-4000-8000-000000003022",
        "00000007-0000-4000-8000-000000003023",
        "00000007-0000-4000-8000-000000003024",
        "00000007-0000-4000-8000-000000003025"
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
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003021",
        "00000007-0000-4000-8000-000000003022",
        "00000007-0000-4000-8000-000000003023",
        "00000007-0000-4000-8000-000000003025"
      ]
    },
    {
      leafKey: "C8.10-C#304",
      code: "C8.10-C",
      chapterCode: "C8",
      sectionCode: "C8.10",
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
      widgetKey: "limit-explorer",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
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
      leafKey: "C8.11-H#305",
      code: "C8.11-H",
      chapterCode: "C8",
      sectionCode: "C8.11",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003041",
        "00000007-0000-4000-8000-000000003042",
        "00000007-0000-4000-8000-000000003043"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "limit-explorer",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003041",
        "00000007-0000-4000-8000-000000003042",
        "00000007-0000-4000-8000-000000003043"
      ]
    },
    {
      leafKey: "C8.11-C#306",
      code: "C8.11-C",
      chapterCode: "C8",
      sectionCode: "C8.11",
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
      widgetKey: "proof-step-fill",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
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
      leafKey: "C8.12-A#307",
      code: "C8.12-A",
      chapterCode: "C8",
      sectionCode: "C8.12",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003061",
        "00000007-0000-4000-8000-000000003062",
        "00000007-0000-4000-8000-000000003063"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003061",
        "00000007-0000-4000-8000-000000003062",
        "00000007-0000-4000-8000-000000003063"
      ]
    },
    {
      leafKey: "C8.12-C#308",
      code: "C8.12-C",
      chapterCode: "C8",
      sectionCode: "C8.12",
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
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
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
      leafKey: "C8.13-A#309",
      code: "C8.13-A",
      chapterCode: "C8",
      sectionCode: "C8.13",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003081",
        "00000007-0000-4000-8000-000000003082",
        "00000007-0000-4000-8000-000000003083"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003081",
        "00000007-0000-4000-8000-000000003082",
        "00000007-0000-4000-8000-000000003083"
      ]
    },
    {
      leafKey: "C8.P-Q#310",
      code: "C8.P-Q",
      chapterCode: "C8",
      sectionCode: "C8.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003091",
        "00000007-0000-4000-8000-000000003092",
        "00000007-0000-4000-8000-000000003093"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003091",
        "00000007-0000-4000-8000-000000003092",
        "00000007-0000-4000-8000-000000003093"
      ]
    }
  ]
};
