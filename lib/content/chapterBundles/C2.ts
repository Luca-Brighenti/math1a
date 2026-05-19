import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000009",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C2",
    strand: "calculus",
    title: "Limits",
    order: 9,
    topicIds: ["00000002-0000-4000-8000-000000000009"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C2",
        note: "C2"
      }
    ],
    summary: "Full-course study track for Limits."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000009",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C2",
    strand: "calculus",
    course: "shared",
    title: "Limits",
    summary:
      "limit as x tends to infinity; large-x behaviour. basic rules for limits at infinity. the pinching theorem at infinity.",
    order: 9,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000008"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000173",
      "00000003-0000-4000-8000-000000000174",
      "00000003-0000-4000-8000-000000000175",
      "00000003-0000-4000-8000-000000000176",
      "00000003-0000-4000-8000-000000000177",
      "00000003-0000-4000-8000-000000000178",
      "00000003-0000-4000-8000-000000000179",
      "00000003-0000-4000-8000-000000000180",
      "00000003-0000-4000-8000-000000000181",
      "00000003-0000-4000-8000-000000000182",
      "00000003-0000-4000-8000-000000000183",
      "00000003-0000-4000-8000-000000000184",
      "00000003-0000-4000-8000-000000000185",
      "00000003-0000-4000-8000-000000000186",
      "00000003-0000-4000-8000-000000000187",
      "00000003-0000-4000-8000-000000000188",
      "00000003-0000-4000-8000-000000000189",
      "00000003-0000-4000-8000-000000000190",
      "00000003-0000-4000-8000-000000000191",
      "00000003-0000-4000-8000-000000000192",
      "00000003-0000-4000-8000-000000000193",
      "00000003-0000-4000-8000-000000000194"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C2",
        note: "C2"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.1-D",
      title: "Definitions: limit as x tends to infinity",
      order: 173,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001721",
        "00000007-0000-4000-8000-000000001722",
        "00000007-0000-4000-8000-000000001723",
        "00000007-0000-4000-8000-000000001724",
        "00000007-0000-4000-8000-000000001725"
      ],
      lessonMarkdown:
        "What this means:\nA limit at infinity describes the value approached by $f(x)$ when $x$ becomes arbitrarily large. It does not ask what happens at a particular input. It asks whether the graph eventually settles near one horizontal level.\n\n$$\\lim_{x\\to\\infty}f(x)=L$$\n\nmeans that the values of $f(x)$ can be forced as close as desired to $L$ by taking $x$ sufficiently large. Graphically, $y=L$ is a right-hand horizontal asymptote when the limit exists.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.1-T",
      title: "Subtopic: basic rules for limits at infinity",
      order: 174,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001731",
        "00000007-0000-4000-8000-000000001732",
        "00000007-0000-4000-8000-000000001733",
        "00000007-0000-4000-8000-000000001734",
        "00000007-0000-4000-8000-000000001735"
      ],
      lessonMarkdown:
        "What this means:\nLimit laws at infinity let you combine already-known finite limits. If\n\n$$\\lim_{x\\to\\infty}f(x)=L\\qquad\\text{and}\\qquad\\lim_{x\\to\\infty}g(x)=M,$$\n\nthen sums, differences, scalar multiples, and products behave as expected. Quotients also work when the denominator limit is non-zero:\n\n$$\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=\\frac{L}{M}\\quad(M\\ne0).$$\n\nThe trap is applying these rules before removing an indeterminate form.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.1-T",
      title: "Subtopic: the pinching theorem at infinity",
      order: 175,
      contentType: "theorem",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001741",
        "00000007-0000-4000-8000-000000001742",
        "00000007-0000-4000-8000-000000001743",
        "00000007-0000-4000-8000-000000001744",
        "00000007-0000-4000-8000-000000001745"
      ],
      lessonMarkdown:
        "What this means:\nThe pinching theorem is used when a function is hard to evaluate directly but can be trapped between two simpler functions. If eventually\n\n$$g(x)\\le f(x)\\le h(x)$$\n\nand\n\n$$\\lim_{x\\to\\infty}g(x)=\\lim_{x\\to\\infty}h(x)=L,$$\n\nthen $\\lim_{x\\to\\infty}f(x)=L$. The word eventually matters: the inequalities only need to hold for all sufficiently large $x$.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000176",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.1-T",
      title:
        "Subtopic: limits of the form f(x)/g(x), especially rational-function growth comparisons",
      order: 176,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001751",
        "00000007-0000-4000-8000-000000001752",
        "00000007-0000-4000-8000-000000001753",
        "00000007-0000-4000-8000-000000001754",
        "00000007-0000-4000-8000-000000001755"
      ],
      lessonMarkdown:
        "What this means:\nFor rational functions at infinity, compare the highest powers of $x$. Divide numerator and denominator by the highest power in the denominator. If the numerator has lower degree, the limit is $0$. If the degrees are equal, the limit is the ratio of leading coefficients. If the numerator has higher degree, the function usually diverges instead of approaching a finite number.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000177",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.1-T",
      title:
        "Subtopic: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods",
      order: 177,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001761",
        "00000007-0000-4000-8000-000000001762",
        "00000007-0000-4000-8000-000000001763",
        "00000007-0000-4000-8000-000000001764",
        "00000007-0000-4000-8000-000000001765"
      ],
      lessonMarkdown:
        "What this means:\nDifferences such as $\\infty-\\infty$ are indeterminate. The usual C2 move is to transform the expression before taking the limit. For square-root differences, multiply by the conjugate:\n\n$$\\sqrt{x^2+x}-x=\\frac{(x^2+x)-x^2}{\\sqrt{x^2+x}+x}=\\frac{x}{\\sqrt{x^2+x}+x}.$$\n\nAfter the transformation, divide by the dominant power of $x$.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000178",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.1-T",
      title:
        "Subtopic: indeterminate forms and how to transform them before evaluation",
      order: 178,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001771",
        "00000007-0000-4000-8000-000000001772",
        "00000007-0000-4000-8000-000000001773",
        "00000007-0000-4000-8000-000000001774",
        "00000007-0000-4000-8000-000000001775"
      ],
      lessonMarkdown:
        "What this means:\nAn indeterminate form is a warning that the limit laws do not yet decide the answer. Common forms in C2 include\n\n$$\\frac{\\infty}{\\infty},\\qquad \\infty-\\infty,qquad \\frac00.$$\n\nThey do not all mean the same answer. They mean the expression must be simplified, compared, rationalised, factored, or squeezed before evaluation.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000179",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.1-H",
      title: "Theorem/proposition family: basic limit rules",
      order: 179,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001781",
        "00000007-0000-4000-8000-000000001782",
        "00000007-0000-4000-8000-000000001783",
        "00000007-0000-4000-8000-000000001784",
        "00000007-0000-4000-8000-000000001785"
      ],
      lessonMarkdown:
        "What this means:\nThe C2 theorem toolkit at infinity has two roles. Limit laws combine functions whose limits are already known. The pinching theorem proves a limit by trapping a function between two functions with the same limit. Indeterminate-form work sits before these theorems: transform the expression until the theorem hypotheses are actually available.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000180",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.1-C",
      title: "Worked examples: limits of rational functions",
      order: 180,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001791",
        "00000007-0000-4000-8000-000000001792",
        "00000007-0000-4000-8000-000000001793",
        "00000007-0000-4000-8000-000000001794",
        "00000007-0000-4000-8000-000000001795"
      ],
      lessonMarkdown:
        "What this means:\nMost C2 infinity-limit computations fall into one of three exam patterns: compare dominant powers, rationalise a difference, or apply the pinching theorem. A clean solution names the pattern first, then performs the algebra that makes the limit law valid.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.2-D",
      title:
        "Definition: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers",
      order: 181,
      contentType: "definition",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001801",
        "00000007-0000-4000-8000-000000001802",
        "00000007-0000-4000-8000-000000001803",
        "00000007-0000-4000-8000-000000001804",
        "00000007-0000-4000-8000-000000001805"
      ],
      lessonMarkdown:
        "What this means:\nThe formal definition says that $f(x)$ tends to $L$ as $x\\to\\infty$ when every requested vertical tolerance can be met by going far enough to the right:\n\n$$\\forall\\epsilon>0\\ \\exists M\\ \\text{such that}\\ x>M\\Rightarrow |f(x)-L|<\\epsilon.$$\n\nThe number $M$ may depend on $\\epsilon$. Smaller $\\epsilon$ usually requires larger $M$.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.2-C",
      title: "Worked examples: interpret epsilon/M bands geometrically",
      order: 182,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001811",
        "00000007-0000-4000-8000-000000001812",
        "00000007-0000-4000-8000-000000001813",
        "00000007-0000-4000-8000-000000001814",
        "00000007-0000-4000-8000-000000001815"
      ],
      lessonMarkdown:
        "What this means:\nThe inequality\n\n$$|f(x)-L|<\\epsilon$$\n\nmeans the graph lies inside the horizontal strip\n\n$$L-\\epsilon<f(x)<L+\\epsilon.$$\n\nThe definition asks for a vertical strip target first, then a horizontal threshold $M$ that makes the right-hand tail of the graph stay inside that target.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.3-P",
      title: "Proof topic: proving that lim f(x)=L using the limit definition",
      order: 183,
      contentType: "proof",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001821",
        "00000007-0000-4000-8000-000000001822",
        "00000007-0000-4000-8000-000000001823"
      ],
      lessonMarkdown:
        "What this means:\nAn epsilon-M proof works backwards first and then presents the argument forwards. Begin with $|f(x)-L|<\\epsilon$, manipulate it until it is guaranteed by a condition of the form $x>M$, then choose such an $M$. The final proof starts: let $\\epsilon>0$ be given.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.3-C",
      title:
        "Worked examples: construct epsilon/M proofs for rational and reciprocal functions",
      order: 184,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001831",
        "00000007-0000-4000-8000-000000001832",
        "00000007-0000-4000-8000-000000001833",
        "00000007-0000-4000-8000-000000001834",
        "00000007-0000-4000-8000-000000001835"
      ],
      lessonMarkdown:
        "What this means:\nFor rational or reciprocal functions, choose $M$ large enough to make every denominator estimate legal. It is common to use a maximum such as\n\n$$M=\\max\\{1,1/\\epsilon\\}$$\n\nso the proof can say both $x>1$ and $x>1/\\epsilon$ when needed.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.4-P",
      title: "Proof topic: MATH1141-only proofs of limit laws",
      order: 185,
      contentType: "proof",
      interactivityCandidate: "step-fill",
      priority: 3,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001841",
        "00000007-0000-4000-8000-000000001842"
      ],
      lessonMarkdown:
        "What this means:\nThe MATH1141 proof version of the limit laws is mostly about splitting the requested error. For a sum, make each part smaller than $\\epsilon/2$:\n\n$$|f(x)+g(x)-(L+M)|\\le |f(x)-L|+|g(x)-M|.$$\n\nThen choose a threshold large enough for both estimates to hold.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000186",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.4-H",
      title:
        "Theorems: sum, difference, scalar multiple, product, quotient, and order-preserving limit laws",
      order: 186,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001851",
        "00000007-0000-4000-8000-000000001852",
        "00000007-0000-4000-8000-000000001853"
      ],
      lessonMarkdown:
        "What this means:\nThe theorem family includes sum, difference, scalar multiple, product, quotient, and order-preserving laws. The quotient law requires the denominator limit to be non-zero. The order law says that if $f(x)\\le g(x)$ eventually and both limits exist, then the limiting values keep the same order.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000187",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.5-D",
      title: "Definitions: left-hand limit",
      order: 187,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001861",
        "00000007-0000-4000-8000-000000001862",
        "00000007-0000-4000-8000-000000001863",
        "00000007-0000-4000-8000-000000001864",
        "00000007-0000-4000-8000-000000001865"
      ],
      lessonMarkdown:
        "What this means:\nA right-hand limit approaches $a$ through values $x>a$, and a left-hand limit approaches through values $x<a$. A two-sided limit exists exactly when both one-sided limits exist and are equal:\n\n$$\\lim_{x\\to a}f(x)=L\\iff \\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x).$$\n\nContinuity adds the actual function value: the limit must equal $f(a)$.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000188",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.5-T",
      title: "Subtopic: left-hand, right-hand and two-sided limits",
      order: 188,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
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
        "What this means:\nOne-sided notation records the direction of approach. The symbol $x\\to a^-$ means values less than $a$ approach $a$; $x\\to a^+$ means values greater than $a$ approach $a$. A two-sided limit can only be claimed after both sides have been checked.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000189",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.5-T",
      title: "Subtopic: limits and continuous functions",
      order: 189,
      contentType: "theorem",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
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
        "What this means:\nFor a continuous function, limits can be evaluated by substitution:\n\n$$\\lim_{x\\to a}f(x)=f(a).$$\n\nPolynomials are continuous everywhere, and rational functions are continuous where their denominators are non-zero. This rule is powerful only after the function is known to be continuous at the point.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000190",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.5-T",
      title: "Subtopic: rules for limits at a point",
      order: 190,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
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
        "What this means:\nPointwise limit laws mirror the rules at infinity. Once $f(x)\\to L$ and $g(x)\\to M$ as $x\\to a$, you can combine them using sums, differences, scalar multiples, products, and quotients when $M\\ne0$. The main exam trap is using the quotient rule when the denominator limit is zero.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.5-H",
      title: "Theorems/proposition family: pointwise limit rules",
      order: 191,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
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
        "What this means:\nThe pointwise theorem family includes algebraic limit laws, continuous-function substitution, continuous composition, and the pinching theorem. Composition needs the outside function to be continuous at the limiting value. Pinching works near $a$ when the inequalities hold for $x$ sufficiently close to $a$.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.5-C",
      title: "Worked examples: evaluate point limits",
      order: 192,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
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
        "What this means:\nPoint-limit examples often involve substitution, one-sided comparison, cancellation of a removable factor, or pinching. When a formula is undefined at the target point, simplify only for nearby $x$, keep the excluded point in mind, and then take the limit.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.6-A",
      title: "Application: Maple limit syntax and graph-supported limit exploration",
      order: 193,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001921",
        "00000007-0000-4000-8000-000000001922",
        "00000007-0000-4000-8000-000000001923"
      ],
      lessonMarkdown:
        "What this means:\nMaple-style limit work supports the hand method. Use commands such as\n\n$$\\texttt{limit}(1/x,x=\\texttt{infinity})$$\n\nand one-sided commands such as\n\n$$\\texttt{limit}(f(x),x=a,\\texttt{left}).$$\n\nA graph can suggest the answer, but the exam solution still needs the correct limit law, one-sided check, simplification, or theorem.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.P-Q",
      title:
        "Practice categories: limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit ...",
      order: 194,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001931",
        "00000007-0000-4000-8000-000000001932",
        "00000007-0000-4000-8000-000000001933"
      ],
      lessonMarkdown:
        "What this means:\nA reliable C2 practice workflow is\n\n$$\\text{form}\\to\\text{method}\\to\\text{hypotheses}\\to\\text{answer}.$$\n\nFirst identify the form: infinity limit, point limit, one-sided limit, indeterminate form, or proof. Then choose the method: dominant terms, rationalisation, cancellation, pinching, limit law, continuity, or epsilon-M proof. Finally check theorem hypotheses before writing the final value.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      inventoryCode: "C2.1-D",
      kind: "definition",
      title: "C2.1 Limits at Infinity and Large-x Behaviour",
      bodyMarkdown:
        "What this means:\nA limit at infinity describes the value approached by $f(x)$ when $x$ becomes arbitrarily large. It does not ask what happens at a particular input. It asks whether the graph eventually settles near one horizontal level.\n\n$$\\lim_{x\\to\\infty}f(x)=L$$\n\nmeans that the values of $f(x)$ can be forced as close as desired to $L$ by taking $x$ sufficiently large. Graphically, $y=L$ is a right-hand horizontal asymptote when the limit exists.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\lim_{x\\to\\infty}f(x)=L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001721",
        "00000007-0000-4000-8000-000000001722",
        "00000007-0000-4000-8000-000000001723",
        "00000007-0000-4000-8000-000000001724",
        "00000007-0000-4000-8000-000000001725"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      inventoryCode: "C2.1-T",
      kind: "theorem",
      title: "C2.1 Basic Rules for Limits at Infinity",
      bodyMarkdown:
        "What this means:\nLimit laws at infinity let you combine already-known finite limits. If\n\n$$\\lim_{x\\to\\infty}f(x)=L\\qquad\\text{and}\\qquad\\lim_{x\\to\\infty}g(x)=M,$$\n\nthen sums, differences, scalar multiples, and products behave as expected. Quotients also work when the denominator limit is non-zero:\n\n$$\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=\\frac{L}{M}\\quad(M\\ne0).$$\n\nThe trap is applying these rules before removing an indeterminate form.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\lim_{x\\to\\infty}(f(x)+g(x))=\\lim_{x\\to\\infty}f(x)+\\lim_{x\\to\\infty}g(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001731",
        "00000007-0000-4000-8000-000000001732",
        "00000007-0000-4000-8000-000000001733",
        "00000007-0000-4000-8000-000000001734",
        "00000007-0000-4000-8000-000000001735"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      inventoryCode: "C2.1-T",
      kind: "theorem",
      title: "C2.1 Pinching Theorem at Infinity",
      bodyMarkdown:
        "What this means:\nThe pinching theorem is used when a function is hard to evaluate directly but can be trapped between two simpler functions. If eventually\n\n$$g(x)\\le f(x)\\le h(x)$$\n\nand\n\n$$\\lim_{x\\to\\infty}g(x)=\\lim_{x\\to\\infty}h(x)=L,$$\n\nthen $\\lim_{x\\to\\infty}f(x)=L$. The word eventually matters: the inequalities only need to hold for all sufficiently large $x$.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "g(x)\\le f(x)\\le h(x),\\quad \\lim_{x\\to\\infty}g(x)=\\lim_{x\\to\\infty}h(x)=L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001741",
        "00000007-0000-4000-8000-000000001742",
        "00000007-0000-4000-8000-000000001743",
        "00000007-0000-4000-8000-000000001744",
        "00000007-0000-4000-8000-000000001745"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000176",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      inventoryCode: "C2.1-T",
      kind: "computation",
      title: "C2.1 Rational Growth Comparisons",
      bodyMarkdown:
        "What this means:\nFor rational functions at infinity, compare the highest powers of $x$. Divide numerator and denominator by the highest power in the denominator. If the numerator has lower degree, the limit is $0$. If the degrees are equal, the limit is the ratio of leading coefficients. If the numerator has higher degree, the function usually diverges instead of approaching a finite number.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\lim_{x\\to\\infty}\\frac{a_nx^n+\\cdots}{b_mx^m+\\cdots}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001751",
        "00000007-0000-4000-8000-000000001752",
        "00000007-0000-4000-8000-000000001753",
        "00000007-0000-4000-8000-000000001754",
        "00000007-0000-4000-8000-000000001755"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000177",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      inventoryCode: "C2.1-T",
      kind: "computation",
      title: "C2.1 Difference Forms and Rationalisation",
      bodyMarkdown:
        "What this means:\nDifferences such as $\\infty-\\infty$ are indeterminate. The usual C2 move is to transform the expression before taking the limit. For square-root differences, multiply by the conjugate:\n\n$$\\sqrt{x^2+x}-x=\\frac{(x^2+x)-x^2}{\\sqrt{x^2+x}+x}=\\frac{x}{\\sqrt{x^2+x}+x}.$$\n\nAfter the transformation, divide by the dominant power of $x$.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\sqrt{x^2+x}-x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001761",
        "00000007-0000-4000-8000-000000001762",
        "00000007-0000-4000-8000-000000001763",
        "00000007-0000-4000-8000-000000001764",
        "00000007-0000-4000-8000-000000001765"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000178",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      inventoryCode: "C2.1-T",
      kind: "definition",
      title: "C2.1 Indeterminate Forms",
      bodyMarkdown:
        "What this means:\nAn indeterminate form is a warning that the limit laws do not yet decide the answer. Common forms in C2 include\n\n$$\\frac{\\infty}{\\infty},\\qquad \\infty-\\infty,qquad \\frac00.$$\n\nThey do not all mean the same answer. They mean the expression must be simplified, compared, rationalised, factored, or squeezed before evaluation.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{\\infty}{\\infty},\\quad \\infty-\\infty,\\quad \\frac{0}{0}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001771",
        "00000007-0000-4000-8000-000000001772",
        "00000007-0000-4000-8000-000000001773",
        "00000007-0000-4000-8000-000000001774",
        "00000007-0000-4000-8000-000000001775"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000179",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      inventoryCode: "C2.1-H",
      kind: "theorem",
      title: "C2.1 Theorem Family for Infinity Limits",
      bodyMarkdown:
        "What this means:\nThe C2 theorem toolkit at infinity has two roles. Limit laws combine functions whose limits are already known. The pinching theorem proves a limit by trapping a function between two functions with the same limit. Indeterminate-form work sits before these theorems: transform the expression until the theorem hypotheses are actually available.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\lim_{x\\to\\infty}f(x)=L,\\quad \\lim_{x\\to\\infty}g(x)=M",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001781",
        "00000007-0000-4000-8000-000000001782",
        "00000007-0000-4000-8000-000000001783",
        "00000007-0000-4000-8000-000000001784",
        "00000007-0000-4000-8000-000000001785"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000180",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      inventoryCode: "C2.1-C",
      kind: "computation",
      title: "C2.1 Worked Limit Patterns at Infinity",
      bodyMarkdown:
        "What this means:\nMost C2 infinity-limit computations fall into one of three exam patterns: compare dominant powers, rationalise a difference, or apply the pinching theorem. A clean solution names the pattern first, then performs the algebra that makes the limit law valid.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\text{dominant terms}\\quad\\text{rationalisation}\\quad\\text{pinching}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001791",
        "00000007-0000-4000-8000-000000001792",
        "00000007-0000-4000-8000-000000001793",
        "00000007-0000-4000-8000-000000001794",
        "00000007-0000-4000-8000-000000001795"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      inventoryCode: "C2.2-D",
      kind: "definition",
      title: "C2.2 Epsilon-M Definition of a Limit at Infinity",
      bodyMarkdown:
        "What this means:\nThe formal definition says that $f(x)$ tends to $L$ as $x\\to\\infty$ when every requested vertical tolerance can be met by going far enough to the right:\n\n$$\\forall\\epsilon>0\\ \\exists M\\ \\text{such that}\\ x>M\\Rightarrow |f(x)-L|<\\epsilon.$$\n\nThe number $M$ may depend on $\\epsilon$. Smaller $\\epsilon$ usually requires larger $M$.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\forall\\epsilon>0\\ \\exists M\\ \\forall x>M:\\ |f(x)-L|<\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001801",
        "00000007-0000-4000-8000-000000001802",
        "00000007-0000-4000-8000-000000001803",
        "00000007-0000-4000-8000-000000001804",
        "00000007-0000-4000-8000-000000001805"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      inventoryCode: "C2.2-C",
      kind: "computation",
      title: "C2.2 Geometric Meaning of Epsilon Bands",
      bodyMarkdown:
        "What this means:\nThe inequality\n\n$$|f(x)-L|<\\epsilon$$\n\nmeans the graph lies inside the horizontal strip\n\n$$L-\\epsilon<f(x)<L+\\epsilon.$$\n\nThe definition asks for a vertical strip target first, then a horizontal threshold $M$ that makes the right-hand tail of the graph stay inside that target.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex: "L-\\epsilon<f(x)<L+\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001811",
        "00000007-0000-4000-8000-000000001812",
        "00000007-0000-4000-8000-000000001813",
        "00000007-0000-4000-8000-000000001814",
        "00000007-0000-4000-8000-000000001815"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      inventoryCode: "C2.3-P",
      kind: "proof",
      title: "C2.3 Proving Limits from the Definition",
      bodyMarkdown:
        "What this means:\nAn epsilon-M proof works backwards first and then presents the argument forwards. Begin with $|f(x)-L|<\\epsilon$, manipulate it until it is guaranteed by a condition of the form $x>M$, then choose such an $M$. The final proof starts: let $\\epsilon>0$ be given.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex: "|f(x)-L|<\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001821",
        "00000007-0000-4000-8000-000000001822",
        "00000007-0000-4000-8000-000000001823"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      inventoryCode: "C2.3-C",
      kind: "computation",
      title: "C2.3 Constructing Epsilon-M Proofs",
      bodyMarkdown:
        "What this means:\nFor rational or reciprocal functions, choose $M$ large enough to make every denominator estimate legal. It is common to use a maximum such as\n\n$$M=\\max\\{1,1/\\epsilon\\}$$\n\nso the proof can say both $x>1$ and $x>1/\\epsilon$ when needed.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex: "M=\\max\\{1,1/\\epsilon\\}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001831",
        "00000007-0000-4000-8000-000000001832",
        "00000007-0000-4000-8000-000000001833",
        "00000007-0000-4000-8000-000000001834",
        "00000007-0000-4000-8000-000000001835"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      inventoryCode: "C2.4-P",
      kind: "proof",
      title: "C2.4 Proofs of Basic Limit Laws",
      bodyMarkdown:
        "What this means:\nThe MATH1141 proof version of the limit laws is mostly about splitting the requested error. For a sum, make each part smaller than $\\epsilon/2$:\n\n$$|f(x)+g(x)-(L+M)|\\le |f(x)-L|+|g(x)-M|.$$\n\nThen choose a threshold large enough for both estimates to hold.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{\\epsilon}{2}+\\frac{\\epsilon}{2}=\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001841",
        "00000007-0000-4000-8000-000000001842"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000186",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      inventoryCode: "C2.4-H",
      kind: "theorem",
      title: "C2.4 Algebraic Limit Laws and Order Law",
      bodyMarkdown:
        "What this means:\nThe theorem family includes sum, difference, scalar multiple, product, quotient, and order-preserving laws. The quotient law requires the denominator limit to be non-zero. The order law says that if $f(x)\\le g(x)$ eventually and both limits exist, then the limiting values keep the same order.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\lim(f\\pm g)=L\\pm M,\\quad \\lim(fg)=LM,\\quad \\lim\\frac fg=\\frac LM",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001851",
        "00000007-0000-4000-8000-000000001852",
        "00000007-0000-4000-8000-000000001853"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000187",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      inventoryCode: "C2.5-D",
      kind: "definition",
      title: "C2.5 One-Sided, Two-Sided, and Continuity Limits",
      bodyMarkdown:
        "What this means:\nA right-hand limit approaches $a$ through values $x>a$, and a left-hand limit approaches through values $x<a$. A two-sided limit exists exactly when both one-sided limits exist and are equal:\n\n$$\\lim_{x\\to a}f(x)=L\\iff \\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x).$$\n\nContinuity adds the actual function value: the limit must equal $f(a)$.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\lim_{x\\to a}f(x)=L\\iff \\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001861",
        "00000007-0000-4000-8000-000000001862",
        "00000007-0000-4000-8000-000000001863",
        "00000007-0000-4000-8000-000000001864",
        "00000007-0000-4000-8000-000000001865"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000188",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      inventoryCode: "C2.5-T",
      kind: "definition",
      title: "C2.5 Left-Hand, Right-Hand, and Two-Sided Limits",
      bodyMarkdown:
        "What this means:\nOne-sided notation records the direction of approach. The symbol $x\\to a^-$ means values less than $a$ approach $a$; $x\\to a^+$ means values greater than $a$ approach $a$. A two-sided limit can only be claimed after both sides have been checked.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\lim_{x\\to a^-}f(x),\\quad \\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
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
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      inventoryCode: "C2.5-T",
      kind: "theorem",
      title: "C2.5 Limits and Continuous Functions",
      bodyMarkdown:
        "What this means:\nFor a continuous function, limits can be evaluated by substitution:\n\n$$\\lim_{x\\to a}f(x)=f(a).$$\n\nPolynomials are continuous everywhere, and rational functions are continuous where their denominators are non-zero. This rule is powerful only after the function is known to be continuous at the point.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\lim_{x\\to a}f(x)=f(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      inventoryCode: "C2.5-T",
      kind: "theorem",
      title: "C2.5 Rules for Limits at a Point",
      bodyMarkdown:
        "What this means:\nPointwise limit laws mirror the rules at infinity. Once $f(x)\\to L$ and $g(x)\\to M$ as $x\\to a$, you can combine them using sums, differences, scalar multiples, products, and quotients when $M\\ne0$. The main exam trap is using the quotient rule when the denominator limit is zero.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\lim_{x\\to a}(f(x)g(x))=\\left(\\lim_{x\\to a}f(x)\\right)\\left(\\lim_{x\\to a}g(x)\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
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
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      inventoryCode: "C2.5-H",
      kind: "theorem",
      title: "C2.5 Composition, Substitution, and Pinching at a Point",
      bodyMarkdown:
        "What this means:\nThe pointwise theorem family includes algebraic limit laws, continuous-function substitution, continuous composition, and the pinching theorem. Composition needs the outside function to be continuous at the limiting value. Pinching works near $a$ when the inequalities hold for $x$ sufficiently close to $a$.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "g(x)\\le f(x)\\le h(x),\\quad \\lim_{x\\to a}g(x)=\\lim_{x\\to a}h(x)=L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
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
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      inventoryCode: "C2.5-C",
      kind: "computation",
      title: "C2.5 Worked Point-Limit Examples",
      bodyMarkdown:
        "What this means:\nPoint-limit examples often involve substitution, one-sided comparison, cancellation of a removable factor, or pinching. When a formula is undefined at the target point, simplify only for nearby $x$, keep the excluded point in mind, and then take the limit.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{x^2-1}{x-1}=x+1\\quad(x\\ne1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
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
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000193",
      inventoryCode: "C2.6-A",
      kind: "application",
      title: "C2.6 Maple Syntax for Limit Exploration",
      bodyMarkdown:
        "What this means:\nMaple-style limit work supports the hand method. Use commands such as\n\n$$\\texttt{limit}(1/x,x=\\texttt{infinity})$$\n\nand one-sided commands such as\n\n$$\\texttt{limit}(f(x),x=a,\\texttt{left}).$$\n\nA graph can suggest the answer, but the exam solution still needs the correct limit law, one-sided check, simplification, or theorem.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\texttt{limit}(f(x),x=a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000001921",
        "00000007-0000-4000-8000-000000001922",
        "00000007-0000-4000-8000-000000001923"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000194",
      inventoryCode: "C2.P-Q",
      kind: "computation",
      title: "C2.P Chapter 2 Exam Practice Checklist",
      bodyMarkdown:
        "What this means:\nA reliable C2 practice workflow is\n\n$$\\text{form}\\to\\text{method}\\to\\text{hypotheses}\\to\\text{answer}.$$\n\nFirst identify the form: infinity limit, point limit, one-sided limit, indeterminate form, or proof. Then choose the method: dominant terms, rationalisation, cancellation, pinching, limit law, continuity, or epsilon-M proof. Finally check theorem hypotheses before writing the final value.\n\nWhy this matters:\nLimits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.\n\nCommon trap:\nSubstituting into a discontinuous expression without simplification.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\lim_{x\\to a}f(x)=L$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\text{form}\\to\\text{method}\\to\\text{hypotheses}\\to\\text{answer}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000001931",
        "00000007-0000-4000-8000-000000001932",
        "00000007-0000-4000-8000-000000001933"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      inventoryCode: "C2.1-D",
      title: "Read a horizontal asymptote from a formula",
      promptMarkdown:
        "Goal: Find $\\lim_{x\\to\\infty}\\frac{3x+1}{x+5}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: limit as x tends to infinity; large-x behaviour.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "For large $x$, the highest powers dominate the numerator and denominator.",
        "Divide top and bottom by $x$ to get $\\frac{3+1/x}{1+5/x}$.",
        "As $x\\to\\infty$, the terms $1/x$ and $5/x$ approach $0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown:
        "The limit is $3$, so $y=3$ is the right-hand horizontal asymptote.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      inventoryCode: "C2.1-T",
      title: "Use finite limit laws",
      promptMarkdown:
        "Goal: Suppose $\\lim_{x\\to\\infty}f(x)=2$ and $\\lim_{x\\to\\infty}g(x)=-1$. Find $\\lim_{x\\to\\infty}(3f(x)-g(x))$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: basic rules for limits at infinity.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use the scalar multiple rule on $3f(x)$.",
        "Use the difference rule for $3f(x)-g(x)$.",
        "Substitute the known limits: $3(2)-(-1)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown: "The limit is $7$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      inventoryCode: "C2.1-T",
      title: "Pinch an oscillating expression",
      promptMarkdown:
        "Goal: Find $\\lim_{x\\to\\infty}\\frac{\\sin x}{x}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: the pinching theorem at infinity.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $-1\\le\\sin x\\le1$.",
        "For $x>0$, divide by $x$ to get $-1/x\\le\\sin x/x\\le1/x$.",
        "Both bounding functions tend to $0$ as $x\\to\\infty$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown:
        "By the pinching theorem, $\\lim_{x\\to\\infty}\\frac{\\sin x}{x}=0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000176",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      inventoryCode: "C2.1-T",
      title: "Compare leading degrees",
      promptMarkdown:
        "Goal: Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2-x+1}{5x^2+3}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: limits of the form f(x)/g(x), especially rational-function growth comparisons.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The top and bottom both have degree $2$.",
        "Divide by $x^2$ to get $\\frac{2-1/x+1/x^2}{5+3/x^2}$.",
        "The lower-power terms vanish as $x\\to\\infty$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown: "The limit is $\\frac25$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000177",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      inventoryCode: "C2.1-T",
      title: "Rationalise a root difference",
      promptMarkdown:
        "Goal: Find $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Multiply by the conjugate $\\sqrt{x^2+x}+x$.",
        "Simplify the numerator to $x$.",
        "Divide numerator and denominator by $x$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown:
        "The expression becomes $\\frac{1}{\\sqrt{1+1/x}+1}$, so the limit is $\\frac12$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000178",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      inventoryCode: "C2.1-T",
      title: "Recognise before evaluating",
      promptMarkdown:
        "Goal: Explain why $\\lim_{x\\to\\infty}\\left(\\sqrt{x^2+1}-x\\right)$ should not be evaluated by saying $\\infty-\\infty=0$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: indeterminate forms and how to transform them before evaluation.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Both terms grow without bound.",
        "The displayed form is $\\infty-\\infty$, which is indeterminate.",
        "Rationalise before taking the limit.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown:
        "The expression equals $\\frac{1}{\\sqrt{x^2+1}+x}$ and tends to $0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000179",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      inventoryCode: "C2.1-H",
      title: "Choose the theorem before computing",
      promptMarkdown:
        "Goal: For $-1/x\\le f(x)\\le1/x$, identify the theorem and find $\\lim_{x\\to\\infty}f(x)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: basic limit rules; pinching theorem; indeterminate-form handling.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The function is trapped between two bounding functions.",
        "Both $-1/x$ and $1/x$ tend to $0$.",
        "The relevant theorem is the pinching theorem.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown: "The limit is $0$ by the pinching theorem.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000180",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      inventoryCode: "C2.1-C",
      title: "Pick the right infinity-limit method",
      promptMarkdown:
        "Goal: Evaluate $\\lim_{x\\to\\infty}\\frac{x\\cos x}{x^2+1}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Since $-1\\le\\cos x\\le1$, multiply by $x/(x^2+1)$ for large positive $x$.",
        "This gives $-\\frac{x}{x^2+1}\\le\\frac{x\\cos x}{x^2+1}\\le\\frac{x}{x^2+1}$.",
        "Both bounds tend to $0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown: "The limit is $0$ by pinching.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      inventoryCode: "C2.2-D",
      title: "Decode the quantifiers",
      promptMarkdown:
        "Goal: In the definition of $\\lim_{x\\to\\infty}f(x)=L$, what must be true after $x>M$? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Start with an arbitrary tolerance $\\epsilon>0$.",
        "Choose a threshold $M$.",
        "For every $x>M$, the output must stay in the band around $L$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown: "The required inequality is $|f(x)-L|<\\epsilon$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      inventoryCode: "C2.2-C",
      title: "Find a threshold for a strip",
      promptMarkdown:
        "Goal: For $f(x)=1/x$ and $L=0$, find a suitable $M$ when $\\epsilon=0.01$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: interpret epsilon/M bands geometrically.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The condition is $|1/x-0|<0.01$.",
        "For $x>0$, this is $1/x<0.01$.",
        "Solving gives $x>100$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown: "A valid threshold is $M=100$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      inventoryCode: "C2.3-P",
      title: "Prove a reciprocal limit",
      promptMarkdown:
        "Goal: Prove $\\lim_{x\\to\\infty}\\frac1x=0$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: proving that lim f(x)=L using the limit definition; choosing M in response to epsilon.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "We need $|1/x-0|<\\epsilon$.",
        "For $x>0$, this is $1/x<\\epsilon$.",
        "It is enough to require $x>1/\\epsilon$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown: "Choose $M=1/\\epsilon$. If $x>M$, then $|1/x-0|<\\epsilon$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      inventoryCode: "C2.3-C",
      title: "Handle a denominator estimate",
      promptMarkdown:
        "Goal: Prove $\\lim_{x\\to\\infty}\\frac{2}{x+1}=0$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: construct epsilon/M proofs for rational and reciprocal functions.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "For $x>0$, $x+1>x$, so $0<\\frac{2}{x+1}<\\frac2x$.",
        "It is enough to force $2/x<\\epsilon$.",
        "Choose $M=2/\\epsilon$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown: "If $x>M$, then $\\left|\\frac{2}{x+1}-0\\right|<\\epsilon$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      inventoryCode: "C2.4-P",
      title: "Prove the sum law structure",
      promptMarkdown:
        "Goal: If $f(x)\\to L$ and $g(x)\\to M$ as $x\\to\\infty$, outline why $f(x)+g(x)\\to L+M$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: MATH1141-only proofs of limit laws.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use the triangle inequality to split the error.",
        "Make $|f(x)-L|<\\epsilon/2$ and $|g(x)-M|<\\epsilon/2$.",
        "Take the larger of the two required thresholds.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown:
        "The total error is less than $\\epsilon/2+\\epsilon/2=\\epsilon$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000186",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      inventoryCode: "C2.4-H",
      title: "Check a quotient-law hypothesis",
      promptMarkdown:
        "Goal: If $f(x)\\to3$ and $g(x)\\to0$, can the quotient law alone find $\\lim f(x)/g(x)$? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: sum, difference, scalar multiple, product, quotient, and order-preserving limit laws.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The quotient law requires the denominator limit to be non-zero.",
        "Here the denominator limit is $0$.",
        "The theorem does not apply.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown:
        "More information is needed; the quotient law alone is invalid.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000187",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      inventoryCode: "C2.5-D",
      title: "Compare one-sided limits",
      promptMarkdown:
        "Goal: For $f(x)=\\begin{cases}1,&x<0\\\\2,&x\\ge0\\end{cases}$, decide whether $\\lim_{x\\to0}f(x)$ exists. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: left-hand limit; right-hand limit; two-sided limit; continuity via limits.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The left-hand limit is $1$.",
        "The right-hand limit is $2$.",
        "The one-sided limits are not equal.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown: "The two-sided limit does not exist.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000188",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      inventoryCode: "C2.5-T",
      title: "Use direction of approach",
      promptMarkdown:
        "Goal: Find the one-sided limits of $f(x)=|x|/x$ at $0$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: left-hand, right-hand and two-sided limits.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "For $x>0$, $|x|/x=1$.",
        "For $x<0$, $|x|/x=-1$.",
        "The two one-sided limits differ.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown:
        "$\\lim_{x\\to0^+}|x|/x=1$, $\\lim_{x\\to0^-}|x|/x=-1$, so the two-sided limit does not exist.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000189",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      inventoryCode: "C2.5-T",
      title: "Use continuity by substitution",
      promptMarkdown:
        "Goal: Find $\\lim_{x\\to2}(x^2+3x)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: limits and continuous functions.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The function is a polynomial, so it is continuous everywhere.",
        "Substitute $x=2$.",
        "Compute $2^2+3(2)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown: "The limit is $10$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000190",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      inventoryCode: "C2.5-T",
      title: "Apply pointwise laws",
      promptMarkdown:
        "Goal: If $\\lim_{x\\to a}f(x)=4$ and $\\lim_{x\\to a}g(x)=2$, find $\\lim_{x\\to a}\\frac{f(x)-g(x)}{g(x)}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: rules for limits at a point.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use the difference law in the numerator.",
        "Check the denominator limit is $2\\ne0$.",
        "Apply the quotient law.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown: "The limit is $\\frac{4-2}{2}=1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      inventoryCode: "C2.5-H",
      title: "Pinch near a point",
      promptMarkdown:
        "Goal: Use pinching to find $\\lim_{x\\to0}x\\sin(1/x)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $-1\\le\\sin(1/x)\\le1$.",
        "Multiply by $|x|$ in the equivalent bound $-|x|\\le x\\sin(1/x)\\le |x|$.",
        "Both $-|x|$ and $|x|$ tend to $0$ as $x\\to0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown: "The limit is $0$ by the pinching theorem.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      inventoryCode: "C2.5-C",
      title: "Remove a factor before the limit",
      promptMarkdown:
        "Goal: Find $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: evaluate point limits; compare one-sided limits; use algebraic simplification and continuity.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Factor $x^2-1=(x-1)(x+1)$.",
        "For $x\\ne1$, cancel the common factor.",
        "The nearby expression is $x+1$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown:
        "The limit is $2$, even though the original expression is undefined at $x=1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000193",
      inventoryCode: "C2.6-A",
      title: "Pair software output with reasoning",
      promptMarkdown:
        "Goal: What should you check after software reports a two-sided limit for a piecewise expression? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Maple limit syntax and graph-supported limit exploration.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Check the left-hand and right-hand rules near the joining point.",
        "Confirm the function is defined where continuity is being claimed.",
        "Use the software output as a check, not as the proof.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown:
        "For C2, software is useful only when paired with one-sided and domain reasoning.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000194",
      inventoryCode: "C2.P-Q",
      title: "Classify a mixed limit problem",
      promptMarkdown:
        "Goal: Describe the method for $\\lim_{x\\to\\infty}\\left(\\sqrt{x^2+x}-x\\right)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit laws, Maple.",
        "Write the formal anchor before calculating: $\\lim_{x\\to a}f(x)=L$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The expression has the form $\\infty-\\infty$.",
        "Choose rationalisation using the conjugate.",
        "After rationalising, divide by the dominant power of $x$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Substituting into a discontinuous expression without simplification."
      ],
      conclusionMarkdown: "The limit is $\\frac12$, and the method is rationalisation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      inventoryCode: "C2.1-D",
      title: "Practice set: C2.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001721",
        "00000007-0000-4000-8000-000000001722",
        "00000007-0000-4000-8000-000000001723",
        "00000007-0000-4000-8000-000000001724",
        "00000007-0000-4000-8000-000000001725"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      inventoryCode: "C2.1-T",
      title: "Practice set: C2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001731",
        "00000007-0000-4000-8000-000000001732",
        "00000007-0000-4000-8000-000000001733",
        "00000007-0000-4000-8000-000000001734",
        "00000007-0000-4000-8000-000000001735"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      inventoryCode: "C2.1-T",
      title: "Practice set: C2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001741",
        "00000007-0000-4000-8000-000000001742",
        "00000007-0000-4000-8000-000000001743",
        "00000007-0000-4000-8000-000000001744",
        "00000007-0000-4000-8000-000000001745"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000176",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      inventoryCode: "C2.1-T",
      title: "Practice set: C2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001751",
        "00000007-0000-4000-8000-000000001752",
        "00000007-0000-4000-8000-000000001753",
        "00000007-0000-4000-8000-000000001754",
        "00000007-0000-4000-8000-000000001755"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000177",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      inventoryCode: "C2.1-T",
      title: "Practice set: C2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001761",
        "00000007-0000-4000-8000-000000001762",
        "00000007-0000-4000-8000-000000001763",
        "00000007-0000-4000-8000-000000001764",
        "00000007-0000-4000-8000-000000001765"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000178",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      inventoryCode: "C2.1-T",
      title: "Practice set: C2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001771",
        "00000007-0000-4000-8000-000000001772",
        "00000007-0000-4000-8000-000000001773",
        "00000007-0000-4000-8000-000000001774",
        "00000007-0000-4000-8000-000000001775"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000179",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      inventoryCode: "C2.1-H",
      title: "Practice set: C2.1-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001781",
        "00000007-0000-4000-8000-000000001782",
        "00000007-0000-4000-8000-000000001783",
        "00000007-0000-4000-8000-000000001784",
        "00000007-0000-4000-8000-000000001785"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000180",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      inventoryCode: "C2.1-C",
      title: "Practice set: C2.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001791",
        "00000007-0000-4000-8000-000000001792",
        "00000007-0000-4000-8000-000000001793",
        "00000007-0000-4000-8000-000000001794",
        "00000007-0000-4000-8000-000000001795"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      inventoryCode: "C2.2-D",
      title: "Practice set: C2.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001801",
        "00000007-0000-4000-8000-000000001802",
        "00000007-0000-4000-8000-000000001803",
        "00000007-0000-4000-8000-000000001804",
        "00000007-0000-4000-8000-000000001805"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      inventoryCode: "C2.2-C",
      title: "Practice set: C2.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001811",
        "00000007-0000-4000-8000-000000001812",
        "00000007-0000-4000-8000-000000001813",
        "00000007-0000-4000-8000-000000001814",
        "00000007-0000-4000-8000-000000001815"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      inventoryCode: "C2.3-P",
      title: "Practice set: C2.3-P",
      questionIds: [
        "00000007-0000-4000-8000-000000001821",
        "00000007-0000-4000-8000-000000001822",
        "00000007-0000-4000-8000-000000001823"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      inventoryCode: "C2.3-C",
      title: "Practice set: C2.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001831",
        "00000007-0000-4000-8000-000000001832",
        "00000007-0000-4000-8000-000000001833",
        "00000007-0000-4000-8000-000000001834",
        "00000007-0000-4000-8000-000000001835"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      inventoryCode: "C2.4-P",
      title: "Practice set: C2.4-P",
      questionIds: [
        "00000007-0000-4000-8000-000000001841",
        "00000007-0000-4000-8000-000000001842"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000186",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      inventoryCode: "C2.4-H",
      title: "Practice set: C2.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001851",
        "00000007-0000-4000-8000-000000001852",
        "00000007-0000-4000-8000-000000001853"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000187",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      inventoryCode: "C2.5-D",
      title: "Practice set: C2.5-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001861",
        "00000007-0000-4000-8000-000000001862",
        "00000007-0000-4000-8000-000000001863",
        "00000007-0000-4000-8000-000000001864",
        "00000007-0000-4000-8000-000000001865"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000188",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      inventoryCode: "C2.5-T",
      title: "Practice set: C2.5-T",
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
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000189",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      inventoryCode: "C2.5-T",
      title: "Practice set: C2.5-T",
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
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000190",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      inventoryCode: "C2.5-T",
      title: "Practice set: C2.5-T",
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
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      inventoryCode: "C2.5-H",
      title: "Practice set: C2.5-H",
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
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      inventoryCode: "C2.5-C",
      title: "Practice set: C2.5-C",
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
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000193",
      inventoryCode: "C2.6-A",
      title: "Practice set: C2.6-A",
      questionIds: [
        "00000007-0000-4000-8000-000000001921",
        "00000007-0000-4000-8000-000000001922",
        "00000007-0000-4000-8000-000000001923"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000194",
      inventoryCode: "C2.P-Q",
      title: "Practice set: C2.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000001931",
        "00000007-0000-4000-8000-000000001932",
        "00000007-0000-4000-8000-000000001933"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000001721",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.1-D: Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The numerator and denominator have the same degree, so the limit is the ratio of leading coefficients.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001722",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.1-D: Evaluate $\\lim_{x\\to\\infty}\\frac5x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{5}{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "A constant divided by $x$ tends to $0$ as $x$ grows.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001723",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.1-D: Choose the correct rational-limit rule at infinity.",
      promptLatex: "\\frac{a_nx^n+\\cdots}{b_nx^n+\\cdots}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001723-a",
          label: "A",
          bodyMarkdown:
            "For a rational function with equal top and bottom degree, the limit is the ratio of leading coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000001723-b",
          label: "B",
          bodyMarkdown: "For equal degrees, the limit is always $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001723-c",
          label: "C",
          bodyMarkdown: "For equal degrees, add the leading coefficients."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001723-a"]
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "Divide top and bottom by $x^n$; lower powers vanish.",
      solutionLatex: "\\frac{a_n}{b_n}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001724",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.1-D: Fill the rationalisation steps for $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
      promptLatex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017391",
            promptMarkdown: "Expression after rationalising.",
            acceptedLatex: ["\\frac{x}{\\sqrt{x^2+x}+x}", "x/(\\sqrt{x^2+x}+x)"],
            hintMarkdown: "Multiply by the conjugate and simplify the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000017392",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac{1}{2}", "1/2"],
            hintMarkdown: "Divide numerator and denominator by $x$."
          }
        ]
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Rationalising gives $\\frac{x}{\\sqrt{x^2+x}+x}=\\frac{1}{\\sqrt{1+1/x}+1}$, whose limit is $\\frac12$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001725",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.1-D: If $-\\frac1x\\le f(x)\\le\\frac1x$ for sufficiently large $x$, find $\\lim_{x\\to\\infty}f(x)$.",
      promptLatex: "-\\frac1x\\le f(x)\\le\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Both bounding functions tend to $0$, so the pinching theorem gives the limit.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001731",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The numerator and denominator have the same degree, so the limit is the ratio of leading coefficients.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001732",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac5x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{5}{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "A constant divided by $x$ tends to $0$ as $x$ grows.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001733",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Choose the correct rational-limit rule at infinity.",
      promptLatex: "\\frac{a_nx^n+\\cdots}{b_nx^n+\\cdots}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001733-a",
          label: "A",
          bodyMarkdown:
            "For a rational function with equal top and bottom degree, the limit is the ratio of leading coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000001733-b",
          label: "B",
          bodyMarkdown: "For equal degrees, the limit is always $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001733-c",
          label: "C",
          bodyMarkdown: "For equal degrees, add the leading coefficients."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001733-a"]
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "Divide top and bottom by $x^n$; lower powers vanish.",
      solutionLatex: "\\frac{a_n}{b_n}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001734",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: Fill the rationalisation steps for $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
      promptLatex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017491",
            promptMarkdown: "Expression after rationalising.",
            acceptedLatex: ["\\frac{x}{\\sqrt{x^2+x}+x}", "x/(\\sqrt{x^2+x}+x)"],
            hintMarkdown: "Multiply by the conjugate and simplify the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000017492",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac{1}{2}", "1/2"],
            hintMarkdown: "Divide numerator and denominator by $x$."
          }
        ]
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Rationalising gives $\\frac{x}{\\sqrt{x^2+x}+x}=\\frac{1}{\\sqrt{1+1/x}+1}$, whose limit is $\\frac12$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001735",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: If $-\\frac1x\\le f(x)\\le\\frac1x$ for sufficiently large $x$, find $\\lim_{x\\to\\infty}f(x)$.",
      promptLatex: "-\\frac1x\\le f(x)\\le\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Both bounding functions tend to $0$, so the pinching theorem gives the limit.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001741",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The numerator and denominator have the same degree, so the limit is the ratio of leading coefficients.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001742",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac5x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{5}{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "A constant divided by $x$ tends to $0$ as $x$ grows.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001743",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Choose the correct rational-limit rule at infinity.",
      promptLatex: "\\frac{a_nx^n+\\cdots}{b_nx^n+\\cdots}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001743-a",
          label: "A",
          bodyMarkdown:
            "For a rational function with equal top and bottom degree, the limit is the ratio of leading coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000001743-b",
          label: "B",
          bodyMarkdown: "For equal degrees, the limit is always $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001743-c",
          label: "C",
          bodyMarkdown: "For equal degrees, add the leading coefficients."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001743-a"]
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "Divide top and bottom by $x^n$; lower powers vanish.",
      solutionLatex: "\\frac{a_n}{b_n}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001744",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: Fill the rationalisation steps for $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
      promptLatex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017591",
            promptMarkdown: "Expression after rationalising.",
            acceptedLatex: ["\\frac{x}{\\sqrt{x^2+x}+x}", "x/(\\sqrt{x^2+x}+x)"],
            hintMarkdown: "Multiply by the conjugate and simplify the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000017592",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac{1}{2}", "1/2"],
            hintMarkdown: "Divide numerator and denominator by $x$."
          }
        ]
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Rationalising gives $\\frac{x}{\\sqrt{x^2+x}+x}=\\frac{1}{\\sqrt{1+1/x}+1}$, whose limit is $\\frac12$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001745",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: If $-\\frac1x\\le f(x)\\le\\frac1x$ for sufficiently large $x$, find $\\lim_{x\\to\\infty}f(x)$.",
      promptLatex: "-\\frac1x\\le f(x)\\le\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Both bounding functions tend to $0$, so the pinching theorem gives the limit.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001751",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The numerator and denominator have the same degree, so the limit is the ratio of leading coefficients.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001752",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac5x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{5}{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "A constant divided by $x$ tends to $0$ as $x$ grows.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001753",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Choose the correct rational-limit rule at infinity.",
      promptLatex: "\\frac{a_nx^n+\\cdots}{b_nx^n+\\cdots}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001753-a",
          label: "A",
          bodyMarkdown:
            "For a rational function with equal top and bottom degree, the limit is the ratio of leading coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000001753-b",
          label: "B",
          bodyMarkdown: "For equal degrees, the limit is always $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001753-c",
          label: "C",
          bodyMarkdown: "For equal degrees, add the leading coefficients."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001753-a"]
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "Divide top and bottom by $x^n$; lower powers vanish.",
      solutionLatex: "\\frac{a_n}{b_n}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001754",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: Fill the rationalisation steps for $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
      promptLatex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017691",
            promptMarkdown: "Expression after rationalising.",
            acceptedLatex: ["\\frac{x}{\\sqrt{x^2+x}+x}", "x/(\\sqrt{x^2+x}+x)"],
            hintMarkdown: "Multiply by the conjugate and simplify the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000017692",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac{1}{2}", "1/2"],
            hintMarkdown: "Divide numerator and denominator by $x$."
          }
        ]
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Rationalising gives $\\frac{x}{\\sqrt{x^2+x}+x}=\\frac{1}{\\sqrt{1+1/x}+1}$, whose limit is $\\frac12$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001755",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: If $-\\frac1x\\le f(x)\\le\\frac1x$ for sufficiently large $x$, find $\\lim_{x\\to\\infty}f(x)$.",
      promptLatex: "-\\frac1x\\le f(x)\\le\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Both bounding functions tend to $0$, so the pinching theorem gives the limit.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001761",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The numerator and denominator have the same degree, so the limit is the ratio of leading coefficients.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001762",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac5x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{5}{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "A constant divided by $x$ tends to $0$ as $x$ grows.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001763",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Choose the correct rational-limit rule at infinity.",
      promptLatex: "\\frac{a_nx^n+\\cdots}{b_nx^n+\\cdots}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001763-a",
          label: "A",
          bodyMarkdown:
            "For a rational function with equal top and bottom degree, the limit is the ratio of leading coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000001763-b",
          label: "B",
          bodyMarkdown: "For equal degrees, the limit is always $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001763-c",
          label: "C",
          bodyMarkdown: "For equal degrees, add the leading coefficients."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001763-a"]
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "Divide top and bottom by $x^n$; lower powers vanish.",
      solutionLatex: "\\frac{a_n}{b_n}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001764",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: Fill the rationalisation steps for $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
      promptLatex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017791",
            promptMarkdown: "Expression after rationalising.",
            acceptedLatex: ["\\frac{x}{\\sqrt{x^2+x}+x}", "x/(\\sqrt{x^2+x}+x)"],
            hintMarkdown: "Multiply by the conjugate and simplify the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000017792",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac{1}{2}", "1/2"],
            hintMarkdown: "Divide numerator and denominator by $x$."
          }
        ]
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Rationalising gives $\\frac{x}{\\sqrt{x^2+x}+x}=\\frac{1}{\\sqrt{1+1/x}+1}$, whose limit is $\\frac12$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001765",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: If $-\\frac1x\\le f(x)\\le\\frac1x$ for sufficiently large $x$, find $\\lim_{x\\to\\infty}f(x)$.",
      promptLatex: "-\\frac1x\\le f(x)\\le\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Both bounding functions tend to $0$, so the pinching theorem gives the limit.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001771",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The numerator and denominator have the same degree, so the limit is the ratio of leading coefficients.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001772",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Evaluate $\\lim_{x\\to\\infty}\\frac5x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{5}{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "A constant divided by $x$ tends to $0$ as $x$ grows.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001773",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.1-T: Choose the correct rational-limit rule at infinity.",
      promptLatex: "\\frac{a_nx^n+\\cdots}{b_nx^n+\\cdots}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001773-a",
          label: "A",
          bodyMarkdown:
            "For a rational function with equal top and bottom degree, the limit is the ratio of leading coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000001773-b",
          label: "B",
          bodyMarkdown: "For equal degrees, the limit is always $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001773-c",
          label: "C",
          bodyMarkdown: "For equal degrees, add the leading coefficients."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001773-a"]
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "Divide top and bottom by $x^n$; lower powers vanish.",
      solutionLatex: "\\frac{a_n}{b_n}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001774",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: Fill the rationalisation steps for $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
      promptLatex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017891",
            promptMarkdown: "Expression after rationalising.",
            acceptedLatex: ["\\frac{x}{\\sqrt{x^2+x}+x}", "x/(\\sqrt{x^2+x}+x)"],
            hintMarkdown: "Multiply by the conjugate and simplify the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000017892",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac{1}{2}", "1/2"],
            hintMarkdown: "Divide numerator and denominator by $x$."
          }
        ]
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Rationalising gives $\\frac{x}{\\sqrt{x^2+x}+x}=\\frac{1}{\\sqrt{1+1/x}+1}$, whose limit is $\\frac12$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001775",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.1-T: If $-\\frac1x\\le f(x)\\le\\frac1x$ for sufficiently large $x$, find $\\lim_{x\\to\\infty}f(x)$.",
      promptLatex: "-\\frac1x\\le f(x)\\le\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Both bounding functions tend to $0$, so the pinching theorem gives the limit.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "definition",
        "C2.1-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001781",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.1-H: Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The numerator and denominator have the same degree, so the limit is the ratio of leading coefficients.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-H", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001782",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.1-H: Evaluate $\\lim_{x\\to\\infty}\\frac5x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{5}{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "A constant divided by $x$ tends to $0$ as $x$ grows.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-H", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001783",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.1-H: Choose the correct rational-limit rule at infinity.",
      promptLatex: "\\frac{a_nx^n+\\cdots}{b_nx^n+\\cdots}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001783-a",
          label: "A",
          bodyMarkdown:
            "For a rational function with equal top and bottom degree, the limit is the ratio of leading coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000001783-b",
          label: "B",
          bodyMarkdown: "For equal degrees, the limit is always $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001783-c",
          label: "C",
          bodyMarkdown: "For equal degrees, add the leading coefficients."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001783-a"]
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "Divide top and bottom by $x^n$; lower powers vanish.",
      solutionLatex: "\\frac{a_n}{b_n}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-H", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001784",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.1-H: Fill the rationalisation steps for $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
      promptLatex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017991",
            promptMarkdown: "Expression after rationalising.",
            acceptedLatex: ["\\frac{x}{\\sqrt{x^2+x}+x}", "x/(\\sqrt{x^2+x}+x)"],
            hintMarkdown: "Multiply by the conjugate and simplify the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000017992",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac{1}{2}", "1/2"],
            hintMarkdown: "Divide numerator and denominator by $x$."
          }
        ]
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Rationalising gives $\\frac{x}{\\sqrt{x^2+x}+x}=\\frac{1}{\\sqrt{1+1/x}+1}$, whose limit is $\\frac12$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-H", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001785",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.1-H: If $-\\frac1x\\le f(x)\\le\\frac1x$ for sufficiently large $x$, find $\\lim_{x\\to\\infty}f(x)$.",
      promptLatex: "-\\frac1x\\le f(x)\\le\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Both bounding functions tend to $0$, so the pinching theorem gives the limit.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-H", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001791",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.1-C: Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}",
      validation: {
        kind: "latex",
        acceptedLatex: ["2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The numerator and denominator have the same degree, so the limit is the ratio of leading coefficients.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001792",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.1-C: Evaluate $\\lim_{x\\to\\infty}\\frac5x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{5}{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "A constant divided by $x$ tends to $0$ as $x$ grows.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001793",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.1-C: Choose the correct rational-limit rule at infinity.",
      promptLatex: "\\frac{a_nx^n+\\cdots}{b_nx^n+\\cdots}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001793-a",
          label: "A",
          bodyMarkdown:
            "For a rational function with equal top and bottom degree, the limit is the ratio of leading coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000001793-b",
          label: "B",
          bodyMarkdown: "For equal degrees, the limit is always $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000001793-c",
          label: "C",
          bodyMarkdown: "For equal degrees, add the leading coefficients."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001793-a"]
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "Divide top and bottom by $x^n$; lower powers vanish.",
      solutionLatex: "\\frac{a_n}{b_n}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001794",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.1-C: Fill the rationalisation steps for $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
      promptLatex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000018091",
            promptMarkdown: "Expression after rationalising.",
            acceptedLatex: ["\\frac{x}{\\sqrt{x^2+x}+x}", "x/(\\sqrt{x^2+x}+x)"],
            hintMarkdown: "Multiply by the conjugate and simplify the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000018092",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac{1}{2}", "1/2"],
            hintMarkdown: "Divide numerator and denominator by $x$."
          }
        ]
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Rationalising gives $\\frac{x}{\\sqrt{x^2+x}+x}=\\frac{1}{\\sqrt{1+1/x}+1}$, whose limit is $\\frac12$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001795",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.1-C: If $-\\frac1x\\le f(x)\\le\\frac1x$ for sufficiently large $x$, find $\\lim_{x\\to\\infty}f(x)$.",
      promptLatex: "-\\frac1x\\le f(x)\\le\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.1 Limits at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Both bounding functions tend to $0$, so the pinching theorem gives the limit.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      tags: [
        "C2",
        "C2.1",
        "computation",
        "C2.1-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001801",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.2-D: In the epsilon-M definition, type the output condition that must hold after $x>M$.",
      promptLatex: "\\lim_{x\\to\\infty}f(x)=L",
      validation: {
        kind: "latex",
        acceptedLatex: ["|f(x)-L|<\\epsilon"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.2 Definition of limit at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The graph must lie inside the vertical $\\epsilon$-band around $L$.",
      solutionLatex: "|f(x)-L|<\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "definition",
        "C2.2-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001802",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.2-D: Type the threshold condition on $x$ in the epsilon-M definition.",
      promptLatex: "\\forall\\epsilon>0\\ \\exists M",
      validation: {
        kind: "latex",
        acceptedLatex: ["x>M"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.2 Definition of limit at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The definition controls the tail of the graph to the right of $M$.",
      solutionLatex: "x>M",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "definition",
        "C2.2-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001803",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.2-D: Choose the correct meaning of the formal definition.",
      promptLatex: "\\epsilon\\text{-}M",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001803-a",
          label: "A",
          bodyMarkdown:
            "For every epsilon greater than zero, there is an M such that $x>M$ forces $f(x)$ inside the epsilon band."
        },
        {
          id: "00000007-0000-4000-8000-000000001803-b",
          label: "B",
          bodyMarkdown: "There is one fixed epsilon that works for every limit."
        },
        {
          id: "00000007-0000-4000-8000-000000001803-c",
          label: "C",
          bodyMarkdown: "The value $M$ must be the same for all choices of epsilon."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001803-a"]
      },
      hints: [
        "Use the C2 method from C2.2 Definition of limit at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The tolerance is chosen first; the threshold may depend on that tolerance.",
      solutionLatex:
        "\\forall\\epsilon>0\\ \\exists M\\ \\forall x>M:\\ |f(x)-L|<\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "definition",
        "C2.2-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001804",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.2-D: Fill the quantifier structure for the epsilon-M definition.",
      promptLatex: "\\lim_{x\\to\\infty}f(x)=L",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000018191",
            promptMarkdown: "First chosen quantity.",
            acceptedLatex: ["\\epsilon>0"],
            hintMarkdown: "The tolerance is chosen before the threshold."
          },
          {
            id: "00000012-0000-4000-8000-000000018192",
            promptMarkdown: "Threshold quantity.",
            acceptedLatex: ["M"],
            hintMarkdown: "The threshold may depend on $\\epsilon$."
          }
        ]
      },
      hints: [
        "Use the C2 method from C2.2 Definition of limit at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The order is tolerance first, threshold second, then every sufficiently large $x$.",
      solutionLatex:
        "\\forall\\epsilon>0\\ \\exists M\\ \\forall x>M:\\ |f(x)-L|<\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "definition",
        "C2.2-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001805",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C2.2-D: For $f(x)=1/x$ and $\\epsilon=0.1$, enter a suitable threshold $M$.",
      promptLatex: "\\frac1x<0.1",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.2 Definition of limit at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "The condition $1/x<0.1$ is guaranteed when $x>10$.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "definition",
        "C2.2-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001811",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.2-C: In the epsilon-M definition, type the output condition that must hold after $x>M$.",
      promptLatex: "\\lim_{x\\to\\infty}f(x)=L",
      validation: {
        kind: "latex",
        acceptedLatex: ["|f(x)-L|<\\epsilon"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.2 Definition of limit at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The graph must lie inside the vertical $\\epsilon$-band around $L$.",
      solutionLatex: "|f(x)-L|<\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "computation",
        "C2.2-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001812",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.2-C: Type the threshold condition on $x$ in the epsilon-M definition.",
      promptLatex: "\\forall\\epsilon>0\\ \\exists M",
      validation: {
        kind: "latex",
        acceptedLatex: ["x>M"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.2 Definition of limit at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The definition controls the tail of the graph to the right of $M$.",
      solutionLatex: "x>M",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "computation",
        "C2.2-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001813",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.2-C: Choose the correct meaning of the formal definition.",
      promptLatex: "\\epsilon\\text{-}M",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001813-a",
          label: "A",
          bodyMarkdown:
            "For every epsilon greater than zero, there is an M such that $x>M$ forces $f(x)$ inside the epsilon band."
        },
        {
          id: "00000007-0000-4000-8000-000000001813-b",
          label: "B",
          bodyMarkdown: "There is one fixed epsilon that works for every limit."
        },
        {
          id: "00000007-0000-4000-8000-000000001813-c",
          label: "C",
          bodyMarkdown: "The value $M$ must be the same for all choices of epsilon."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001813-a"]
      },
      hints: [
        "Use the C2 method from C2.2 Definition of limit at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The tolerance is chosen first; the threshold may depend on that tolerance.",
      solutionLatex:
        "\\forall\\epsilon>0\\ \\exists M\\ \\forall x>M:\\ |f(x)-L|<\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "computation",
        "C2.2-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001814",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.2-C: Fill the quantifier structure for the epsilon-M definition.",
      promptLatex: "\\lim_{x\\to\\infty}f(x)=L",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000018291",
            promptMarkdown: "First chosen quantity.",
            acceptedLatex: ["\\epsilon>0"],
            hintMarkdown: "The tolerance is chosen before the threshold."
          },
          {
            id: "00000012-0000-4000-8000-000000018292",
            promptMarkdown: "Threshold quantity.",
            acceptedLatex: ["M"],
            hintMarkdown: "The threshold may depend on $\\epsilon$."
          }
        ]
      },
      hints: [
        "Use the C2 method from C2.2 Definition of limit at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The order is tolerance first, threshold second, then every sufficiently large $x$.",
      solutionLatex:
        "\\forall\\epsilon>0\\ \\exists M\\ \\forall x>M:\\ |f(x)-L|<\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "computation",
        "C2.2-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001815",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C2.2-C: For $f(x)=1/x$ and $\\epsilon=0.1$, enter a suitable threshold $M$.",
      promptLatex: "\\frac1x<0.1",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.2 Definition of limit at infinity: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "The condition $1/x<0.1$ is guaranteed when $x>10$.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      tags: [
        "C2",
        "C2.2",
        "computation",
        "C2.2-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001821",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C2.3-P: For the proof of $\\lim_{x\\to\\infty}\\frac1x=0$, type a suitable condition on $M$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac1x=0",
      validation: {
        kind: "latex",
        acceptedLatex: ["M>\\frac{1}{\\epsilon}", "M=\\frac{1}{\\epsilon}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.3 Proving limits from the definition: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "If $x>M>1/\\epsilon$, then $1/x<\\epsilon$.",
      solutionLatex: "M>\\frac1\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ],
      tags: ["C2", "C2.3", "proof", "C2.3-P", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001822",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C2.3-P: For $f(x)=1/x$ and $\\epsilon=0.01$, enter the standard threshold $M$.",
      promptLatex: "\\epsilon=0.01,\\quad f(x)=\\frac1x",
      validation: {
        kind: "numeric",
        expected: 100,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.3 Proving limits from the definition: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "Choose $M=1/\\epsilon=100$.",
      solutionLatex: "100",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ],
      tags: ["C2", "C2.3", "proof", "C2.3-P", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001823",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C2.3-P: Choose the reliable epsilon-M proof habit.",
      promptLatex: "|f(x)-L|<\\epsilon",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001823-a",
          label: "A",
          bodyMarkdown:
            "Work backwards from $|f(x)-L|<\\epsilon$, then present the proof forwards from 'let $\\epsilon>0$'."
        },
        {
          id: "00000007-0000-4000-8000-000000001823-b",
          label: "B",
          bodyMarkdown: "Start by choosing a numerical value for epsilon."
        },
        {
          id: "00000007-0000-4000-8000-000000001823-c",
          label: "C",
          bodyMarkdown: "Assume the limit is true and quote a graph."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001823-a"]
      },
      hints: [
        "Use the C2 method from C2.3 Proving limits from the definition: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The scratch work finds a threshold; the final proof verifies it.",
      solutionLatex: "\\text{work backwards, write forwards}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ],
      tags: ["C2", "C2.3", "proof", "C2.3-P", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001831",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.3-C: For the proof of $\\lim_{x\\to\\infty}\\frac1x=0$, type a suitable condition on $M$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac1x=0",
      validation: {
        kind: "latex",
        acceptedLatex: ["M>\\frac{1}{\\epsilon}", "M=\\frac{1}{\\epsilon}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.3 Proving limits from the definition: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "If $x>M>1/\\epsilon$, then $1/x<\\epsilon$.",
      solutionLatex: "M>\\frac1\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      tags: [
        "C2",
        "C2.3",
        "computation",
        "C2.3-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001832",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C2.3-C: For $f(x)=1/x$ and $\\epsilon=0.01$, enter the standard threshold $M$.",
      promptLatex: "\\epsilon=0.01,\\quad f(x)=\\frac1x",
      validation: {
        kind: "numeric",
        expected: 100,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.3 Proving limits from the definition: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "Choose $M=1/\\epsilon=100$.",
      solutionLatex: "100",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      tags: [
        "C2",
        "C2.3",
        "computation",
        "C2.3-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001833",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.3-C: Choose the reliable epsilon-M proof habit.",
      promptLatex: "|f(x)-L|<\\epsilon",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001833-a",
          label: "A",
          bodyMarkdown:
            "Work backwards from $|f(x)-L|<\\epsilon$, then present the proof forwards from 'let $\\epsilon>0$'."
        },
        {
          id: "00000007-0000-4000-8000-000000001833-b",
          label: "B",
          bodyMarkdown: "Start by choosing a numerical value for epsilon."
        },
        {
          id: "00000007-0000-4000-8000-000000001833-c",
          label: "C",
          bodyMarkdown: "Assume the limit is true and quote a graph."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001833-a"]
      },
      hints: [
        "Use the C2 method from C2.3 Proving limits from the definition: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The scratch work finds a threshold; the final proof verifies it.",
      solutionLatex: "\\text{work backwards, write forwards}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      tags: [
        "C2",
        "C2.3",
        "computation",
        "C2.3-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001834",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C2.3-C: Fill the key inequalities in the proof that $1/x\\to0$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac1x=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000018491",
            promptMarkdown: "Target inequality.",
            acceptedLatex: ["\\frac{1}{x}<\\epsilon", "1/x<\\epsilon"],
            hintMarkdown: "For $x>0$, the absolute value is just $1/x$."
          },
          {
            id: "00000012-0000-4000-8000-000000018492",
            promptMarkdown: "Sufficient condition on $x$.",
            acceptedLatex: ["x>\\frac{1}{\\epsilon}", "x>1/\\epsilon"],
            hintMarkdown: "Solve the target inequality for $x$."
          }
        ]
      },
      hints: [
        "Use the C2 method from C2.3 Proving limits from the definition: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Let $\\epsilon>0$ and choose $M=1/\\epsilon$. Then $x>M$ implies $1/x<\\epsilon$.",
      solutionLatex: "M=\\frac1\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      tags: [
        "C2",
        "C2.3",
        "computation",
        "C2.3-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001835",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.3-C: Evaluate $\\lim_{x\\to\\infty}\\frac1{x^2}$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac1{x^2}",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.3 Proving limits from the definition: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The reciprocal square tends to zero; an epsilon-M proof can use $M>1/\\sqrt{\\epsilon}$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      tags: [
        "C2",
        "C2.3",
        "computation",
        "C2.3-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001841",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown:
        "C2.4-P: Type the sum law conclusion when $f(x)\\to L$ and $g(x)\\to M$ as $x\\to\\infty$.",
      promptLatex: "f(x)\\to L,\\quad g(x)\\to M",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim_{x\\to\\infty}(f(x)+g(x))=L+M"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.4 Proofs of basic limit results: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The sum law follows by splitting the error into two small pieces.",
      solutionLatex: "\\lim_{x\\to\\infty}(f(x)+g(x))=L+M",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ],
      tags: ["C2", "C2.4", "proof", "C2.4-P", "exam-style", "authored-c2-practice"],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000001842",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      kind: "numeric",
      difficulty: 3,
      promptMarkdown:
        "C2.4-P: If $\\lim f(x)=2$ and $\\lim g(x)=3$, enter $\\lim(f(x)+g(x))$.",
      promptLatex: "\\lim f(x)=2,\\quad \\lim g(x)=3",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.4 Proofs of basic limit results: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "The sum limit is $2+3=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ],
      tags: ["C2", "C2.4", "proof", "C2.4-P", "exam-style", "authored-c2-practice"],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000001851",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C2.4-H: Type the sum law conclusion when $f(x)\\to L$ and $g(x)\\to M$ as $x\\to\\infty$.",
      promptLatex: "f(x)\\to L,\\quad g(x)\\to M",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim_{x\\to\\infty}(f(x)+g(x))=L+M"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.4 Proofs of basic limit results: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The sum law follows by splitting the error into two small pieces.",
      solutionLatex: "\\lim_{x\\to\\infty}(f(x)+g(x))=L+M",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ],
      tags: ["C2", "C2.4", "theorem", "C2.4-H", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001852",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C2.4-H: If $\\lim f(x)=2$ and $\\lim g(x)=3$, enter $\\lim(f(x)+g(x))$.",
      promptLatex: "\\lim f(x)=2,\\quad \\lim g(x)=3",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.4 Proofs of basic limit results: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "The sum limit is $2+3=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ],
      tags: ["C2", "C2.4", "theorem", "C2.4-H", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001853",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C2.4-H: Choose the standard proof move for the sum law.",
      promptLatex: "|f+g-(L+M)|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001853-a",
          label: "A",
          bodyMarkdown:
            "Use $\\epsilon/2$ for each term, then take the larger threshold."
        },
        {
          id: "00000007-0000-4000-8000-000000001853-b",
          label: "B",
          bodyMarkdown: "Use the same $M$ without checking both functions."
        },
        {
          id: "00000007-0000-4000-8000-000000001853-c",
          label: "C",
          bodyMarkdown:
            "Use $2\\epsilon$ for each term and hope the total is smaller than $\\epsilon$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001853-a"]
      },
      hints: [
        "Use the C2 method from C2.4 Proofs of basic limit results: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The triangle inequality reduces the proof to two separate limit estimates.",
      solutionLatex: "\\frac\\epsilon2+\\frac\\epsilon2=\\epsilon",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ],
      tags: ["C2", "C2.4", "theorem", "C2.4-H", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001861",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.5-D: Type the one-sided equality condition required for a two-sided limit to exist.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
          "\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The two-sided limit exists only when left and right limiting values agree.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001862",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.5-D: Evaluate $\\lim_{x\\to1}(x^2+1)$.",
      promptLatex: "\\lim_{x\\to1}(x^2+1)",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "The polynomial is continuous, so substitute $x=1$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001863",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.5-D: Choose the correct two-sided limit condition.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001863-a",
          label: "A",
          bodyMarkdown:
            "A two-sided limit exists only when left and right limits exist and are equal."
        },
        {
          id: "00000007-0000-4000-8000-000000001863-b",
          label: "B",
          bodyMarkdown: "A two-sided limit exists whenever the function value exists."
        },
        {
          id: "00000007-0000-4000-8000-000000001863-c",
          label: "C",
          bodyMarkdown: "A two-sided limit only needs the right-hand limit."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001863-a"]
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The function value at $a$ is relevant to continuity, not to existence of the limit by itself.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001864",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.5-D: Fill the removable-discontinuity calculation for $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$.",
      promptLatex: "\\lim_{x\\to1}\\frac{x^2-1}{x-1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000018791",
            promptMarkdown: "Simplified nearby expression.",
            acceptedLatex: ["x+1"],
            hintMarkdown: "Factor $x^2-1$ and cancel for $x\\ne1$."
          },
          {
            id: "00000012-0000-4000-8000-000000018792",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Now take the limit of $x+1$ at $x=1$."
          }
        ]
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Although the original expression is undefined at $1$, the limit of the simplified nearby expression is $2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001865",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.5-D: Use pinching to evaluate $\\lim_{x\\to0}x\\sin(1/x)$.",
      promptLatex: "\\lim_{x\\to0}x\\sin\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Since $-|x|\\le x\\sin(1/x)\\le |x|$, both bounds tend to $0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-D",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001871",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.5-T: Type the one-sided equality condition required for a two-sided limit to exist.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
          "\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The two-sided limit exists only when left and right limiting values agree.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001872",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Evaluate $\\lim_{x\\to1}(x^2+1)$.",
      promptLatex: "\\lim_{x\\to1}(x^2+1)",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "The polynomial is continuous, so substitute $x=1$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001873",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Choose the correct two-sided limit condition.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001873-a",
          label: "A",
          bodyMarkdown:
            "A two-sided limit exists only when left and right limits exist and are equal."
        },
        {
          id: "00000007-0000-4000-8000-000000001873-b",
          label: "B",
          bodyMarkdown: "A two-sided limit exists whenever the function value exists."
        },
        {
          id: "00000007-0000-4000-8000-000000001873-c",
          label: "C",
          bodyMarkdown: "A two-sided limit only needs the right-hand limit."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001873-a"]
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The function value at $a$ is relevant to continuity, not to existence of the limit by itself.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001874",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.5-T: Fill the removable-discontinuity calculation for $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$.",
      promptLatex: "\\lim_{x\\to1}\\frac{x^2-1}{x-1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000018891",
            promptMarkdown: "Simplified nearby expression.",
            acceptedLatex: ["x+1"],
            hintMarkdown: "Factor $x^2-1$ and cancel for $x\\ne1$."
          },
          {
            id: "00000012-0000-4000-8000-000000018892",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Now take the limit of $x+1$ at $x=1$."
          }
        ]
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Although the original expression is undefined at $1$, the limit of the simplified nearby expression is $2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Use pinching to evaluate $\\lim_{x\\to0}x\\sin(1/x)$.",
      promptLatex: "\\lim_{x\\to0}x\\sin\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Since $-|x|\\le x\\sin(1/x)\\le |x|$, both bounds tend to $0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "definition",
        "C2.5-T",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001881",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.5-T: Type the one-sided equality condition required for a two-sided limit to exist.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
          "\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The two-sided limit exists only when left and right limiting values agree.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001882",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Evaluate $\\lim_{x\\to1}(x^2+1)$.",
      promptLatex: "\\lim_{x\\to1}(x^2+1)",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "The polynomial is continuous, so substitute $x=1$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001883",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Choose the correct two-sided limit condition.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001883-a",
          label: "A",
          bodyMarkdown:
            "A two-sided limit exists only when left and right limits exist and are equal."
        },
        {
          id: "00000007-0000-4000-8000-000000001883-b",
          label: "B",
          bodyMarkdown: "A two-sided limit exists whenever the function value exists."
        },
        {
          id: "00000007-0000-4000-8000-000000001883-c",
          label: "C",
          bodyMarkdown: "A two-sided limit only needs the right-hand limit."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001883-a"]
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The function value at $a$ is relevant to continuity, not to existence of the limit by itself.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001884",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.5-T: Fill the removable-discontinuity calculation for $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$.",
      promptLatex: "\\lim_{x\\to1}\\frac{x^2-1}{x-1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000018991",
            promptMarkdown: "Simplified nearby expression.",
            acceptedLatex: ["x+1"],
            hintMarkdown: "Factor $x^2-1$ and cancel for $x\\ne1$."
          },
          {
            id: "00000012-0000-4000-8000-000000018992",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Now take the limit of $x+1$ at $x=1$."
          }
        ]
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Although the original expression is undefined at $1$, the limit of the simplified nearby expression is $2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001885",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Use pinching to evaluate $\\lim_{x\\to0}x\\sin(1/x)$.",
      promptLatex: "\\lim_{x\\to0}x\\sin\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Since $-|x|\\le x\\sin(1/x)\\le |x|$, both bounds tend to $0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001891",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.5-T: Type the one-sided equality condition required for a two-sided limit to exist.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
          "\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The two-sided limit exists only when left and right limiting values agree.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001892",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Evaluate $\\lim_{x\\to1}(x^2+1)$.",
      promptLatex: "\\lim_{x\\to1}(x^2+1)",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "The polynomial is continuous, so substitute $x=1$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001893",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Choose the correct two-sided limit condition.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001893-a",
          label: "A",
          bodyMarkdown:
            "A two-sided limit exists only when left and right limits exist and are equal."
        },
        {
          id: "00000007-0000-4000-8000-000000001893-b",
          label: "B",
          bodyMarkdown: "A two-sided limit exists whenever the function value exists."
        },
        {
          id: "00000007-0000-4000-8000-000000001893-c",
          label: "C",
          bodyMarkdown: "A two-sided limit only needs the right-hand limit."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001893-a"]
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The function value at $a$ is relevant to continuity, not to existence of the limit by itself.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001894",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.5-T: Fill the removable-discontinuity calculation for $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$.",
      promptLatex: "\\lim_{x\\to1}\\frac{x^2-1}{x-1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019091",
            promptMarkdown: "Simplified nearby expression.",
            acceptedLatex: ["x+1"],
            hintMarkdown: "Factor $x^2-1$ and cancel for $x\\ne1$."
          },
          {
            id: "00000012-0000-4000-8000-000000019092",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Now take the limit of $x+1$ at $x=1$."
          }
        ]
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Although the original expression is undefined at $1$, the limit of the simplified nearby expression is $2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001895",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.5-T: Use pinching to evaluate $\\lim_{x\\to0}x\\sin(1/x)$.",
      promptLatex: "\\lim_{x\\to0}x\\sin\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Since $-|x|\\le x\\sin(1/x)\\le |x|$, both bounds tend to $0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001901",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.5-H: Type the one-sided equality condition required for a two-sided limit to exist.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
          "\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The two-sided limit exists only when left and right limiting values agree.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-H", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001902",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.5-H: Evaluate $\\lim_{x\\to1}(x^2+1)$.",
      promptLatex: "\\lim_{x\\to1}(x^2+1)",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "The polynomial is continuous, so substitute $x=1$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-H", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001903",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.5-H: Choose the correct two-sided limit condition.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001903-a",
          label: "A",
          bodyMarkdown:
            "A two-sided limit exists only when left and right limits exist and are equal."
        },
        {
          id: "00000007-0000-4000-8000-000000001903-b",
          label: "B",
          bodyMarkdown: "A two-sided limit exists whenever the function value exists."
        },
        {
          id: "00000007-0000-4000-8000-000000001903-c",
          label: "C",
          bodyMarkdown: "A two-sided limit only needs the right-hand limit."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001903-a"]
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The function value at $a$ is relevant to continuity, not to existence of the limit by itself.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-H", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001904",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.5-H: Fill the removable-discontinuity calculation for $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$.",
      promptLatex: "\\lim_{x\\to1}\\frac{x^2-1}{x-1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019191",
            promptMarkdown: "Simplified nearby expression.",
            acceptedLatex: ["x+1"],
            hintMarkdown: "Factor $x^2-1$ and cancel for $x\\ne1$."
          },
          {
            id: "00000012-0000-4000-8000-000000019192",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Now take the limit of $x+1$ at $x=1$."
          }
        ]
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Although the original expression is undefined at $1$, the limit of the simplified nearby expression is $2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-H", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001905",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.5-H: Use pinching to evaluate $\\lim_{x\\to0}x\\sin(1/x)$.",
      promptLatex: "\\lim_{x\\to0}x\\sin\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Since $-|x|\\le x\\sin(1/x)\\le |x|$, both bounds tend to $0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-H", "exam-style", "authored-c2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001911",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C2.5-C: Type the one-sided equality condition required for a two-sided limit to exist.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
          "\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The two-sided limit exists only when left and right limiting values agree.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "computation",
        "C2.5-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001912",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C2.5-C: Evaluate $\\lim_{x\\to1}(x^2+1)$.",
      promptLatex: "\\lim_{x\\to1}(x^2+1)",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "The polynomial is continuous, so substitute $x=1$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "computation",
        "C2.5-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001913",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C2.5-C: Choose the correct two-sided limit condition.",
      promptLatex: "\\lim_{x\\to a}f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001913-a",
          label: "A",
          bodyMarkdown:
            "A two-sided limit exists only when left and right limits exist and are equal."
        },
        {
          id: "00000007-0000-4000-8000-000000001913-b",
          label: "B",
          bodyMarkdown: "A two-sided limit exists whenever the function value exists."
        },
        {
          id: "00000007-0000-4000-8000-000000001913-c",
          label: "C",
          bodyMarkdown: "A two-sided limit only needs the right-hand limit."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001913-a"]
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "The function value at $a$ is relevant to continuity, not to existence of the limit by itself.",
      solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "computation",
        "C2.5-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001914",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C2.5-C: Fill the removable-discontinuity calculation for $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$.",
      promptLatex: "\\lim_{x\\to1}\\frac{x^2-1}{x-1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019291",
            promptMarkdown: "Simplified nearby expression.",
            acceptedLatex: ["x+1"],
            hintMarkdown: "Factor $x^2-1$ and cancel for $x\\ne1$."
          },
          {
            id: "00000012-0000-4000-8000-000000019292",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Now take the limit of $x+1$ at $x=1$."
          }
        ]
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Although the original expression is undefined at $1$, the limit of the simplified nearby expression is $2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "computation",
        "C2.5-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001915",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C2.5-C: Use pinching to evaluate $\\lim_{x\\to0}x\\sin(1/x)$.",
      promptLatex: "\\lim_{x\\to0}x\\sin\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.5 Limits at a point: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Since $-|x|\\le x\\sin(1/x)\\le |x|$, both bounds tend to $0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      tags: [
        "C2",
        "C2.5",
        "computation",
        "C2.5-C",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001921",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000193",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C2.6-A: Type a Maple-style command for $\\lim_{x\\to\\infty}\\frac1x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac1x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\texttt{limit}(1/x,x=\\texttt{infinity})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.6 Maple notes: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Use `infinity` for the direction $x\\to\\infty$ in this local Maple-style syntax.",
      solutionLatex: "\\texttt{limit}(1/x,x=\\texttt{infinity})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ],
      tags: [
        "C2",
        "C2.6",
        "application",
        "C2.6-A",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001922",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000193",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C2.6-A: Type a Maple-style command for a left-hand limit at $a$.",
      promptLatex: "\\lim_{x\\to a^-}f(x)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\texttt{limit}(f(x),x=a,\\texttt{left})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.6 Maple notes: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "One-sided commands must state the side of approach explicitly.",
      solutionLatex: "\\texttt{limit}(f(x),x=a,\\texttt{left})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ],
      tags: [
        "C2",
        "C2.6",
        "application",
        "C2.6-A",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001923",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000193",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C2.6-A: Choose the correct software-checking habit for C2.",
      promptLatex: "\\texttt{limit}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001923-a",
          label: "A",
          bodyMarkdown:
            "Maple output must still be interpreted with one-sided, domain, and graph checks."
        },
        {
          id: "00000007-0000-4000-8000-000000001923-b",
          label: "B",
          bodyMarkdown: "A Maple limit output automatically proves continuity."
        },
        {
          id: "00000007-0000-4000-8000-000000001923-c",
          label: "C",
          bodyMarkdown: "Graphing replaces the need to simplify an indeterminate form."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001923-a"]
      },
      hints: [
        "Use the C2 method from C2.6 Maple notes: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Software is a check; the exam answer needs the mathematical reason.",
      solutionLatex: "\\text{check one-sided behaviour and domains}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ],
      tags: [
        "C2",
        "C2.6",
        "application",
        "C2.6-A",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001931",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000194",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C2.P-Q: Type the C2 practice checklist.",
      promptLatex: "C2\\text{ checklist}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\text{form}\\to\\text{method}\\to\\text{hypotheses}\\to\\text{answer}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C2 method from C2.P Problems for Chapter 2: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Classifying the limit form first prevents invalid theorem use.",
      solutionLatex:
        "\\text{form}\\to\\text{method}\\to\\text{hypotheses}\\to\\text{answer}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ],
      tags: [
        "C2",
        "C2.P",
        "computation",
        "C2.P-Q",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001932",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000194",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown: "C2.P-Q: Evaluate $\\lim_{x\\to\\infty}\\frac1x$.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac1x",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the C2 method from C2.P Problems for Chapter 2: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown: "The reciprocal tends to $0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ],
      tags: [
        "C2",
        "C2.P",
        "computation",
        "C2.P-Q",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001933",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000194",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C2.P-Q: Choose the safest C2 exam habit.",
      promptLatex: "\\infty-\\infty",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001933-a",
          label: "A",
          bodyMarkdown: "Identify the indeterminate form before applying limit laws."
        },
        {
          id: "00000007-0000-4000-8000-000000001933-b",
          label: "B",
          bodyMarkdown: "Apply quotient laws even when the denominator limit is zero."
        },
        {
          id: "00000007-0000-4000-8000-000000001933-c",
          label: "C",
          bodyMarkdown: "Treat $\\infty-\\infty$ as exactly $0$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001933-a"]
      },
      hints: [
        "Use the C2 method from C2.P Problems for Chapter 2: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.",
        "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
      ],
      solutionMarkdown:
        "Indeterminate forms are prompts to simplify, rationalise, factor, or pinch.",
      solutionLatex: "\\text{transform before evaluating}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ],
      tags: [
        "C2",
        "C2.P",
        "computation",
        "C2.P-Q",
        "exam-style",
        "authored-c2-practice"
      ],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000007",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C2",
      topicId: "00000002-0000-4000-8000-000000000009",
      title: "C2 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000001721",
        "00000007-0000-4000-8000-000000001722",
        "00000007-0000-4000-8000-000000001723",
        "00000007-0000-4000-8000-000000001724",
        "00000007-0000-4000-8000-000000001725",
        "00000007-0000-4000-8000-000000001731"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2",
          note: "C2"
        }
      ],
      tags: ["C2", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000030",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C2",
      topicId: "00000002-0000-4000-8000-000000000009",
      widgetKey: "limit-explorer",
      title: "C2: Limit Explorer",
      promptMarkdown:
        "Use the limit explorer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2",
          note: "C2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C2",
      topicId: "00000002-0000-4000-8000-000000000009",
      widgetKey: "function-inequality-refresher",
      title: "C2: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2",
          note: "C2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C2",
      topicId: "00000002-0000-4000-8000-000000000009",
      widgetKey: "maple-sandbox",
      title: "C2: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2",
          note: "C2"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000001721",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001721",
      title: "C2.1-D C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001722",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001722",
      title: "C2.1-D C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001723",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001723",
      title: "C2.1-D C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001724",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001724",
      title: "C2.1-D C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001725",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001725",
      title: "C2.1-D C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001731",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001731",
      title: "C2.1-T C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001732",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001732",
      title: "C2.1-T C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001733",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001733",
      title: "C2.1-T C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001734",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001734",
      title: "C2.1-T C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001735",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001735",
      title: "C2.1-T C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001741",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001741",
      title: "C2.1-T C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001742",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001742",
      title: "C2.1-T C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001743",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001743",
      title: "C2.1-T C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001744",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001744",
      title: "C2.1-T C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001745",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001745",
      title: "C2.1-T C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001751",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001751",
      title: "C2.1-T C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001752",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001752",
      title: "C2.1-T C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001753",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001753",
      title: "C2.1-T C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001754",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001754",
      title: "C2.1-T C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001755",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001755",
      title: "C2.1-T C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001761",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001761",
      title: "C2.1-T C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001762",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001762",
      title: "C2.1-T C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001763",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001763",
      title: "C2.1-T C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001764",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001764",
      title: "C2.1-T C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001765",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001765",
      title: "C2.1-T C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001771",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001771",
      title: "C2.1-T C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001772",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001772",
      title: "C2.1-T C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001773",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001773",
      title: "C2.1-T C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001774",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001774",
      title: "C2.1-T C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001775",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001775",
      title: "C2.1-T C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001781",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001781",
      title: "C2.1-H C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001782",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001782",
      title: "C2.1-H C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001783",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001783",
      title: "C2.1-H C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001784",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001784",
      title: "C2.1-H C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001785",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001785",
      title: "C2.1-H C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001791",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001791",
      title: "C2.1-C C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001792",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001792",
      title: "C2.1-C C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001793",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001793",
      title: "C2.1-C C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001794",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001794",
      title: "C2.1-C C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001795",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001795",
      title: "C2.1-C C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001801",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001801",
      title: "C2.2-D C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001802",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001802",
      title: "C2.2-D C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001803",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001803",
      title: "C2.2-D C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001804",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001804",
      title: "C2.2-D C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001805",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001805",
      title: "C2.2-D C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001811",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001811",
      title: "C2.2-C C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001812",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001812",
      title: "C2.2-C C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001813",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001813",
      title: "C2.2-C C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001814",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001814",
      title: "C2.2-C C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001815",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001815",
      title: "C2.2-C C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001821",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001821",
      title: "C2.3-P C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001822",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001822",
      title: "C2.3-P C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001823",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001823",
      title: "C2.3-P C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001831",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001831",
      title: "C2.3-C C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001832",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001832",
      title: "C2.3-C C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001833",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001833",
      title: "C2.3-C C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001834",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001834",
      title: "C2.3-C C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001835",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001835",
      title: "C2.3-C C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001841",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001841",
      title: "C2.4-P C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001842",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001842",
      title: "C2.4-P C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001851",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001851",
      title: "C2.4-H C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001852",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001852",
      title: "C2.4-H C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001853",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001853",
      title: "C2.4-H C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001861",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001861",
      title: "C2.5-D C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001862",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001862",
      title: "C2.5-D C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001863",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001863",
      title: "C2.5-D C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001864",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001864",
      title: "C2.5-D C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001865",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001865",
      title: "C2.5-D C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001871",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001871",
      title: "C2.5-T C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001872",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001872",
      title: "C2.5-T C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001873",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001873",
      title: "C2.5-T C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001874",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001874",
      title: "C2.5-T C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001875",
      title: "C2.5-T C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001881",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001881",
      title: "C2.5-T C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001882",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001882",
      title: "C2.5-T C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001883",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001883",
      title: "C2.5-T C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001884",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001884",
      title: "C2.5-T C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001885",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001885",
      title: "C2.5-T C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001891",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001891",
      title: "C2.5-T C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001892",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001892",
      title: "C2.5-T C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001893",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001893",
      title: "C2.5-T C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001894",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001894",
      title: "C2.5-T C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001895",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001895",
      title: "C2.5-T C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001901",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001901",
      title: "C2.5-H C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001902",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001902",
      title: "C2.5-H C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001903",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001903",
      title: "C2.5-H C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001904",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001904",
      title: "C2.5-H C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001905",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001905",
      title: "C2.5-H C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001911",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001911",
      title: "C2.5-C C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001912",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001912",
      title: "C2.5-C C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001913",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001913",
      title: "C2.5-C C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001914",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001914",
      title: "C2.5-C C2 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001915",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001915",
      title: "C2.5-C C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001921",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001921",
      title: "C2.6-A C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001922",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001922",
      title: "C2.6-A C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001923",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001923",
      title: "C2.6-A C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001931",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001931",
      title: "C2.P-Q C2 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001932",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001932",
      title: "C2.P-Q C2 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001933",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001933",
      title: "C2.P-Q C2 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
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
    id: "00000008-0000-4000-8000-000000000009",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c2-boss",
    title: "C2 Boss Fight: Limits",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000009",
    questionIds: [
      "00000007-0000-4000-8000-000000001721",
      "00000007-0000-4000-8000-000000001722",
      "00000007-0000-4000-8000-000000001723",
      "00000007-0000-4000-8000-000000001725",
      "00000007-0000-4000-8000-000000001731",
      "00000007-0000-4000-8000-000000001732",
      "00000007-0000-4000-8000-000000001733",
      "00000007-0000-4000-8000-000000001735",
      "00000007-0000-4000-8000-000000001741",
      "00000007-0000-4000-8000-000000001742"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000010"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C2",
        note: "C2"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C2.1-D#173",
      code: "C2.1-D",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001721",
        "00000007-0000-4000-8000-000000001722",
        "00000007-0000-4000-8000-000000001723",
        "00000007-0000-4000-8000-000000001724",
        "00000007-0000-4000-8000-000000001725"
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
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001721",
        "00000007-0000-4000-8000-000000001722",
        "00000007-0000-4000-8000-000000001723",
        "00000007-0000-4000-8000-000000001725"
      ]
    },
    {
      leafKey: "C2.1-T#174",
      code: "C2.1-T",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001731",
        "00000007-0000-4000-8000-000000001732",
        "00000007-0000-4000-8000-000000001733",
        "00000007-0000-4000-8000-000000001734",
        "00000007-0000-4000-8000-000000001735"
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
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001731",
        "00000007-0000-4000-8000-000000001732",
        "00000007-0000-4000-8000-000000001733",
        "00000007-0000-4000-8000-000000001735"
      ]
    },
    {
      leafKey: "C2.1-T#175",
      code: "C2.1-T",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001741",
        "00000007-0000-4000-8000-000000001742",
        "00000007-0000-4000-8000-000000001743",
        "00000007-0000-4000-8000-000000001744",
        "00000007-0000-4000-8000-000000001745"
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
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001741",
        "00000007-0000-4000-8000-000000001742",
        "00000007-0000-4000-8000-000000001743",
        "00000007-0000-4000-8000-000000001745"
      ]
    },
    {
      leafKey: "C2.1-T#176",
      code: "C2.1-T",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001751",
        "00000007-0000-4000-8000-000000001752",
        "00000007-0000-4000-8000-000000001753",
        "00000007-0000-4000-8000-000000001754",
        "00000007-0000-4000-8000-000000001755"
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
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001751",
        "00000007-0000-4000-8000-000000001752",
        "00000007-0000-4000-8000-000000001753",
        "00000007-0000-4000-8000-000000001755"
      ]
    },
    {
      leafKey: "C2.1-T#177",
      code: "C2.1-T",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001761",
        "00000007-0000-4000-8000-000000001762",
        "00000007-0000-4000-8000-000000001763",
        "00000007-0000-4000-8000-000000001764",
        "00000007-0000-4000-8000-000000001765"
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
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001761",
        "00000007-0000-4000-8000-000000001762",
        "00000007-0000-4000-8000-000000001763",
        "00000007-0000-4000-8000-000000001765"
      ]
    },
    {
      leafKey: "C2.1-T#178",
      code: "C2.1-T",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001771",
        "00000007-0000-4000-8000-000000001772",
        "00000007-0000-4000-8000-000000001773",
        "00000007-0000-4000-8000-000000001774",
        "00000007-0000-4000-8000-000000001775"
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
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001771",
        "00000007-0000-4000-8000-000000001772",
        "00000007-0000-4000-8000-000000001773",
        "00000007-0000-4000-8000-000000001775"
      ]
    },
    {
      leafKey: "C2.1-H#179",
      code: "C2.1-H",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001781",
        "00000007-0000-4000-8000-000000001782",
        "00000007-0000-4000-8000-000000001783",
        "00000007-0000-4000-8000-000000001784",
        "00000007-0000-4000-8000-000000001785"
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
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001781",
        "00000007-0000-4000-8000-000000001782",
        "00000007-0000-4000-8000-000000001783",
        "00000007-0000-4000-8000-000000001785"
      ]
    },
    {
      leafKey: "C2.1-C#180",
      code: "C2.1-C",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001791",
        "00000007-0000-4000-8000-000000001792",
        "00000007-0000-4000-8000-000000001793",
        "00000007-0000-4000-8000-000000001794",
        "00000007-0000-4000-8000-000000001795"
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
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001791",
        "00000007-0000-4000-8000-000000001792",
        "00000007-0000-4000-8000-000000001793",
        "00000007-0000-4000-8000-000000001795"
      ]
    },
    {
      leafKey: "C2.2-D#181",
      code: "C2.2-D",
      chapterCode: "C2",
      sectionCode: "C2.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001801",
        "00000007-0000-4000-8000-000000001802",
        "00000007-0000-4000-8000-000000001803",
        "00000007-0000-4000-8000-000000001804",
        "00000007-0000-4000-8000-000000001805"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "limit-explorer",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001801",
        "00000007-0000-4000-8000-000000001802",
        "00000007-0000-4000-8000-000000001803",
        "00000007-0000-4000-8000-000000001805"
      ]
    },
    {
      leafKey: "C2.2-C#182",
      code: "C2.2-C",
      chapterCode: "C2",
      sectionCode: "C2.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001811",
        "00000007-0000-4000-8000-000000001812",
        "00000007-0000-4000-8000-000000001813",
        "00000007-0000-4000-8000-000000001814",
        "00000007-0000-4000-8000-000000001815"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "limit-explorer",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001811",
        "00000007-0000-4000-8000-000000001812",
        "00000007-0000-4000-8000-000000001813",
        "00000007-0000-4000-8000-000000001815"
      ]
    },
    {
      leafKey: "C2.3-P#183",
      code: "C2.3-P",
      chapterCode: "C2",
      sectionCode: "C2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001821",
        "00000007-0000-4000-8000-000000001822",
        "00000007-0000-4000-8000-000000001823"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "limit-explorer",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001821",
        "00000007-0000-4000-8000-000000001822",
        "00000007-0000-4000-8000-000000001823"
      ]
    },
    {
      leafKey: "C2.3-C#184",
      code: "C2.3-C",
      chapterCode: "C2",
      sectionCode: "C2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001831",
        "00000007-0000-4000-8000-000000001832",
        "00000007-0000-4000-8000-000000001833",
        "00000007-0000-4000-8000-000000001834",
        "00000007-0000-4000-8000-000000001835"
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
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001831",
        "00000007-0000-4000-8000-000000001832",
        "00000007-0000-4000-8000-000000001833",
        "00000007-0000-4000-8000-000000001835"
      ]
    },
    {
      leafKey: "C2.4-P#185",
      code: "C2.4-P",
      chapterCode: "C2",
      sectionCode: "C2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001841",
        "00000007-0000-4000-8000-000000001842"
      ],
      questionKinds: ["free-form-latex", "numeric"],
      questionCount: 2,
      widgetKey: "limit-explorer",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 2,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001841",
        "00000007-0000-4000-8000-000000001842"
      ]
    },
    {
      leafKey: "C2.4-H#186",
      code: "C2.4-H",
      chapterCode: "C2",
      sectionCode: "C2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001851",
        "00000007-0000-4000-8000-000000001852",
        "00000007-0000-4000-8000-000000001853"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "limit-explorer",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001851",
        "00000007-0000-4000-8000-000000001852",
        "00000007-0000-4000-8000-000000001853"
      ]
    },
    {
      leafKey: "C2.5-D#187",
      code: "C2.5-D",
      chapterCode: "C2",
      sectionCode: "C2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001861",
        "00000007-0000-4000-8000-000000001862",
        "00000007-0000-4000-8000-000000001863",
        "00000007-0000-4000-8000-000000001864",
        "00000007-0000-4000-8000-000000001865"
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
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001861",
        "00000007-0000-4000-8000-000000001862",
        "00000007-0000-4000-8000-000000001863",
        "00000007-0000-4000-8000-000000001865"
      ]
    },
    {
      leafKey: "C2.5-T#188",
      code: "C2.5-T",
      chapterCode: "C2",
      sectionCode: "C2.5",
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
      widgetKey: "limit-explorer",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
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
      leafKey: "C2.5-T#189",
      code: "C2.5-T",
      chapterCode: "C2",
      sectionCode: "C2.5",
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
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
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
      leafKey: "C2.5-T#190",
      code: "C2.5-T",
      chapterCode: "C2",
      sectionCode: "C2.5",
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
      widgetKey: "limit-explorer",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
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
      leafKey: "C2.5-H#191",
      code: "C2.5-H",
      chapterCode: "C2",
      sectionCode: "C2.5",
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
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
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
      leafKey: "C2.5-C#192",
      code: "C2.5-C",
      chapterCode: "C2",
      sectionCode: "C2.5",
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
      widgetKey: "limit-explorer",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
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
      leafKey: "C2.6-A#193",
      code: "C2.6-A",
      chapterCode: "C2",
      sectionCode: "C2.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001921",
        "00000007-0000-4000-8000-000000001922",
        "00000007-0000-4000-8000-000000001923"
      ],
      questionKinds: ["free-form-latex", "free-form-latex", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001921",
        "00000007-0000-4000-8000-000000001922",
        "00000007-0000-4000-8000-000000001923"
      ]
    },
    {
      leafKey: "C2.P-Q#194",
      code: "C2.P-Q",
      chapterCode: "C2",
      sectionCode: "C2.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001931",
        "00000007-0000-4000-8000-000000001932",
        "00000007-0000-4000-8000-000000001933"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001931",
        "00000007-0000-4000-8000-000000001932",
        "00000007-0000-4000-8000-000000001933"
      ]
    }
  ]
};
