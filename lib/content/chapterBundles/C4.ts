import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000011",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C4",
    strand: "calculus",
    title: "Differentiable Functions",
    order: 11,
    topicIds: ["00000002-0000-4000-8000-000000000011"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C4",
        note: "C4"
      }
    ],
    summary: "Full-course study track for Differentiable Functions."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000011",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C4",
    strand: "calculus",
    course: "shared",
    title: "Differentiable Functions",
    summary:
      "gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. compute derivatives from first principles; interpret tangent slopes. constant, power, sum, product, quotient, and cha...",
    order: 11,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000010"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000204",
      "00000003-0000-4000-8000-000000000205",
      "00000003-0000-4000-8000-000000000206",
      "00000003-0000-4000-8000-000000000207",
      "00000003-0000-4000-8000-000000000208",
      "00000003-0000-4000-8000-000000000209",
      "00000003-0000-4000-8000-000000000210",
      "00000003-0000-4000-8000-000000000211",
      "00000003-0000-4000-8000-000000000212",
      "00000003-0000-4000-8000-000000000213",
      "00000003-0000-4000-8000-000000000214",
      "00000003-0000-4000-8000-000000000215",
      "00000003-0000-4000-8000-000000000216",
      "00000003-0000-4000-8000-000000000217",
      "00000003-0000-4000-8000-000000000218",
      "00000003-0000-4000-8000-000000000219",
      "00000003-0000-4000-8000-000000000220",
      "00000003-0000-4000-8000-000000000221",
      "00000003-0000-4000-8000-000000000222"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C4",
        note: "C4"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.1-D",
      title: "Definitions: gradients of tangents and derivatives",
      order: 204,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002031",
        "00000007-0000-4000-8000-000000002032",
        "00000007-0000-4000-8000-000000002033",
        "00000007-0000-4000-8000-000000002034",
        "00000007-0000-4000-8000-000000002035"
      ],
      lessonMarkdown:
        "What this means:\nThe derivative is the limiting gradient of secants through a point. If $f$ is defined on an open interval containing $x$, then $f$ is differentiable at $x$ when\n\n$$f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$$\n\nexists. The fraction is the difference quotient. Geometrically, $f'(x)$ is the gradient of the tangent line at $x$.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.1-C",
      title: "Worked examples: compute derivatives from first principles",
      order: 205,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002041",
        "00000007-0000-4000-8000-000000002042",
        "00000007-0000-4000-8000-000000002043",
        "00000007-0000-4000-8000-000000002044",
        "00000007-0000-4000-8000-000000002045"
      ],
      lessonMarkdown:
        "What this means:\nA first-principles tangent problem has two targets: the derivative value and the tangent equation. Once the derivative at $a$ is known, use\n\n$$y-f(a)=f'(a)(x-a).$$\n\nRoot expressions often need rationalisation before the limit can be evaluated.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000206",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.2-H",
      title:
        "Theorems/formula family: constant, power, sum, product, quotient, and chain rules",
      order: 206,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002051",
        "00000007-0000-4000-8000-000000002052",
        "00000007-0000-4000-8000-000000002053",
        "00000007-0000-4000-8000-000000002054",
        "00000007-0000-4000-8000-000000002055"
      ],
      lessonMarkdown:
        "What this means:\nC4.2 replaces repeated first-principles work with rules. The core table includes constants, powers, $\\sin x$, and $e^x$. The main rules are\n\n$$(f+g)'=f'+g',\\qquad (Cf)'=Cf',$$\n\n$$(fg)'=f'g+fg',\\qquad \\left(\\frac fg\\right)'=\\frac{f'g-fg'}{g^2},$$\n\nand the chain rule\n\n$$(f\\circ g)'(x)=f'(g(x))g'(x).$$\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000207",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.2-C",
      title:
        "Worked examples: differentiate algebraic, trig, composite, product, and quotient expressions",
      order: 207,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002061",
        "00000007-0000-4000-8000-000000002062",
        "00000007-0000-4000-8000-000000002063",
        "00000007-0000-4000-8000-000000002064",
        "00000007-0000-4000-8000-000000002065"
      ],
      lessonMarkdown:
        "What this means:\nMixed derivative computations usually require choosing the outer structure first. Products need the product rule, quotients need the quotient rule, and powers of composite expressions need the chain rule. Write the rule before simplifying so signs and factors are visible.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000208",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.3-P",
      title: "Proof topic: proofs of results in Section 4",
      order: 208,
      contentType: "proof",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002071",
        "00000007-0000-4000-8000-000000002072",
        "00000007-0000-4000-8000-000000002073"
      ],
      lessonMarkdown:
        "What this means:\nProofs of differentiation rules return to the difference quotient. The product-rule proof adds and subtracts the same middle term:\n\n$$f(x+h)g(x+h)-f(x)g(x+h)+f(x)g(x+h)-f(x)g(x).$$\n\nThis separates the quotient into one derivative for $f$ and one derivative for $g$.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000209",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.3-H",
      title:
        "Theorem/proposition family: derivative of sin x from first principles and rational-power derivative rules whe...",
      order: 209,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002081",
        "00000007-0000-4000-8000-000000002082",
        "00000007-0000-4000-8000-000000002083"
      ],
      lessonMarkdown:
        "What this means:\nThe notes prove $\\frac{d}{dx}\\sin x=\\cos x$ using the angle-sum identity and the standard limit\n\n$$\\lim_{h\\to0}\\frac{\\sin h}{h}=1.$$\n\nThey also extend the power rule to rational exponents by implicit differentiation: if $y=x^q$, raise both sides to an integer power and differentiate.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000210",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.4-T",
      title: "Topic: differentiating implicitly defined relations",
      order: 210,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002091",
        "00000007-0000-4000-8000-000000002092",
        "00000007-0000-4000-8000-000000002093",
        "00000007-0000-4000-8000-000000002094",
        "00000007-0000-4000-8000-000000002095"
      ],
      lessonMarkdown:
        "What this means:\nImplicit differentiation treats $y$ as a function of $x$. When differentiating a term involving $y$, the chain rule contributes a factor of $\\frac{dy}{dx}$:\n\n$$\\frac{d}{dx}g(y)=g'(y)\\frac{dy}{dx}.$$\n\nAfter differentiating both sides, collect the $\\frac{dy}{dx}$ terms and solve for $\\frac{dy}{dx}$.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.4-C",
      title: "Worked examples: find dy/dx from implicit equations",
      order: 211,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002101",
        "00000007-0000-4000-8000-000000002102",
        "00000007-0000-4000-8000-000000002103",
        "00000007-0000-4000-8000-000000002104",
        "00000007-0000-4000-8000-000000002105"
      ],
      lessonMarkdown:
        "What this means:\nFor a tangent to an implicit curve, first differentiate the relation, then substitute the point to find the gradient. The point must lie on the curve. Once the gradient is known, use the point-gradient line equation.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.5-H",
      title: "Theorem/corollary family: differentiability implies continuity",
      order: 212,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002111",
        "00000007-0000-4000-8000-000000002112",
        "00000007-0000-4000-8000-000000002113",
        "00000007-0000-4000-8000-000000002114",
        "00000007-0000-4000-8000-000000002115"
      ],
      lessonMarkdown:
        "What this means:\nDifferentiability is stronger than continuity. The theorem is\n\n$$f\\text{ differentiable at }a\\Rightarrow f\\text{ continuous at }a.$$\n\nThe contrapositive is also exam-useful: if $f$ is not continuous at $a$, then $f$ is not differentiable at $a$. The converse is false: $|x|$ is continuous at $0$ but not differentiable there.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.5-C",
      title:
        "Worked examples: test differentiability and continuity of piecewise/split functions",
      order: 213,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002121",
        "00000007-0000-4000-8000-000000002122",
        "00000007-0000-4000-8000-000000002123",
        "00000007-0000-4000-8000-000000002124",
        "00000007-0000-4000-8000-000000002125"
      ],
      lessonMarkdown:
        "What this means:\nAt a split point, first force continuity, then compare left and right difference quotients. If the pieces are differentiable around the join and the function is continuous there, it is enough to match the one-sided derivatives.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.6-T",
      title: "Topic: derivatives and function approximation",
      order: 214,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002131",
        "00000007-0000-4000-8000-000000002132",
        "00000007-0000-4000-8000-000000002133",
        "00000007-0000-4000-8000-000000002134",
        "00000007-0000-4000-8000-000000002135"
      ],
      lessonMarkdown:
        "What this means:\nA differentiable function is locally close to its tangent line. Near $x=a$,\n\n$$f(x)\\approx f(a)+f'(a)(x-a).$$\n\nThis approximation is useful when $x$ is close to a value where $f(a)$ and $f'(a)$ are easy to compute.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.6-C",
      title: "Worked examples: approximate function values using derivatives",
      order: 215,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002141",
        "00000007-0000-4000-8000-000000002142",
        "00000007-0000-4000-8000-000000002143",
        "00000007-0000-4000-8000-000000002144",
        "00000007-0000-4000-8000-000000002145"
      ],
      lessonMarkdown:
        "What this means:\nFor approximation questions, choose the nearby clean input first. Then compute the tangent line once and substitute the nearby target value. The method is more accurate than using the function value alone because it includes the first-order rate of change.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000216",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.7-A",
      title:
        "Application: derivatives and rates of change, including related-rate style interpretations",
      order: 216,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002151",
        "00000007-0000-4000-8000-000000002152",
        "00000007-0000-4000-8000-000000002153",
        "00000007-0000-4000-8000-000000002154",
        "00000007-0000-4000-8000-000000002155"
      ],
      lessonMarkdown:
        "What this means:\nA derivative with respect to time is a rate of change. Related-rates questions use the chain rule to connect rates of related variables:\n\n$$\\frac{dV}{dt}=\\frac{dV}{dr}\\frac{dr}{dt}.$$\n\nThe reliable setup is variables, known rates, target rate, relation equation, then differentiate.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000217",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.7-C",
      title:
        "Worked examples: translate physical/geometric rate statements into derivative equations",
      order: 217,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002161",
        "00000007-0000-4000-8000-000000002162",
        "00000007-0000-4000-8000-000000002163",
        "00000007-0000-4000-8000-000000002164",
        "00000007-0000-4000-8000-000000002165"
      ],
      lessonMarkdown:
        "What this means:\nA related-rates solution translates the geometry or physics into an equation before differentiating. For moving points on axes, the distance relation is usually\n\n$$x^2+y^2=s^2.$$\n\nDifferentiate with respect to time and only then substitute the instant values.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000218",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.8-D",
      title: "Definitions: local maximum, local minimum and stationary points",
      order: 218,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002171",
        "00000007-0000-4000-8000-000000002172",
        "00000007-0000-4000-8000-000000002173",
        "00000007-0000-4000-8000-000000002174",
        "00000007-0000-4000-8000-000000002175"
      ],
      lessonMarkdown:
        "What this means:\nA local minimum point is lower than nearby values; a local maximum point is higher than nearby values. If $f$ is differentiable at an interior local maximum or minimum point $c$, then\n\n$$f'(c)=0.$$\n\nA point where $f'(c)=0$ is called a stationary point, but a stationary point need not be a local maximum or minimum.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000219",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.8-H",
      title:
        "Theorem/formula family: derivative-zero necessary condition for interior extrema",
      order: 219,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002181",
        "00000007-0000-4000-8000-000000002182",
        "00000007-0000-4000-8000-000000002183"
      ],
      lessonMarkdown:
        "What this means:\nThe derivative-zero condition is necessary, not sufficient. It only applies to interior points where the derivative exists. It gives candidates for local extrema, but later tools are needed to classify them.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000220",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.8-C",
      title:
        "Worked examples: find and classify stationary points at an introductory level",
      order: 220,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002191",
        "00000007-0000-4000-8000-000000002192",
        "00000007-0000-4000-8000-000000002193",
        "00000007-0000-4000-8000-000000002194",
        "00000007-0000-4000-8000-000000002195"
      ],
      lessonMarkdown:
        "What this means:\nTo find stationary points, differentiate and solve $f'(x)=0$. In C4, classification is introductory: you can identify the stationary values, but the systematic max/min tests are developed in the next chapter.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.9-A",
      title:
        "Application: Maple derivative syntax, implicit differentiation, and plotting derivatives",
      order: 221,
      contentType: "application",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002201",
        "00000007-0000-4000-8000-000000002202",
        "00000007-0000-4000-8000-000000002203"
      ],
      lessonMarkdown:
        "What this means:\nMaple-style derivative syntax uses `diff`. A first derivative is entered as\n\n$$\\texttt{diff}(f(x),x)$$\n\nand an $n$th derivative as\n\n$$\\texttt{diff}(f(x),x\\$n).$$\n\nUse software output as a check, then still interpret the derivative rule and simplify the result for exam work.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.P-Q",
      title:
        "Practice categories: derivatives, rules, implicit differentiation, split functions, approximations, ra...",
      order: 222,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002211",
        "00000007-0000-4000-8000-000000002212",
        "00000007-0000-4000-8000-000000002213"
      ],
      lessonMarkdown:
        "What this means:\nC4 practice mixes derivative definitions, rules, implicit differentiation, split functions, approximation, rates, stationary points, and Maple. The reliable workflow is\n\n$$\\text{definition}\\to\\text{rule}\\to\\text{context}\\to\\text{check}.$$\n\nUse first principles when requested, otherwise choose the derivative rule, interpret the result in context, and check continuity, domain, or units.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      inventoryCode: "C4.1-D",
      kind: "definition",
      title: "C4.1 Tangents, Difference Quotients, and Derivatives",
      bodyMarkdown:
        "What this means:\nThe derivative is the limiting gradient of secants through a point. If $f$ is defined on an open interval containing $x$, then $f$ is differentiable at $x$ when\n\n$$f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$$\n\nexists. The fraction is the difference quotient. Geometrically, $f'(x)$ is the gradient of the tangent line at $x$.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002031",
        "00000007-0000-4000-8000-000000002032",
        "00000007-0000-4000-8000-000000002033",
        "00000007-0000-4000-8000-000000002034",
        "00000007-0000-4000-8000-000000002035"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      inventoryCode: "C4.1-C",
      kind: "computation",
      title: "C4.1 First-Principles and Tangent-Line Examples",
      bodyMarkdown:
        "What this means:\nA first-principles tangent problem has two targets: the derivative value and the tangent equation. Once the derivative at $a$ is known, use\n\n$$y-f(a)=f'(a)(x-a).$$\n\nRoot expressions often need rationalisation before the limit can be evaluated.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "y-f(a)=f'(a)(x-a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002041",
        "00000007-0000-4000-8000-000000002042",
        "00000007-0000-4000-8000-000000002043",
        "00000007-0000-4000-8000-000000002044",
        "00000007-0000-4000-8000-000000002045"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000206",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      inventoryCode: "C4.2-H",
      kind: "theorem",
      title: "C4.2 Differentiation Rules",
      bodyMarkdown:
        "What this means:\nC4.2 replaces repeated first-principles work with rules. The core table includes constants, powers, $\\sin x$, and $e^x$. The main rules are\n\n$$(f+g)'=f'+g',\\qquad (Cf)'=Cf',$$\n\n$$(fg)'=f'g+fg',\\qquad \\left(\\frac fg\\right)'=\\frac{f'g-fg'}{g^2},$$\n\nand the chain rule\n\n$$(f\\circ g)'(x)=f'(g(x))g'(x).$$\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "(fg)'=f'g+fg',\\qquad \\left(\\frac fg\\right)'=\\frac{f'g-fg'}{g^2},\\qquad (f\\circ g)'=f'(g)g'",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000002051",
        "00000007-0000-4000-8000-000000002052",
        "00000007-0000-4000-8000-000000002053",
        "00000007-0000-4000-8000-000000002054",
        "00000007-0000-4000-8000-000000002055"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000207",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      inventoryCode: "C4.2-C",
      kind: "computation",
      title: "C4.2 Differentiating Mixed Expressions",
      bodyMarkdown:
        "What this means:\nMixed derivative computations usually require choosing the outer structure first. Products need the product rule, quotients need the quotient rule, and powers of composite expressions need the chain rule. Write the rule before simplifying so signs and factors are visible.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{d}{dx}\\left[x(x^2-4)^{1/2}\\right]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002061",
        "00000007-0000-4000-8000-000000002062",
        "00000007-0000-4000-8000-000000002063",
        "00000007-0000-4000-8000-000000002064",
        "00000007-0000-4000-8000-000000002065"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000208",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000208",
      inventoryCode: "C4.3-P",
      kind: "proof",
      title: "C4.3 Proofs of Differentiation Rules",
      bodyMarkdown:
        "What this means:\nProofs of differentiation rules return to the difference quotient. The product-rule proof adds and subtracts the same middle term:\n\n$$f(x+h)g(x+h)-f(x)g(x+h)+f(x)g(x+h)-f(x)g(x).$$\n\nThis separates the quotient into one derivative for $f$ and one derivative for $g$.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{(fg)(x+h)-(fg)(x)}{h}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002071",
        "00000007-0000-4000-8000-000000002072",
        "00000007-0000-4000-8000-000000002073"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000209",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000209",
      inventoryCode: "C4.3-H",
      kind: "theorem",
      title: "C4.3 Derivatives of Sine and Rational Powers",
      bodyMarkdown:
        "What this means:\nThe notes prove $\\frac{d}{dx}\\sin x=\\cos x$ using the angle-sum identity and the standard limit\n\n$$\\lim_{h\\to0}\\frac{\\sin h}{h}=1.$$\n\nThey also extend the power rule to rational exponents by implicit differentiation: if $y=x^q$, raise both sides to an integer power and differentiate.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\lim_{h\\to0}\\frac{\\sin h}{h}=1,\\qquad \\frac{d}{dx}x^q=qx^{q-1}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002081",
        "00000007-0000-4000-8000-000000002082",
        "00000007-0000-4000-8000-000000002083"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000210",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      inventoryCode: "C4.4-T",
      kind: "definition",
      title: "C4.4 Implicit Differentiation",
      bodyMarkdown:
        "What this means:\nImplicit differentiation treats $y$ as a function of $x$. When differentiating a term involving $y$, the chain rule contributes a factor of $\\frac{dy}{dx}$:\n\n$$\\frac{d}{dx}g(y)=g'(y)\\frac{dy}{dx}.$$\n\nAfter differentiating both sides, collect the $\\frac{dy}{dx}$ terms and solve for $\\frac{dy}{dx}$.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{d}{dx}g(y)=g'(y)\\frac{dy}{dx}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "implicit-differentiation",
      questionIds: [
        "00000007-0000-4000-8000-000000002091",
        "00000007-0000-4000-8000-000000002092",
        "00000007-0000-4000-8000-000000002093",
        "00000007-0000-4000-8000-000000002094",
        "00000007-0000-4000-8000-000000002095"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      inventoryCode: "C4.4-C",
      kind: "computation",
      title: "C4.4 Tangents to Implicit Curves",
      bodyMarkdown:
        "What this means:\nFor a tangent to an implicit curve, first differentiate the relation, then substitute the point to find the gradient. The point must lie on the curve. Once the gradient is known, use the point-gradient line equation.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "x^3+y^3=3(x+y)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002101",
        "00000007-0000-4000-8000-000000002102",
        "00000007-0000-4000-8000-000000002103",
        "00000007-0000-4000-8000-000000002104",
        "00000007-0000-4000-8000-000000002105"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      inventoryCode: "C4.5-H",
      kind: "theorem",
      title: "C4.5 Differentiability, Continuity, and Split Functions",
      bodyMarkdown:
        "What this means:\nDifferentiability is stronger than continuity. The theorem is\n\n$$f\\text{ differentiable at }a\\Rightarrow f\\text{ continuous at }a.$$\n\nThe contrapositive is also exam-useful: if $f$ is not continuous at $a$, then $f$ is not differentiable at $a$. The converse is false: $|x|$ is continuous at $0$ but not differentiable there.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f\\text{ differentiable at }a\\Rightarrow f\\text{ continuous at }a",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002111",
        "00000007-0000-4000-8000-000000002112",
        "00000007-0000-4000-8000-000000002113",
        "00000007-0000-4000-8000-000000002114",
        "00000007-0000-4000-8000-000000002115"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      inventoryCode: "C4.5-C",
      kind: "computation",
      title: "C4.5 Split-Function Differentiability Checks",
      bodyMarkdown:
        "What this means:\nAt a split point, first force continuity, then compare left and right difference quotients. If the pieces are differentiable around the join and the function is continuous there, it is enough to match the one-sided derivatives.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\lim_{h\\to0^-}\\frac{f(a+h)-f(a)}{h}=\\lim_{h\\to0^+}\\frac{f(a+h)-f(a)}{h}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002121",
        "00000007-0000-4000-8000-000000002122",
        "00000007-0000-4000-8000-000000002123",
        "00000007-0000-4000-8000-000000002124",
        "00000007-0000-4000-8000-000000002125"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      inventoryCode: "C4.6-T",
      kind: "definition",
      title: "C4.6 Linear Approximation",
      bodyMarkdown:
        "What this means:\nA differentiable function is locally close to its tangent line. Near $x=a$,\n\n$$f(x)\\approx f(a)+f'(a)(x-a).$$\n\nThis approximation is useful when $x$ is close to a value where $f(a)$ and $f'(a)$ are easy to compute.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f(x)\\approx f(a)+f'(a)(x-a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002131",
        "00000007-0000-4000-8000-000000002132",
        "00000007-0000-4000-8000-000000002133",
        "00000007-0000-4000-8000-000000002134",
        "00000007-0000-4000-8000-000000002135"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      inventoryCode: "C4.6-C",
      kind: "computation",
      title: "C4.6 Approximation Computations",
      bodyMarkdown:
        "What this means:\nFor approximation questions, choose the nearby clean input first. Then compute the tangent line once and substitute the nearby target value. The method is more accurate than using the function value alone because it includes the first-order rate of change.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\sqrt[3]{8.01}\\approx 2+\\frac{0.01}{12}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002141",
        "00000007-0000-4000-8000-000000002142",
        "00000007-0000-4000-8000-000000002143",
        "00000007-0000-4000-8000-000000002144",
        "00000007-0000-4000-8000-000000002145"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000216",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000216",
      inventoryCode: "C4.7-A",
      kind: "application",
      title: "C4.7 Derivatives as Rates of Change",
      bodyMarkdown:
        "What this means:\nA derivative with respect to time is a rate of change. Related-rates questions use the chain rule to connect rates of related variables:\n\n$$\\frac{dV}{dt}=\\frac{dV}{dr}\\frac{dr}{dt}.$$\n\nThe reliable setup is variables, known rates, target rate, relation equation, then differentiate.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{dV}{dt}=\\frac{dV}{dr}\\frac{dr}{dt}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002151",
        "00000007-0000-4000-8000-000000002152",
        "00000007-0000-4000-8000-000000002153",
        "00000007-0000-4000-8000-000000002154",
        "00000007-0000-4000-8000-000000002155"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000217",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000217",
      inventoryCode: "C4.7-C",
      kind: "computation",
      title: "C4.7 Related-Rates Workflows",
      bodyMarkdown:
        "What this means:\nA related-rates solution translates the geometry or physics into an equation before differentiating. For moving points on axes, the distance relation is usually\n\n$$x^2+y^2=s^2.$$\n\nDifferentiate with respect to time and only then substitute the instant values.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "x^2+y^2=s^2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002161",
        "00000007-0000-4000-8000-000000002162",
        "00000007-0000-4000-8000-000000002163",
        "00000007-0000-4000-8000-000000002164",
        "00000007-0000-4000-8000-000000002165"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000218",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000218",
      inventoryCode: "C4.8-D",
      kind: "definition",
      title: "C4.8 Local Extrema and Stationary Points",
      bodyMarkdown:
        "What this means:\nA local minimum point is lower than nearby values; a local maximum point is higher than nearby values. If $f$ is differentiable at an interior local maximum or minimum point $c$, then\n\n$$f'(c)=0.$$\n\nA point where $f'(c)=0$ is called a stationary point, but a stationary point need not be a local maximum or minimum.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f'(c)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "mvt-optimization",
      questionIds: [
        "00000007-0000-4000-8000-000000002171",
        "00000007-0000-4000-8000-000000002172",
        "00000007-0000-4000-8000-000000002173",
        "00000007-0000-4000-8000-000000002174",
        "00000007-0000-4000-8000-000000002175"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000219",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000219",
      inventoryCode: "C4.8-H",
      kind: "theorem",
      title: "C4.8 Derivative-Zero Necessary Condition",
      bodyMarkdown:
        "What this means:\nThe derivative-zero condition is necessary, not sufficient. It only applies to interior points where the derivative exists. It gives candidates for local extrema, but later tools are needed to classify them.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "c\\text{ interior local extremum and }f\\text{ differentiable at }c\\Rightarrow f'(c)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002181",
        "00000007-0000-4000-8000-000000002182",
        "00000007-0000-4000-8000-000000002183"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000220",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000220",
      inventoryCode: "C4.8-C",
      kind: "computation",
      title: "C4.8 Finding Stationary Points",
      bodyMarkdown:
        "What this means:\nTo find stationary points, differentiate and solve $f'(x)=0$. In C4, classification is introductory: you can identify the stationary values, but the systematic max/min tests are developed in the next chapter.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f'(x)=20x^2(x+2)(x-3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "mvt-optimization",
      questionIds: [
        "00000007-0000-4000-8000-000000002191",
        "00000007-0000-4000-8000-000000002192",
        "00000007-0000-4000-8000-000000002193",
        "00000007-0000-4000-8000-000000002194",
        "00000007-0000-4000-8000-000000002195"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000221",
      inventoryCode: "C4.9-A",
      kind: "application",
      title: "C4.9 Maple Derivative Syntax",
      bodyMarkdown:
        "What this means:\nMaple-style derivative syntax uses `diff`. A first derivative is entered as\n\n$$\\texttt{diff}(f(x),x)$$\n\nand an $n$th derivative as\n\n$$\\texttt{diff}(f(x),x\\$n).$$\n\nUse software output as a check, then still interpret the derivative rule and simplify the result for exam work.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\texttt{diff}(f(x),x),\\qquad \\texttt{diff}(f(x),x\\$2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000002201",
        "00000007-0000-4000-8000-000000002202",
        "00000007-0000-4000-8000-000000002203"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000222",
      inventoryCode: "C4.P-Q",
      kind: "computation",
      title: "C4.P Chapter 4 Exam Practice Checklist",
      bodyMarkdown:
        "What this means:\nC4 practice mixes derivative definitions, rules, implicit differentiation, split functions, approximation, rates, stationary points, and Maple. The reliable workflow is\n\n$$\\text{definition}\\to\\text{rule}\\to\\text{context}\\to\\text{check}.$$\n\nUse first principles when requested, otherwise choose the derivative rule, interpret the result in context, and check continuity, domain, or units.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\text{definition}\\to\\text{rule}\\to\\text{context}\\to\\text{check}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000002211",
        "00000007-0000-4000-8000-000000002212",
        "00000007-0000-4000-8000-000000002213"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      inventoryCode: "C4.1-D",
      title: "Compute a derivative from the definition",
      promptMarkdown:
        "Goal: Use the definition to find the derivative of $f(x)=x^2$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Start with $\\frac{f(x+h)-f(x)}{h}$.",
        "Substitute $f(x)=x^2$: $\\frac{(x+h)^2-x^2}{h}$.",
        "Simplify to $2x+h$, then let $h\\to0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown: "The derivative is $f'(x)=2x$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      inventoryCode: "C4.1-C",
      title: "Tangent to a square-root curve",
      promptMarkdown:
        "Goal: Find the tangent to $f(x)=\\sqrt{x}$ at $x=16$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: compute derivatives from first principles; interpret tangent slopes.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Rationalise the difference quotient $\\frac{\\sqrt{16+h}-4}{h}$.",
        "It becomes $\\frac{1}{\\sqrt{16+h}+4}$, so the derivative value is $1/8$.",
        "Use the point $(16,4)$ and gradient $1/8$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown: "The tangent is $y-4=\\frac18(x-16)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000206",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      inventoryCode: "C4.2-H",
      title: "Identify the correct rule",
      promptMarkdown:
        "Goal: Differentiate $y=(\\sin x+1)^7$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: constant, power, sum, product, quotient, and chain rules.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use the chain rule with outside function $u^7$ and inside function $u=\\sin x+1$.",
        "Differentiate the outside to get $7u^6$.",
        "Multiply by the inside derivative $\\cos x$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown: "$y'=7(\\sin x+1)^6\\cos x$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000207",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      inventoryCode: "C4.2-C",
      title: "Differentiate a product with a chain-rule factor",
      promptMarkdown:
        "Goal: Differentiate $f(x)=x(x^2-4)^{1/2}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: differentiate algebraic, trig, composite, product, and quotient expressions.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use the product rule with $u=x$ and $v=(x^2-4)^{1/2}$.",
        "The derivative of $v$ is $x(x^2-4)^{-1/2}$ by the chain rule.",
        "Combine the two product-rule terms.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown: "$f'(x)=(x^2-4)^{1/2}+x^2(x^2-4)^{-1/2}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000208",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000208",
      inventoryCode: "C4.3-P",
      title: "Product-rule proof split",
      promptMarkdown:
        "Goal: What term is added and subtracted in the product-rule proof? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: proofs of results in Section 4.2; derivations of rules from the derivative definition.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Start from $f(x+h)g(x+h)-f(x)g(x)$.",
        "Insert a term that contains $f(x)$ and $g(x+h)$.",
        "This creates one difference in $f$ and one difference in $g$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown: "Add and subtract $f(x)g(x+h)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000209",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000209",
      inventoryCode: "C4.3-H",
      title: "Use rational-power differentiation",
      promptMarkdown:
        "Goal: Differentiate $x^{1/2}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: derivative of sin x from first principles and rational-power derivative rules where proved.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use the rational-power rule with $q=1/2$.",
        "Compute $q-1=-1/2$.",
        "Write the derivative in radical form if useful.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown:
        "$\\frac{d}{dx}x^{1/2}=\\frac12x^{-1/2}=\\frac{1}{2\\sqrt{x}}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000210",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      inventoryCode: "C4.4-T",
      title: "Differentiate the unit circle implicitly",
      promptMarkdown:
        "Goal: Find $\\frac{dy}{dx}$ from $x^2+y^2=1$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: differentiating implicitly defined relations.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Differentiate both sides with respect to $x$.",
        "Use $\\frac{d}{dx}(y^2)=2y\\frac{dy}{dx}$.",
        "Solve $2x+2y\\frac{dy}{dx}=0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown: "$\\frac{dy}{dx}=-\\frac{x}{y}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      inventoryCode: "C4.4-C",
      title: "Find an implicit tangent gradient",
      promptMarkdown:
        "Goal: Find $\\frac{dy}{dx}$ for $x^2-xy+y^2=6$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: find dy/dx from implicit equations; tangent lines to implicit curves.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Differentiate term by term: $2x-(y+x\\frac{dy}{dx})+2y\\frac{dy}{dx}=0$.",
        "Collect the $\\frac{dy}{dx}$ terms.",
        "Solve for $\\frac{dy}{dx}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown: "$\\frac{dy}{dx}=\\frac{y-2x}{2y-x}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      inventoryCode: "C4.5-H",
      title: "Use the contrapositive",
      promptMarkdown:
        "Goal: If a function has a jump discontinuity at $a$, what can you conclude about differentiability at $a$? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "A jump discontinuity means the function is not continuous at $a$.",
        "Differentiability would imply continuity.",
        "Use the contrapositive.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown: "The function is not differentiable at $a$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      inventoryCode: "C4.5-C",
      title: "Match a sine-polynomial split",
      promptMarkdown:
        "Goal: Let $f(x)=\\sin x$ for $x\\ge0$ and $f(x)=x^2+bx+c$ for $x<0$. Find $b,c$ for differentiability at $0$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: test differentiability and continuity of piecewise/split functions.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Continuity gives $c=0$.",
        "The right derivative is $\\cos0=1$.",
        "The left derivative is $b$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown: "Differentiability requires $b=1$ and $c=0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      inventoryCode: "C4.6-T",
      title: "Build a tangent approximation",
      promptMarkdown:
        "Goal: Use a tangent line at $a=9$ to approximate $\\sqrt{9.001}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: derivatives and function approximation; linear approximation and local tangent-line approximation.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "For $f(x)=\\sqrt{x}$, $f(9)=3$.",
        "The derivative is $f'(x)=\\frac{1}{2\\sqrt{x}}$, so $f'(9)=\\frac16$.",
        "Use $f(x)\\approx3+\\frac16(x-9)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown: "$\\sqrt{9.001}\\approx3+\\frac{1}{6000}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      inventoryCode: "C4.6-C",
      title: "Approximate a cube root",
      promptMarkdown:
        "Goal: Approximate $\\sqrt[3]{8.01}$ using a tangent at $8$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: approximate function values using derivatives.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Let $f(x)=x^{1/3}$ and choose $a=8$.",
        "$f(8)=2$ and $f'(x)=\\frac13x^{-2/3}$, so $f'(8)=\\frac1{12}$.",
        "Substitute $x=8.01$ into the tangent approximation.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown: "$\\sqrt[3]{8.01}\\approx 2+\\frac{0.01}{12}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000216",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000216",
      inventoryCode: "C4.7-A",
      title: "Balloon volume rate",
      promptMarkdown:
        "Goal: A sphere has $V=\\frac43\\pi r^3$ and $\\frac{dr}{dt}=6$. Find $\\frac{dV}{dt}$ when $r=20$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: derivatives and rates of change, including related-rate style interpretations.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Differentiate $V$ with respect to $r$: $\\frac{dV}{dr}=4\\pi r^2$.",
        "Use $\\frac{dV}{dt}=\\frac{dV}{dr}\\frac{dr}{dt}$.",
        "Substitute $r=20$ and $\\frac{dr}{dt}=6$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown: "$\\frac{dV}{dt}=9600\\pi$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000217",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000217",
      inventoryCode: "C4.7-C",
      title: "Distance between moving points",
      promptMarkdown:
        "Goal: If $x=30$, $y=40$, $\\frac{dx}{dt}=5$, and $\\frac{dy}{dt}=10$, find $\\frac{ds}{dt}$ for $s^2=x^2+y^2$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: translate physical/geometric rate statements into derivative equations.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Differentiate: $2s\\frac{ds}{dt}=2x\\frac{dx}{dt}+2y\\frac{dy}{dt}$.",
        "At the instant, $s=50$.",
        "Substitute the rates and lengths.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown: "$\\frac{ds}{dt}=\\frac{30(5)+40(10)}{50}=11$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000218",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000218",
      inventoryCode: "C4.8-D",
      title: "Identify stationary point candidates",
      promptMarkdown:
        "Goal: Why must an interior differentiable local extremum have horizontal tangent? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: local maximum, local minimum and stationary points; critical point where introduced.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "At a local maximum, nearby right-hand difference quotients are non-positive.",
        "Nearby left-hand difference quotients are non-negative.",
        "If the two-sided derivative exists, the only possible common value is $0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown: "Thus $f'(c)=0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000219",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000219",
      inventoryCode: "C4.8-H",
      title: "Use the necessary condition carefully",
      promptMarkdown:
        "Goal: Does $f'(c)=0$ by itself prove that $c$ is a local maximum or minimum? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: derivative-zero necessary condition for interior extrema.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The theorem gives one implication: local extremum plus differentiability implies derivative zero.",
        "It does not give the reverse implication.",
        "A stationary point can be neither a maximum nor a minimum.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown: "No. $f'(c)=0$ identifies a candidate, not a classification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000220",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000220",
      inventoryCode: "C4.8-C",
      title: "Factor a derivative",
      promptMarkdown:
        "Goal: Find the stationary points of $f(x)=4x^5-5x^4-40x^3-2$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: find and classify stationary points at an introductory level.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Differentiate: $f'(x)=20x^4-20x^3-120x^2$.",
        "Factor: $f'(x)=20x^2(x+2)(x-3)$.",
        "Set each factor equal to zero.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown: "The stationary points occur at $x=-2,0,3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000221",
      inventoryCode: "C4.9-A",
      title: "Write a Maple derivative command",
      promptMarkdown:
        "Goal: Write a Maple-style command for the second derivative of $x^3e^{5x}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Maple derivative syntax, implicit differentiation, and plotting derivatives.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use `diff` with the expression first.",
        "Use `x$2` for the second derivative with respect to $x$.",
        "Keep the command local and deterministic.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown: "A valid command is $\\texttt{diff}(x^3*exp(5*x),x\\$2)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000222",
      inventoryCode: "C4.P-Q",
      title: "Choose the C4 method",
      promptMarkdown:
        "Goal: A problem asks for the rate at which a volume changes as a radius changes. What is the C4 method? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: derivatives, rules, implicit differentiation, split functions, approximations, rates, stationary points, Maple.",
        "Write the formal anchor before calculating: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Define the variables and known rates.",
        "Write the relation between volume and radius.",
        "Differentiate with respect to time using the chain rule.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Differentiating a composite function without the chain rule."
      ],
      conclusionMarkdown:
        "This is a related-rates problem, so use the chain rule after setting up the relation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      inventoryCode: "C4.1-D",
      title: "Practice set: C4.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002031",
        "00000007-0000-4000-8000-000000002032",
        "00000007-0000-4000-8000-000000002033",
        "00000007-0000-4000-8000-000000002034",
        "00000007-0000-4000-8000-000000002035"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      inventoryCode: "C4.1-C",
      title: "Practice set: C4.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002041",
        "00000007-0000-4000-8000-000000002042",
        "00000007-0000-4000-8000-000000002043",
        "00000007-0000-4000-8000-000000002044",
        "00000007-0000-4000-8000-000000002045"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000206",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      inventoryCode: "C4.2-H",
      title: "Practice set: C4.2-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002051",
        "00000007-0000-4000-8000-000000002052",
        "00000007-0000-4000-8000-000000002053",
        "00000007-0000-4000-8000-000000002054",
        "00000007-0000-4000-8000-000000002055"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000207",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      inventoryCode: "C4.2-C",
      title: "Practice set: C4.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002061",
        "00000007-0000-4000-8000-000000002062",
        "00000007-0000-4000-8000-000000002063",
        "00000007-0000-4000-8000-000000002064",
        "00000007-0000-4000-8000-000000002065"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000208",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000208",
      inventoryCode: "C4.3-P",
      title: "Practice set: C4.3-P",
      questionIds: [
        "00000007-0000-4000-8000-000000002071",
        "00000007-0000-4000-8000-000000002072",
        "00000007-0000-4000-8000-000000002073"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000209",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000209",
      inventoryCode: "C4.3-H",
      title: "Practice set: C4.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002081",
        "00000007-0000-4000-8000-000000002082",
        "00000007-0000-4000-8000-000000002083"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000210",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      inventoryCode: "C4.4-T",
      title: "Practice set: C4.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002091",
        "00000007-0000-4000-8000-000000002092",
        "00000007-0000-4000-8000-000000002093",
        "00000007-0000-4000-8000-000000002094",
        "00000007-0000-4000-8000-000000002095"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      inventoryCode: "C4.4-C",
      title: "Practice set: C4.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002101",
        "00000007-0000-4000-8000-000000002102",
        "00000007-0000-4000-8000-000000002103",
        "00000007-0000-4000-8000-000000002104",
        "00000007-0000-4000-8000-000000002105"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      inventoryCode: "C4.5-H",
      title: "Practice set: C4.5-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002111",
        "00000007-0000-4000-8000-000000002112",
        "00000007-0000-4000-8000-000000002113",
        "00000007-0000-4000-8000-000000002114",
        "00000007-0000-4000-8000-000000002115"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      inventoryCode: "C4.5-C",
      title: "Practice set: C4.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002121",
        "00000007-0000-4000-8000-000000002122",
        "00000007-0000-4000-8000-000000002123",
        "00000007-0000-4000-8000-000000002124",
        "00000007-0000-4000-8000-000000002125"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      inventoryCode: "C4.6-T",
      title: "Practice set: C4.6-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002131",
        "00000007-0000-4000-8000-000000002132",
        "00000007-0000-4000-8000-000000002133",
        "00000007-0000-4000-8000-000000002134",
        "00000007-0000-4000-8000-000000002135"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      inventoryCode: "C4.6-C",
      title: "Practice set: C4.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002141",
        "00000007-0000-4000-8000-000000002142",
        "00000007-0000-4000-8000-000000002143",
        "00000007-0000-4000-8000-000000002144",
        "00000007-0000-4000-8000-000000002145"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000216",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000216",
      inventoryCode: "C4.7-A",
      title: "Practice set: C4.7-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002151",
        "00000007-0000-4000-8000-000000002152",
        "00000007-0000-4000-8000-000000002153",
        "00000007-0000-4000-8000-000000002154",
        "00000007-0000-4000-8000-000000002155"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000217",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000217",
      inventoryCode: "C4.7-C",
      title: "Practice set: C4.7-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002161",
        "00000007-0000-4000-8000-000000002162",
        "00000007-0000-4000-8000-000000002163",
        "00000007-0000-4000-8000-000000002164",
        "00000007-0000-4000-8000-000000002165"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000218",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000218",
      inventoryCode: "C4.8-D",
      title: "Practice set: C4.8-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002171",
        "00000007-0000-4000-8000-000000002172",
        "00000007-0000-4000-8000-000000002173",
        "00000007-0000-4000-8000-000000002174",
        "00000007-0000-4000-8000-000000002175"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000219",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000219",
      inventoryCode: "C4.8-H",
      title: "Practice set: C4.8-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002181",
        "00000007-0000-4000-8000-000000002182",
        "00000007-0000-4000-8000-000000002183"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000220",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000220",
      inventoryCode: "C4.8-C",
      title: "Practice set: C4.8-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002191",
        "00000007-0000-4000-8000-000000002192",
        "00000007-0000-4000-8000-000000002193",
        "00000007-0000-4000-8000-000000002194",
        "00000007-0000-4000-8000-000000002195"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000221",
      inventoryCode: "C4.9-A",
      title: "Practice set: C4.9-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002201",
        "00000007-0000-4000-8000-000000002202",
        "00000007-0000-4000-8000-000000002203"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000222",
      inventoryCode: "C4.P-Q",
      title: "Practice set: C4.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000002211",
        "00000007-0000-4000-8000-000000002212",
        "00000007-0000-4000-8000-000000002213"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000002031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.1-D: Type the first-principles definition of $f'(x)$.",
      promptLatex: "f'(x)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.1 Tangents and derivatives: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The derivative is the limit of the difference quotient when that limit exists.",
      solutionLatex: "\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ],
      tags: [
        "C4",
        "C4.1",
        "definition",
        "C4.1-D",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C4.1-D: For $f(x)=x^3$, enter the tangent gradient at $x=2$.",
      promptLatex: "f(x)=x^3,\\quad x=2",
      validation: {
        kind: "numeric",
        expected: 12,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.1 Tangents and derivatives: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "From first principles, $f'(x)=3x^2$, so $f'(2)=12$.",
      solutionLatex: "12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ],
      tags: [
        "C4",
        "C4.1",
        "definition",
        "C4.1-D",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.1-D: Choose the correct geometric interpretation.",
      promptLatex: "\\frac{f(x+h)-f(x)}{h}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002033-a",
          label: "A",
          bodyMarkdown:
            "The difference quotient is the gradient of a secant; its limit is the tangent gradient."
        },
        {
          id: "00000007-0000-4000-8000-000000002033-b",
          label: "B",
          bodyMarkdown: "The difference quotient is the equation of the tangent line."
        },
        {
          id: "00000007-0000-4000-8000-000000002033-c",
          label: "C",
          bodyMarkdown: "The derivative exists whenever the function value exists."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002033-a"]
      },
      hints: [
        "Use the C4 method from C4.1 Tangents and derivatives: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "As $h\\to0$, the secant point approaches the tangent point.",
      solutionLatex: "\\text{secant gradient}\\to\\text{tangent gradient}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ],
      tags: [
        "C4",
        "C4.1",
        "definition",
        "C4.1-D",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C4.1-D: Fill the first-principles derivative of $x^2$.",
      promptLatex: "f(x)=x^2",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000020491",
            promptMarkdown: "Difference quotient.",
            acceptedLatex: ["\\frac{(x+h)^2-x^2}{h}"],
            hintMarkdown: "Substitute $f(x+h)$ and $f(x)$ into the difference quotient."
          },
          {
            id: "00000012-0000-4000-8000-000000020492",
            promptMarkdown: "Simplified quotient for $h\\ne0$.",
            acceptedLatex: ["2x+h"],
            hintMarkdown: "Expand and cancel before taking the limit."
          },
          {
            id: "00000012-0000-4000-8000-000000020493",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["2x"],
            hintMarkdown: "Now let $h\\to0$."
          }
        ]
      },
      hints: [
        "Use the C4 method from C4.1 Tangents and derivatives: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "$\\frac{(x+h)^2-x^2}{h}=2x+h$, so the limit is $2x$.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ],
      tags: [
        "C4",
        "C4.1",
        "definition",
        "C4.1-D",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.1-D: Type the tangent line to $f(x)=\\sqrt{x}$ at $x=16$.",
      promptLatex: "f(x)=\\sqrt{x},\\quad x=16",
      validation: {
        kind: "latex",
        acceptedLatex: ["y-4=\\frac{1}{8}(x-16)", "y=\\frac{1}{8}(x-16)+4"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.1 Tangents and derivatives: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "Rationalising the difference quotient gives gradient $1/8$ at the point $(16,4)$.",
      solutionLatex: "y-4=\\frac18(x-16)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ],
      tags: [
        "C4",
        "C4.1",
        "definition",
        "C4.1-D",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.1-C: Type the first-principles definition of $f'(x)$.",
      promptLatex: "f'(x)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.1 Tangents and derivatives: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The derivative is the limit of the difference quotient when that limit exists.",
      solutionLatex: "\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ],
      tags: [
        "C4",
        "C4.1",
        "computation",
        "C4.1-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C4.1-C: For $f(x)=x^3$, enter the tangent gradient at $x=2$.",
      promptLatex: "f(x)=x^3,\\quad x=2",
      validation: {
        kind: "numeric",
        expected: 12,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.1 Tangents and derivatives: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "From first principles, $f'(x)=3x^2$, so $f'(2)=12$.",
      solutionLatex: "12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ],
      tags: [
        "C4",
        "C4.1",
        "computation",
        "C4.1-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.1-C: Choose the correct geometric interpretation.",
      promptLatex: "\\frac{f(x+h)-f(x)}{h}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002043-a",
          label: "A",
          bodyMarkdown:
            "The difference quotient is the gradient of a secant; its limit is the tangent gradient."
        },
        {
          id: "00000007-0000-4000-8000-000000002043-b",
          label: "B",
          bodyMarkdown: "The difference quotient is the equation of the tangent line."
        },
        {
          id: "00000007-0000-4000-8000-000000002043-c",
          label: "C",
          bodyMarkdown: "The derivative exists whenever the function value exists."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002043-a"]
      },
      hints: [
        "Use the C4 method from C4.1 Tangents and derivatives: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "As $h\\to0$, the secant point approaches the tangent point.",
      solutionLatex: "\\text{secant gradient}\\to\\text{tangent gradient}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ],
      tags: [
        "C4",
        "C4.1",
        "computation",
        "C4.1-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C4.1-C: Fill the first-principles derivative of $x^2$.",
      promptLatex: "f(x)=x^2",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000020591",
            promptMarkdown: "Difference quotient.",
            acceptedLatex: ["\\frac{(x+h)^2-x^2}{h}"],
            hintMarkdown: "Substitute $f(x+h)$ and $f(x)$ into the difference quotient."
          },
          {
            id: "00000012-0000-4000-8000-000000020592",
            promptMarkdown: "Simplified quotient for $h\\ne0$.",
            acceptedLatex: ["2x+h"],
            hintMarkdown: "Expand and cancel before taking the limit."
          },
          {
            id: "00000012-0000-4000-8000-000000020593",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["2x"],
            hintMarkdown: "Now let $h\\to0$."
          }
        ]
      },
      hints: [
        "Use the C4 method from C4.1 Tangents and derivatives: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "$\\frac{(x+h)^2-x^2}{h}=2x+h$, so the limit is $2x$.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ],
      tags: [
        "C4",
        "C4.1",
        "computation",
        "C4.1-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.1-C: Type the tangent line to $f(x)=\\sqrt{x}$ at $x=16$.",
      promptLatex: "f(x)=\\sqrt{x},\\quad x=16",
      validation: {
        kind: "latex",
        acceptedLatex: ["y-4=\\frac{1}{8}(x-16)", "y=\\frac{1}{8}(x-16)+4"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.1 Tangents and derivatives: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "Rationalising the difference quotient gives gradient $1/8$ at the point $(16,4)$.",
      solutionLatex: "y-4=\\frac18(x-16)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ],
      tags: [
        "C4",
        "C4.1",
        "computation",
        "C4.1-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.2-H: Differentiate $y=(\\sin x+1)^7$.",
      promptLatex: "y=(\\sin x+1)^7",
      validation: {
        kind: "latex",
        acceptedLatex: ["7(\\sin x+1)^6\\cos x"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.2 Rules for differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "Use the chain rule with outside derivative $7u^6$ and inside derivative $\\cos x$.",
      solutionLatex: "7(\\sin x+1)^6\\cos x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ],
      tags: ["C4", "C4.2", "theorem", "C4.2-H", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C4.2-H: For $f(x)=x^3$, enter the tangent gradient at $x=5$.",
      promptLatex: "f(x)=x^3,\\quad x=5",
      validation: {
        kind: "numeric",
        expected: 75,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.2 Rules for differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "$f'(x)=3x^2$, so $f'(5)=75$.",
      solutionLatex: "75",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ],
      tags: ["C4", "C4.2", "theorem", "C4.2-H", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.2-H: Choose the correct product rule.",
      promptLatex: "(fg)'",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002053-a",
          label: "A",
          bodyMarkdown: "The product rule is $(fg)'=f'g+fg'$."
        },
        {
          id: "00000007-0000-4000-8000-000000002053-b",
          label: "B",
          bodyMarkdown: "The product rule is $(fg)'=f'g'$."
        },
        {
          id: "00000007-0000-4000-8000-000000002053-c",
          label: "C",
          bodyMarkdown: "The product rule is $(fg)'=f'+g'$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002053-a"]
      },
      hints: [
        "Use the C4 method from C4.2 Rules for differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Differentiate one factor at a time and add the two terms.",
      solutionLatex: "f'g+fg'",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ],
      tags: ["C4", "C4.2", "theorem", "C4.2-H", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.2-H: Fill the product and chain rule pieces for $f(x)=x(x^2-4)^{1/2}$.",
      promptLatex: "f(x)=x(x^2-4)^{1/2}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000020691",
            promptMarkdown: "First product-rule term.",
            acceptedLatex: ["(x^2-4)^{1/2}"],
            hintMarkdown: "Differentiate the first factor $x$ and leave the second."
          },
          {
            id: "00000012-0000-4000-8000-000000020692",
            promptMarkdown: "Second product-rule term.",
            acceptedLatex: ["x(x^2-4)^{-1/2}"],
            hintMarkdown:
              "Differentiate $(x^2-4)^{1/2}$ using the chain rule, then multiply by $x$."
          }
        ]
      },
      hints: [
        "Use the C4 method from C4.2 Rules for differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The product rule supplies one term from each factor, and the second term includes the chain-rule factor $2x$.",
      solutionLatex: "(x^2-4)^{1/2}+x^2(x^2-4)^{-1/2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ],
      tags: ["C4", "C4.2", "theorem", "C4.2-H", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.2-H: Type $\\frac{d}{dx}\\tan x$.",
      promptLatex: "\\frac{d}{dx}\\tan x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sec^2x", "\\sec^2 x"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.2 Rules for differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "Differentiate $\\tan x=\\sin x/\\cos x$ with the quotient rule.",
      solutionLatex: "\\sec^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ],
      tags: ["C4", "C4.2", "theorem", "C4.2-H", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.2-C: Differentiate $y=(\\sin x+1)^7$.",
      promptLatex: "y=(\\sin x+1)^7",
      validation: {
        kind: "latex",
        acceptedLatex: ["7(\\sin x+1)^6\\cos x"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.2 Rules for differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "Use the chain rule with outside derivative $7u^6$ and inside derivative $\\cos x$.",
      solutionLatex: "7(\\sin x+1)^6\\cos x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ],
      tags: [
        "C4",
        "C4.2",
        "computation",
        "C4.2-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C4.2-C: For $f(x)=x^3$, enter the tangent gradient at $x=5$.",
      promptLatex: "f(x)=x^3,\\quad x=5",
      validation: {
        kind: "numeric",
        expected: 75,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.2 Rules for differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "$f'(x)=3x^2$, so $f'(5)=75$.",
      solutionLatex: "75",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ],
      tags: [
        "C4",
        "C4.2",
        "computation",
        "C4.2-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.2-C: Choose the correct product rule.",
      promptLatex: "(fg)'",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002063-a",
          label: "A",
          bodyMarkdown: "The product rule is $(fg)'=f'g+fg'$."
        },
        {
          id: "00000007-0000-4000-8000-000000002063-b",
          label: "B",
          bodyMarkdown: "The product rule is $(fg)'=f'g'$."
        },
        {
          id: "00000007-0000-4000-8000-000000002063-c",
          label: "C",
          bodyMarkdown: "The product rule is $(fg)'=f'+g'$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002063-a"]
      },
      hints: [
        "Use the C4 method from C4.2 Rules for differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Differentiate one factor at a time and add the two terms.",
      solutionLatex: "f'g+fg'",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ],
      tags: [
        "C4",
        "C4.2",
        "computation",
        "C4.2-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.2-C: Fill the product and chain rule pieces for $f(x)=x(x^2-4)^{1/2}$.",
      promptLatex: "f(x)=x(x^2-4)^{1/2}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000020791",
            promptMarkdown: "First product-rule term.",
            acceptedLatex: ["(x^2-4)^{1/2}"],
            hintMarkdown: "Differentiate the first factor $x$ and leave the second."
          },
          {
            id: "00000012-0000-4000-8000-000000020792",
            promptMarkdown: "Second product-rule term.",
            acceptedLatex: ["x(x^2-4)^{-1/2}"],
            hintMarkdown:
              "Differentiate $(x^2-4)^{1/2}$ using the chain rule, then multiply by $x$."
          }
        ]
      },
      hints: [
        "Use the C4 method from C4.2 Rules for differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The product rule supplies one term from each factor, and the second term includes the chain-rule factor $2x$.",
      solutionLatex: "(x^2-4)^{1/2}+x^2(x^2-4)^{-1/2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ],
      tags: [
        "C4",
        "C4.2",
        "computation",
        "C4.2-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.2-C: Type $\\frac{d}{dx}\\tan x$.",
      promptLatex: "\\frac{d}{dx}\\tan x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sec^2x", "\\sec^2 x"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.2 Rules for differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "Differentiate $\\tan x=\\sin x/\\cos x$ with the quotient rule.",
      solutionLatex: "\\sec^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ],
      tags: [
        "C4",
        "C4.2",
        "computation",
        "C4.2-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000208",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C4.3-P: Type the standard limit used in the proof that $\\frac{d}{dx}\\sin x=\\cos x$.",
      promptLatex: "\\frac{d}{dx}\\sin x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim_{h\\to0}\\frac{\\sin h}{h}=1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.3 Proofs of differentiation rules: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The sine derivative proof combines this limit with the angle-sum formula.",
      solutionLatex: "\\lim_{h\\to0}\\frac{\\sin h}{h}=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ],
      tags: ["C4", "C4.3", "proof", "C4.3-P", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000208",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown: "C4.3-P: Enter the coefficient in $\\frac{d}{dx}x^5=5x^4$.",
      promptLatex: "\\frac{d}{dx}x^5",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.3 Proofs of differentiation rules: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "The power rule gives $\\frac{d}{dx}x^n=nx^{n-1}$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ],
      tags: ["C4", "C4.3", "proof", "C4.3-P", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000208",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C4.3-P: Choose the product-rule proof move.",
      promptLatex: "\\frac{(fg)(x+h)-(fg)(x)}{h}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002073-a",
          label: "A",
          bodyMarkdown:
            "Add and subtract $f(x)g(x+h)$ so the product difference splits into two derivative quotients."
        },
        {
          id: "00000007-0000-4000-8000-000000002073-b",
          label: "B",
          bodyMarkdown: "Cancel $f(x+h)$ with $f(x)$ before splitting."
        },
        {
          id: "00000007-0000-4000-8000-000000002073-c",
          label: "C",
          bodyMarkdown: "Assume $g(x+h)=g(x)$ before taking the limit."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002073-a"]
      },
      hints: [
        "Use the C4 method from C4.3 Proofs of differentiation rules: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The inserted middle term separates the change in $f$ from the change in $g$.",
      solutionLatex: "+f(x)g(x+h)-f(x)g(x+h)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ],
      tags: ["C4", "C4.3", "proof", "C4.3-P", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000209",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C4.3-H: Type the standard limit used in the proof that $\\frac{d}{dx}\\sin x=\\cos x$.",
      promptLatex: "\\frac{d}{dx}\\sin x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim_{h\\to0}\\frac{\\sin h}{h}=1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.3 Proofs of differentiation rules: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The sine derivative proof combines this limit with the angle-sum formula.",
      solutionLatex: "\\lim_{h\\to0}\\frac{\\sin h}{h}=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ],
      tags: ["C4", "C4.3", "theorem", "C4.3-H", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000209",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown: "C4.3-H: Enter the coefficient in $\\frac{d}{dx}x^5=5x^4$.",
      promptLatex: "\\frac{d}{dx}x^5",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.3 Proofs of differentiation rules: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "The power rule gives $\\frac{d}{dx}x^n=nx^{n-1}$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ],
      tags: ["C4", "C4.3", "theorem", "C4.3-H", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000209",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C4.3-H: Choose the product-rule proof move.",
      promptLatex: "\\frac{(fg)(x+h)-(fg)(x)}{h}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002083-a",
          label: "A",
          bodyMarkdown:
            "Add and subtract $f(x)g(x+h)$ so the product difference splits into two derivative quotients."
        },
        {
          id: "00000007-0000-4000-8000-000000002083-b",
          label: "B",
          bodyMarkdown: "Cancel $f(x+h)$ with $f(x)$ before splitting."
        },
        {
          id: "00000007-0000-4000-8000-000000002083-c",
          label: "C",
          bodyMarkdown: "Assume $g(x+h)=g(x)$ before taking the limit."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002083-a"]
      },
      hints: [
        "Use the C4 method from C4.3 Proofs of differentiation rules: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The inserted middle term separates the change in $f$ from the change in $g$.",
      solutionLatex: "+f(x)g(x+h)-f(x)g(x+h)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ],
      tags: ["C4", "C4.3", "theorem", "C4.3-H", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.4-T: Find $\\frac{dy}{dx}$ from $x^2+y^2=1$.",
      promptLatex: "x^2+y^2=1",
      validation: {
        kind: "latex",
        acceptedLatex: ["-\\frac{x}{y}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.4 Implicit differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Implicit differentiation gives $2x+2y\\frac{dy}{dx}=0$.",
      solutionLatex: "-\\frac{x}{y}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ],
      tags: [
        "C4",
        "C4.4",
        "definition",
        "C4.4-T",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C4.4-T: For $x^2+y^2=25$, enter $\\frac{dy}{dx}$ at $(3,4)$ as a decimal.",
      promptLatex: "\\frac{dy}{dx}=-\\frac{x}{y},\\quad (x,y)=(3,4)",
      validation: {
        kind: "numeric",
        expected: -0.75,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.4 Implicit differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "The derivative is $-x/y$, so at $(3,4)$ the slope is $-3/4$.",
      solutionLatex: "-\\frac34",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ],
      tags: [
        "C4",
        "C4.4",
        "definition",
        "C4.4-T",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.4-T: Choose the key implicit-differentiation rule.",
      promptLatex: "\\frac{d}{dx}g(y)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002093-a",
          label: "A",
          bodyMarkdown:
            "Every time a $y$ expression is differentiated with respect to $x$, the chain rule contributes $dy/dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000002093-b",
          label: "B",
          bodyMarkdown:
            "Treat $y$ as a constant when differentiating with respect to $x$."
        },
        {
          id: "00000007-0000-4000-8000-000000002093-c",
          label: "C",
          bodyMarkdown: "Differentiate $y^2$ as $2y$ with no chain-rule factor."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002093-a"]
      },
      hints: [
        "Use the C4 method from C4.4 Implicit differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Implicit differentiation treats $y$ as a function of $x$.",
      solutionLatex: "g'(y)\\frac{dy}{dx}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ],
      tags: [
        "C4",
        "C4.4",
        "definition",
        "C4.4-T",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.4-T: Fill the implicit differentiation steps for $x^2-xy+y^2=6$.",
      promptLatex: "x^2-xy+y^2=6",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000021091",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["2x-y-x\\frac{dy}{dx}+2y\\frac{dy}{dx}=0"],
            hintMarkdown: "Use the product rule on $xy$ and the chain rule on $y^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000021092",
            promptMarkdown: "Expression for $dy/dx$.",
            acceptedLatex: ["\\frac{y-2x}{2y-x}"],
            hintMarkdown: "Collect the $dy/dx$ terms and solve."
          }
        ]
      },
      hints: [
        "Use the C4 method from C4.4 Implicit differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The $dy/dx$ terms have coefficient $-x+2y$, and the remaining term is $2x-y$.",
      solutionLatex: "\\frac{dy}{dx}=\\frac{y-2x}{2y-x}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ],
      tags: [
        "C4",
        "C4.4",
        "definition",
        "C4.4-T",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.4-T: Type the tangent line to $x^3+y^3=3(x+y)$ at $(1,2)$.",
      promptLatex: "x^3+y^3=3(x+y),\\quad (1,2)",
      validation: {
        kind: "latex",
        acceptedLatex: ["y=2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.4 Implicit differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "Implicit differentiation gives slope $0$ at $(1,2)$, so the tangent is horizontal.",
      solutionLatex: "y=2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ],
      tags: [
        "C4",
        "C4.4",
        "definition",
        "C4.4-T",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.4-C: Find $\\frac{dy}{dx}$ from $x^2+y^2=1$.",
      promptLatex: "x^2+y^2=1",
      validation: {
        kind: "latex",
        acceptedLatex: ["-\\frac{x}{y}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.4 Implicit differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Implicit differentiation gives $2x+2y\\frac{dy}{dx}=0$.",
      solutionLatex: "-\\frac{x}{y}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ],
      tags: [
        "C4",
        "C4.4",
        "computation",
        "C4.4-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C4.4-C: For $x^2+y^2=25$, enter $\\frac{dy}{dx}$ at $(3,4)$ as a decimal.",
      promptLatex: "\\frac{dy}{dx}=-\\frac{x}{y},\\quad (x,y)=(3,4)",
      validation: {
        kind: "numeric",
        expected: -0.75,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.4 Implicit differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "The derivative is $-x/y$, so at $(3,4)$ the slope is $-3/4$.",
      solutionLatex: "-\\frac34",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ],
      tags: [
        "C4",
        "C4.4",
        "computation",
        "C4.4-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.4-C: Choose the key implicit-differentiation rule.",
      promptLatex: "\\frac{d}{dx}g(y)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002103-a",
          label: "A",
          bodyMarkdown:
            "Every time a $y$ expression is differentiated with respect to $x$, the chain rule contributes $dy/dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000002103-b",
          label: "B",
          bodyMarkdown:
            "Treat $y$ as a constant when differentiating with respect to $x$."
        },
        {
          id: "00000007-0000-4000-8000-000000002103-c",
          label: "C",
          bodyMarkdown: "Differentiate $y^2$ as $2y$ with no chain-rule factor."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002103-a"]
      },
      hints: [
        "Use the C4 method from C4.4 Implicit differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Implicit differentiation treats $y$ as a function of $x$.",
      solutionLatex: "g'(y)\\frac{dy}{dx}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ],
      tags: [
        "C4",
        "C4.4",
        "computation",
        "C4.4-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.4-C: Fill the implicit differentiation steps for $x^2-xy+y^2=6$.",
      promptLatex: "x^2-xy+y^2=6",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000021191",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["2x-y-x\\frac{dy}{dx}+2y\\frac{dy}{dx}=0"],
            hintMarkdown: "Use the product rule on $xy$ and the chain rule on $y^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000021192",
            promptMarkdown: "Expression for $dy/dx$.",
            acceptedLatex: ["\\frac{y-2x}{2y-x}"],
            hintMarkdown: "Collect the $dy/dx$ terms and solve."
          }
        ]
      },
      hints: [
        "Use the C4 method from C4.4 Implicit differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The $dy/dx$ terms have coefficient $-x+2y$, and the remaining term is $2x-y$.",
      solutionLatex: "\\frac{dy}{dx}=\\frac{y-2x}{2y-x}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ],
      tags: [
        "C4",
        "C4.4",
        "computation",
        "C4.4-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.4-C: Type the tangent line to $x^3+y^3=3(x+y)$ at $(1,2)$.",
      promptLatex: "x^3+y^3=3(x+y),\\quad (1,2)",
      validation: {
        kind: "latex",
        acceptedLatex: ["y=2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.4 Implicit differentiation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "Implicit differentiation gives slope $0$ at $(1,2)$, so the tangent is horizontal.",
      solutionLatex: "y=2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ],
      tags: [
        "C4",
        "C4.4",
        "computation",
        "C4.4-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C4.5-H: Type the theorem relating differentiability and continuity at $a$.",
      promptLatex: "\\text{differentiability and continuity}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "f\\text{ differentiable at }a\\Rightarrow f\\text{ continuous at }a"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.5 Differentiation, continuity and split functions: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Differentiability is stronger than continuity.",
      solutionLatex:
        "f\\text{ differentiable at }a\\Rightarrow f\\text{ continuous at }a",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ],
      tags: ["C4", "C4.5", "theorem", "C4.5-H", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C4.5-H: Enter 1 if $f(x)=|x|$ is differentiable at $0$, and 0 otherwise.",
      promptLatex: "f(x)=|x|,\\quad x=0",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.5 Differentiation, continuity and split functions: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The left and right difference-quotient limits are $-1$ and $1$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ],
      tags: ["C4", "C4.5", "theorem", "C4.5-H", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "C4.5-H: Choose the correct continuity/differentiability statement.",
      promptLatex: "|x|\\text{ at }0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002113-a",
          label: "A",
          bodyMarkdown:
            "Continuity at a point does not guarantee differentiability there."
        },
        {
          id: "00000007-0000-4000-8000-000000002113-b",
          label: "B",
          bodyMarkdown: "Every continuous function is differentiable."
        },
        {
          id: "00000007-0000-4000-8000-000000002113-c",
          label: "C",
          bodyMarkdown: "Every non-differentiable function is discontinuous."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002113-a"]
      },
      hints: [
        "Use the C4 method from C4.5 Differentiation, continuity and split functions: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "$|x|$ is the standard continuous-but-not-differentiable example.",
      solutionLatex: "\\text{continuous need not mean differentiable}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ],
      tags: ["C4", "C4.5", "theorem", "C4.5-H", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.5-H: Fill the split-function conditions for differentiability at $0$.",
      promptLatex: "f(x)=\\sin x\\ (x\\ge0),\\quad f(x)=x^2+bx+c\\ (x<0)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000021291",
            promptMarkdown: "Continuity condition.",
            acceptedLatex: ["c=0"],
            hintMarkdown: "First match the function values at the split point."
          },
          {
            id: "00000012-0000-4000-8000-000000021292",
            promptMarkdown: "Derivative matching condition.",
            acceptedLatex: ["b=1"],
            hintMarkdown:
              "Match the left derivative to the right derivative $\\cos0=1$."
          }
        ]
      },
      hints: [
        "Use the C4 method from C4.5 Differentiation, continuity and split functions: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "A differentiable split function must first be continuous, then have matching one-sided derivatives.",
      solutionLatex: "b=1,\\quad c=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ],
      tags: ["C4", "C4.5", "theorem", "C4.5-H", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C4.5-H: After continuity at $a$ is checked, type the derivative-matching condition for a split function.",
      promptLatex: "f(x)=p(x)\\ (x\\ge a),\\quad f(x)=q(x)\\ (x<a)",
      validation: {
        kind: "latex",
        acceptedLatex: ["p'(a)=q'(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.5 Differentiation, continuity and split functions: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "For differentiable pieces, matching one-sided derivatives at the join gives differentiability.",
      solutionLatex: "p'(a)=q'(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ],
      tags: ["C4", "C4.5", "theorem", "C4.5-H", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C4.5-C: Type the theorem relating differentiability and continuity at $a$.",
      promptLatex: "\\text{differentiability and continuity}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "f\\text{ differentiable at }a\\Rightarrow f\\text{ continuous at }a"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.5 Differentiation, continuity and split functions: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Differentiability is stronger than continuity.",
      solutionLatex:
        "f\\text{ differentiable at }a\\Rightarrow f\\text{ continuous at }a",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ],
      tags: [
        "C4",
        "C4.5",
        "computation",
        "C4.5-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C4.5-C: Enter 1 if $f(x)=|x|$ is differentiable at $0$, and 0 otherwise.",
      promptLatex: "f(x)=|x|,\\quad x=0",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.5 Differentiation, continuity and split functions: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The left and right difference-quotient limits are $-1$ and $1$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ],
      tags: [
        "C4",
        "C4.5",
        "computation",
        "C4.5-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "C4.5-C: Choose the correct continuity/differentiability statement.",
      promptLatex: "|x|\\text{ at }0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002123-a",
          label: "A",
          bodyMarkdown:
            "Continuity at a point does not guarantee differentiability there."
        },
        {
          id: "00000007-0000-4000-8000-000000002123-b",
          label: "B",
          bodyMarkdown: "Every continuous function is differentiable."
        },
        {
          id: "00000007-0000-4000-8000-000000002123-c",
          label: "C",
          bodyMarkdown: "Every non-differentiable function is discontinuous."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002123-a"]
      },
      hints: [
        "Use the C4 method from C4.5 Differentiation, continuity and split functions: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "$|x|$ is the standard continuous-but-not-differentiable example.",
      solutionLatex: "\\text{continuous need not mean differentiable}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ],
      tags: [
        "C4",
        "C4.5",
        "computation",
        "C4.5-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.5-C: Fill the split-function conditions for differentiability at $0$.",
      promptLatex: "f(x)=\\sin x\\ (x\\ge0),\\quad f(x)=x^2+bx+c\\ (x<0)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000021391",
            promptMarkdown: "Continuity condition.",
            acceptedLatex: ["c=0"],
            hintMarkdown: "First match the function values at the split point."
          },
          {
            id: "00000012-0000-4000-8000-000000021392",
            promptMarkdown: "Derivative matching condition.",
            acceptedLatex: ["b=1"],
            hintMarkdown:
              "Match the left derivative to the right derivative $\\cos0=1$."
          }
        ]
      },
      hints: [
        "Use the C4 method from C4.5 Differentiation, continuity and split functions: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "A differentiable split function must first be continuous, then have matching one-sided derivatives.",
      solutionLatex: "b=1,\\quad c=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ],
      tags: [
        "C4",
        "C4.5",
        "computation",
        "C4.5-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C4.5-C: After continuity at $a$ is checked, type the derivative-matching condition for a split function.",
      promptLatex: "f(x)=p(x)\\ (x\\ge a),\\quad f(x)=q(x)\\ (x<a)",
      validation: {
        kind: "latex",
        acceptedLatex: ["p'(a)=q'(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.5 Differentiation, continuity and split functions: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "For differentiable pieces, matching one-sided derivatives at the join gives differentiability.",
      solutionLatex: "p'(a)=q'(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ],
      tags: [
        "C4",
        "C4.5",
        "computation",
        "C4.5-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.6-T: Type the linear approximation to $f(x)$ near $x=a$.",
      promptLatex: "f(x)\\approx",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(a)+f'(a)(x-a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.6 Function approximation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "This is the tangent-line approximation to the graph near $a$.",
      solutionLatex: "f(a)+f'(a)(x-a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ],
      tags: [
        "C4",
        "C4.6",
        "definition",
        "C4.6-T",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C4.6-T: Enter the tangent-line approximation $3+\\frac{1}{6000}$ as a decimal.",
      promptLatex: "\\sqrt{9.001}\\approx3+\\frac{1}{6000}",
      validation: {
        kind: "numeric",
        expected: 3.0001666667,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.6 Function approximation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Using $f(x)=\\sqrt{x}$ at $a=9$ gives $3+(9.001-9)/6$.",
      solutionLatex: "3.0001666667",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ],
      tags: [
        "C4",
        "C4.6",
        "definition",
        "C4.6-T",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.6-T: Choose the reliable linear-approximation workflow.",
      promptLatex: "f(x)\\approx f(a)+f'(a)(x-a)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002133-a",
          label: "A",
          bodyMarkdown:
            "Choose a nearby input where $f(a)$ and $f'(a)$ are easy to compute, then use the tangent line."
        },
        {
          id: "00000007-0000-4000-8000-000000002133-b",
          label: "B",
          bodyMarkdown:
            "Always approximate by rounding the input and ignoring the derivative."
        },
        {
          id: "00000007-0000-4000-8000-000000002133-c",
          label: "C",
          bodyMarkdown:
            "Use a tangent line at the target input before knowing the exact value."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002133-a"]
      },
      hints: [
        "Use the C4 method from C4.6 Function approximation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The derivative adds first-order correction to the rough nearby value.",
      solutionLatex: "\\text{nearby clean input plus tangent line}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ],
      tags: [
        "C4",
        "C4.6",
        "definition",
        "C4.6-T",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.6-T: Fill the tangent approximation for $\\sqrt[3]{8.01}$ at $8$.",
      promptLatex: "\\sqrt[3]{8.01}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000021491",
            promptMarkdown: "Derivative value at $8$.",
            acceptedLatex: ["\\frac{1}{12}"],
            hintMarkdown: "For $f(x)=x^{1/3}$, evaluate $f'(8)$."
          },
          {
            id: "00000012-0000-4000-8000-000000021492",
            promptMarkdown: "Linear approximation.",
            acceptedLatex: ["2+\\frac{0.01}{12}"],
            hintMarkdown: "Use $f(8)+f'(8)(8.01-8)$."
          }
        ]
      },
      hints: [
        "Use the C4 method from C4.6 Function approximation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "$f(8)=2$ and $f'(8)=1/12$, so the correction is $0.01/12$.",
      solutionLatex: "2+\\frac{0.01}{12}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ],
      tags: [
        "C4",
        "C4.6",
        "definition",
        "C4.6-T",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.6-T: Type the point-gradient tangent-line equation at $x=a$.",
      promptLatex: "\\text{tangent at }a",
      validation: {
        kind: "latex",
        acceptedLatex: ["y-f(a)=f'(a)(x-a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.6 Function approximation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The tangent line is the linear model used for local approximation.",
      solutionLatex: "y-f(a)=f'(a)(x-a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ],
      tags: [
        "C4",
        "C4.6",
        "definition",
        "C4.6-T",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.6-C: Type the linear approximation to $f(x)$ near $x=a$.",
      promptLatex: "f(x)\\approx",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(a)+f'(a)(x-a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.6 Function approximation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "This is the tangent-line approximation to the graph near $a$.",
      solutionLatex: "f(a)+f'(a)(x-a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ],
      tags: [
        "C4",
        "C4.6",
        "computation",
        "C4.6-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C4.6-C: Enter the tangent-line approximation $3+\\frac{1}{6000}$ as a decimal.",
      promptLatex: "\\sqrt{9.001}\\approx3+\\frac{1}{6000}",
      validation: {
        kind: "numeric",
        expected: 3.0001666667,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.6 Function approximation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Using $f(x)=\\sqrt{x}$ at $a=9$ gives $3+(9.001-9)/6$.",
      solutionLatex: "3.0001666667",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ],
      tags: [
        "C4",
        "C4.6",
        "computation",
        "C4.6-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.6-C: Choose the reliable linear-approximation workflow.",
      promptLatex: "f(x)\\approx f(a)+f'(a)(x-a)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002143-a",
          label: "A",
          bodyMarkdown:
            "Choose a nearby input where $f(a)$ and $f'(a)$ are easy to compute, then use the tangent line."
        },
        {
          id: "00000007-0000-4000-8000-000000002143-b",
          label: "B",
          bodyMarkdown:
            "Always approximate by rounding the input and ignoring the derivative."
        },
        {
          id: "00000007-0000-4000-8000-000000002143-c",
          label: "C",
          bodyMarkdown:
            "Use a tangent line at the target input before knowing the exact value."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002143-a"]
      },
      hints: [
        "Use the C4 method from C4.6 Function approximation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The derivative adds first-order correction to the rough nearby value.",
      solutionLatex: "\\text{nearby clean input plus tangent line}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ],
      tags: [
        "C4",
        "C4.6",
        "computation",
        "C4.6-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.6-C: Fill the tangent approximation for $\\sqrt[3]{8.01}$ at $8$.",
      promptLatex: "\\sqrt[3]{8.01}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000021591",
            promptMarkdown: "Derivative value at $8$.",
            acceptedLatex: ["\\frac{1}{12}"],
            hintMarkdown: "For $f(x)=x^{1/3}$, evaluate $f'(8)$."
          },
          {
            id: "00000012-0000-4000-8000-000000021592",
            promptMarkdown: "Linear approximation.",
            acceptedLatex: ["2+\\frac{0.01}{12}"],
            hintMarkdown: "Use $f(8)+f'(8)(8.01-8)$."
          }
        ]
      },
      hints: [
        "Use the C4 method from C4.6 Function approximation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "$f(8)=2$ and $f'(8)=1/12$, so the correction is $0.01/12$.",
      solutionLatex: "2+\\frac{0.01}{12}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ],
      tags: [
        "C4",
        "C4.6",
        "computation",
        "C4.6-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.6-C: Type the point-gradient tangent-line equation at $x=a$.",
      promptLatex: "\\text{tangent at }a",
      validation: {
        kind: "latex",
        acceptedLatex: ["y-f(a)=f'(a)(x-a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.6 Function approximation: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The tangent line is the linear model used for local approximation.",
      solutionLatex: "y-f(a)=f'(a)(x-a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ],
      tags: [
        "C4",
        "C4.6",
        "computation",
        "C4.6-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000216",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C4.7-A: Type the chain-rule relation connecting $dV/dt$, $dV/dr$, and $dr/dt$.",
      promptLatex: "V=V(r),\\quad r=r(t)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{dV}{dt}=\\frac{dV}{dr}\\frac{dr}{dt}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.7 Rates of change: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Volume changes with time through the changing radius.",
      solutionLatex: "\\frac{dV}{dt}=\\frac{dV}{dr}\\frac{dr}{dt}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ],
      tags: [
        "C4",
        "C4.7",
        "application",
        "C4.7-A",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000216",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C4.7-A: For the balloon example, enter the coefficient of $\\pi$ in $\\frac{dV}{dt}$.",
      promptLatex: "V=\\frac43\\pi r^3,\\quad \\frac{dr}{dt}=6,\\quad r=20",
      validation: {
        kind: "numeric",
        expected: 9600,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.7 Rates of change: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "$\\frac{dV}{dt}=4\\pi r^2\\frac{dr}{dt}=4\\pi(20)^2(6)=9600\\pi$.",
      solutionLatex: "9600\\pi",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ],
      tags: [
        "C4",
        "C4.7",
        "application",
        "C4.7-A",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000216",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.7-A: Choose the correct related-rates workflow.",
      promptLatex: "\\text{related rates}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002153-a",
          label: "A",
          bodyMarkdown:
            "Define variables, write known rates, write the relation, differentiate with respect to time, then substitute."
        },
        {
          id: "00000007-0000-4000-8000-000000002153-b",
          label: "B",
          bodyMarkdown: "Substitute all numbers first, then differentiate constants."
        },
        {
          id: "00000007-0000-4000-8000-000000002153-c",
          label: "C",
          bodyMarkdown:
            "Differentiate with respect to the wrong variable and ignore units."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002153-a"]
      },
      hints: [
        "Use the C4 method from C4.7 Rates of change: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Substitution comes after differentiating the relation.",
      solutionLatex: "\\text{variables}\\to\\text{relation}\\to\\frac{d}{dt}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ],
      tags: [
        "C4",
        "C4.7",
        "application",
        "C4.7-A",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000216",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.7-A: Fill the moving-points related-rate calculation for $x=30$, $y=40$, $dx/dt=5$, $dy/dt=10$.",
      promptLatex: "s^2=x^2+y^2",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000021691",
            promptMarkdown: "Distance $s$ at the instant.",
            acceptedLatex: ["50"],
            hintMarkdown: "Use the $30$-$40$-$50$ triangle."
          },
          {
            id: "00000012-0000-4000-8000-000000021692",
            promptMarkdown: "Value of $ds/dt$.",
            acceptedLatex: ["11"],
            hintMarkdown: "Use $s\\frac{ds}{dt}=x\\frac{dx}{dt}+y\\frac{dy}{dt}$."
          }
        ]
      },
      hints: [
        "Use the C4 method from C4.7 Rates of change: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "$50\\frac{ds}{dt}=30(5)+40(10)$, so $ds/dt=11$.",
      solutionLatex: "\\frac{ds}{dt}=11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ],
      tags: [
        "C4",
        "C4.7",
        "application",
        "C4.7-A",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000216",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C4.7-A: For an equilateral triangle with side $a$ increasing at rate $r$, type $dA/dt$.",
      promptLatex: "A=\\frac{\\sqrt3}{4}a^2,\\quad \\frac{da}{dt}=r",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{\\sqrt3}{2}ar"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.7 Rates of change: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Differentiate $A=\\frac{\\sqrt3}{4}a^2$ with respect to time.",
      solutionLatex: "\\frac{\\sqrt3}{2}ar",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ],
      tags: [
        "C4",
        "C4.7",
        "application",
        "C4.7-A",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000217",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C4.7-C: Type the chain-rule relation connecting $dV/dt$, $dV/dr$, and $dr/dt$.",
      promptLatex: "V=V(r),\\quad r=r(t)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{dV}{dt}=\\frac{dV}{dr}\\frac{dr}{dt}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.7 Rates of change: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Volume changes with time through the changing radius.",
      solutionLatex: "\\frac{dV}{dt}=\\frac{dV}{dr}\\frac{dr}{dt}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ],
      tags: [
        "C4",
        "C4.7",
        "computation",
        "C4.7-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000217",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C4.7-C: For the balloon example, enter the coefficient of $\\pi$ in $\\frac{dV}{dt}$.",
      promptLatex: "V=\\frac43\\pi r^3,\\quad \\frac{dr}{dt}=6,\\quad r=20",
      validation: {
        kind: "numeric",
        expected: 9600,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.7 Rates of change: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "$\\frac{dV}{dt}=4\\pi r^2\\frac{dr}{dt}=4\\pi(20)^2(6)=9600\\pi$.",
      solutionLatex: "9600\\pi",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ],
      tags: [
        "C4",
        "C4.7",
        "computation",
        "C4.7-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000217",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.7-C: Choose the correct related-rates workflow.",
      promptLatex: "\\text{related rates}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002163-a",
          label: "A",
          bodyMarkdown:
            "Define variables, write known rates, write the relation, differentiate with respect to time, then substitute."
        },
        {
          id: "00000007-0000-4000-8000-000000002163-b",
          label: "B",
          bodyMarkdown: "Substitute all numbers first, then differentiate constants."
        },
        {
          id: "00000007-0000-4000-8000-000000002163-c",
          label: "C",
          bodyMarkdown:
            "Differentiate with respect to the wrong variable and ignore units."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002163-a"]
      },
      hints: [
        "Use the C4 method from C4.7 Rates of change: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Substitution comes after differentiating the relation.",
      solutionLatex: "\\text{variables}\\to\\text{relation}\\to\\frac{d}{dt}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ],
      tags: [
        "C4",
        "C4.7",
        "computation",
        "C4.7-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000217",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.7-C: Fill the moving-points related-rate calculation for $x=30$, $y=40$, $dx/dt=5$, $dy/dt=10$.",
      promptLatex: "s^2=x^2+y^2",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000021791",
            promptMarkdown: "Distance $s$ at the instant.",
            acceptedLatex: ["50"],
            hintMarkdown: "Use the $30$-$40$-$50$ triangle."
          },
          {
            id: "00000012-0000-4000-8000-000000021792",
            promptMarkdown: "Value of $ds/dt$.",
            acceptedLatex: ["11"],
            hintMarkdown: "Use $s\\frac{ds}{dt}=x\\frac{dx}{dt}+y\\frac{dy}{dt}$."
          }
        ]
      },
      hints: [
        "Use the C4 method from C4.7 Rates of change: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "$50\\frac{ds}{dt}=30(5)+40(10)$, so $ds/dt=11$.",
      solutionLatex: "\\frac{ds}{dt}=11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ],
      tags: [
        "C4",
        "C4.7",
        "computation",
        "C4.7-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000217",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C4.7-C: For an equilateral triangle with side $a$ increasing at rate $r$, type $dA/dt$.",
      promptLatex: "A=\\frac{\\sqrt3}{4}a^2,\\quad \\frac{da}{dt}=r",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{\\sqrt3}{2}ar"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.7 Rates of change: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Differentiate $A=\\frac{\\sqrt3}{4}a^2$ with respect to time.",
      solutionLatex: "\\frac{\\sqrt3}{2}ar",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ],
      tags: [
        "C4",
        "C4.7",
        "computation",
        "C4.7-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000218",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C4.8-D: Type the derivative conclusion at an interior differentiable local extremum $c$.",
      promptLatex: "\\text{interior differentiable local extremum}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f'(c)=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.8 Stationary points: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The tangent is horizontal at an interior differentiable local maximum or minimum.",
      solutionLatex: "f'(c)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ],
      tags: [
        "C4",
        "C4.8",
        "definition",
        "C4.8-D",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000218",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C4.8-D: Enter the number of stationary points from $f'(x)=20x^2(x+2)(x-3)$.",
      promptLatex: "f'(x)=20x^2(x+2)(x-3)",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.8 Stationary points: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "The zeros are $x=-2$, $x=0$, and $x=3$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ],
      tags: [
        "C4",
        "C4.8",
        "definition",
        "C4.8-D",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000218",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.8-D: Choose the correct stationary-point warning.",
      promptLatex: "f'(c)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002173-a",
          label: "A",
          bodyMarkdown:
            "$f'(c)=0$ is necessary for an interior differentiable local extremum, but it is not sufficient."
        },
        {
          id: "00000007-0000-4000-8000-000000002173-b",
          label: "B",
          bodyMarkdown: "Every stationary point is a local maximum or minimum."
        },
        {
          id: "00000007-0000-4000-8000-000000002173-c",
          label: "C",
          bodyMarkdown: "Local extrema can never occur where the derivative is zero."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002173-a"]
      },
      hints: [
        "Use the C4 method from C4.8 Stationary points: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "C4 finds candidates; later chapters classify them systematically.",
      solutionLatex: "\\text{necessary, not sufficient}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ],
      tags: [
        "C4",
        "C4.8",
        "definition",
        "C4.8-D",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000218",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C4.8-D: Fill the stationary-point calculation.",
      promptLatex: "f(x)=4x^5-5x^4-40x^3-2",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000021891",
            promptMarkdown: "Factored derivative.",
            acceptedLatex: ["20x^2(x+2)(x-3)"],
            hintMarkdown: "Differentiate and factor."
          },
          {
            id: "00000012-0000-4000-8000-000000021892",
            promptMarkdown: "Stationary $x$-values.",
            acceptedLatex: ["-2,0,3", "0,-2,3", "-2,3,0"],
            hintMarkdown: "Set each factor equal to zero."
          }
        ]
      },
      hints: [
        "Use the C4 method from C4.8 Stationary points: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "Stationary points are where the derivative exists and equals zero.",
      solutionLatex: "x=-2,0,3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ],
      tags: [
        "C4",
        "C4.8",
        "definition",
        "C4.8-D",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000218",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.8-D: Type the local-minimum inequality near $c$.",
      promptLatex: "\\text{local minimum at }c",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(c)\\le f(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.8 Stationary points: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "A local minimum is no larger than nearby function values.",
      solutionLatex: "f(c)\\le f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ],
      tags: [
        "C4",
        "C4.8",
        "definition",
        "C4.8-D",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000219",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C4.8-H: Type the derivative conclusion at an interior differentiable local extremum $c$.",
      promptLatex: "\\text{interior differentiable local extremum}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f'(c)=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.8 Stationary points: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The tangent is horizontal at an interior differentiable local maximum or minimum.",
      solutionLatex: "f'(c)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ],
      tags: ["C4", "C4.8", "theorem", "C4.8-H", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000219",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C4.8-H: Enter the number of stationary points from $f'(x)=20x^2(x+2)(x-3)$.",
      promptLatex: "f'(x)=20x^2(x+2)(x-3)",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.8 Stationary points: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "The zeros are $x=-2$, $x=0$, and $x=3$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ],
      tags: ["C4", "C4.8", "theorem", "C4.8-H", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000219",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C4.8-H: Choose the correct stationary-point warning.",
      promptLatex: "f'(c)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002183-a",
          label: "A",
          bodyMarkdown:
            "$f'(c)=0$ is necessary for an interior differentiable local extremum, but it is not sufficient."
        },
        {
          id: "00000007-0000-4000-8000-000000002183-b",
          label: "B",
          bodyMarkdown: "Every stationary point is a local maximum or minimum."
        },
        {
          id: "00000007-0000-4000-8000-000000002183-c",
          label: "C",
          bodyMarkdown: "Local extrema can never occur where the derivative is zero."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002183-a"]
      },
      hints: [
        "Use the C4 method from C4.8 Stationary points: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "C4 finds candidates; later chapters classify them systematically.",
      solutionLatex: "\\text{necessary, not sufficient}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ],
      tags: ["C4", "C4.8", "theorem", "C4.8-H", "exam-style", "authored-c4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000220",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C4.8-C: Type the derivative conclusion at an interior differentiable local extremum $c$.",
      promptLatex: "\\text{interior differentiable local extremum}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f'(c)=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.8 Stationary points: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The tangent is horizontal at an interior differentiable local maximum or minimum.",
      solutionLatex: "f'(c)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ],
      tags: [
        "C4",
        "C4.8",
        "computation",
        "C4.8-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000220",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C4.8-C: Enter the number of stationary points from $f'(x)=20x^2(x+2)(x-3)$.",
      promptLatex: "f'(x)=20x^2(x+2)(x-3)",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.8 Stationary points: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "The zeros are $x=-2$, $x=0$, and $x=3$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ],
      tags: [
        "C4",
        "C4.8",
        "computation",
        "C4.8-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000220",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.8-C: Choose the correct stationary-point warning.",
      promptLatex: "f'(c)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002193-a",
          label: "A",
          bodyMarkdown:
            "$f'(c)=0$ is necessary for an interior differentiable local extremum, but it is not sufficient."
        },
        {
          id: "00000007-0000-4000-8000-000000002193-b",
          label: "B",
          bodyMarkdown: "Every stationary point is a local maximum or minimum."
        },
        {
          id: "00000007-0000-4000-8000-000000002193-c",
          label: "C",
          bodyMarkdown: "Local extrema can never occur where the derivative is zero."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002193-a"]
      },
      hints: [
        "Use the C4 method from C4.8 Stationary points: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "C4 finds candidates; later chapters classify them systematically.",
      solutionLatex: "\\text{necessary, not sufficient}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ],
      tags: [
        "C4",
        "C4.8",
        "computation",
        "C4.8-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000220",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C4.8-C: Fill the stationary-point calculation.",
      promptLatex: "f(x)=4x^5-5x^4-40x^3-2",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000022091",
            promptMarkdown: "Factored derivative.",
            acceptedLatex: ["20x^2(x+2)(x-3)"],
            hintMarkdown: "Differentiate and factor."
          },
          {
            id: "00000012-0000-4000-8000-000000022092",
            promptMarkdown: "Stationary $x$-values.",
            acceptedLatex: ["-2,0,3", "0,-2,3", "-2,3,0"],
            hintMarkdown: "Set each factor equal to zero."
          }
        ]
      },
      hints: [
        "Use the C4 method from C4.8 Stationary points: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "Stationary points are where the derivative exists and equals zero.",
      solutionLatex: "x=-2,0,3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ],
      tags: [
        "C4",
        "C4.8",
        "computation",
        "C4.8-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000220",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C4.8-C: Type the local-minimum inequality near $c$.",
      promptLatex: "\\text{local minimum at }c",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(c)\\le f(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.8 Stationary points: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "A local minimum is no larger than nearby function values.",
      solutionLatex: "f(c)\\le f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ],
      tags: [
        "C4",
        "C4.8",
        "computation",
        "C4.8-C",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000221",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C4.9-A: Type a Maple-style command for $\\frac{d}{dx}(x^3e^{5x})$.",
      promptLatex: "\\frac{d}{dx}(x^3e^{5x})",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\texttt{diff}(x^3*exp(5*x),x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.9 Maple notes: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Use `diff(expression,x)` for a first derivative.",
      solutionLatex: "\\texttt{diff}(x^3*exp(5*x),x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ],
      tags: [
        "C4",
        "C4.9",
        "application",
        "C4.9-A",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000221",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C4.9-A: In Maple-style syntax, what derivative order does `x$2` request?",
      promptLatex: "\\texttt{diff}(f(x),x\\$2)",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.9 Maple notes: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "`x$2` requests the second derivative with respect to $x$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ],
      tags: [
        "C4",
        "C4.9",
        "application",
        "C4.9-A",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000221",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C4.9-A: Choose the correct Maple habit for C4.",
      promptLatex: "\\texttt{diff}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002203-a",
          label: "A",
          bodyMarkdown:
            "Use Maple output as a computational check, then still identify the derivative rule and simplify."
        },
        {
          id: "00000007-0000-4000-8000-000000002203-b",
          label: "B",
          bodyMarkdown: "Maple output replaces the need to understand the chain rule."
        },
        {
          id: "00000007-0000-4000-8000-000000002203-c",
          label: "C",
          bodyMarkdown: "Maple cannot compute higher derivatives."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002203-a"]
      },
      hints: [
        "Use the C4 method from C4.9 Maple notes: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The app remains local-first; symbolic commands support, but do not replace, reasoning.",
      solutionLatex: "\\text{check and interpret}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ],
      tags: [
        "C4",
        "C4.9",
        "application",
        "C4.9-A",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000222",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C4.P-Q: Type the C4 practice checklist.",
      promptLatex: "C4\\text{ checklist}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\text{definition}\\to\\text{rule}\\to\\text{context}\\to\\text{check}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C4 method from C4.P Problems for Chapter 4: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "C4 mixes first principles, derivative rules, and interpretation.",
      solutionLatex:
        "\\text{definition}\\to\\text{rule}\\to\\text{context}\\to\\text{check}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ],
      tags: [
        "C4",
        "C4.P",
        "computation",
        "C4.P-Q",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000222",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C4.P-Q: Enter 1 if differentiability at $a$ implies continuity at $a$, and 0 otherwise.",
      promptLatex: "f\\text{ differentiable at }a",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C4 method from C4.P Problems for Chapter 4: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown: "Differentiability implies continuity.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ],
      tags: [
        "C4",
        "C4.P",
        "computation",
        "C4.P-Q",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000222",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C4.P-Q: Choose the safest C4 exam habit.",
      promptLatex: "\\text{C4 method choice}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002213-a",
          label: "A",
          bodyMarkdown:
            "Use first principles only when requested; otherwise choose the relevant rule or interpretation workflow."
        },
        {
          id: "00000007-0000-4000-8000-000000002213-b",
          label: "B",
          bodyMarkdown:
            "Use first principles for every derivative even when a rule is available."
        },
        {
          id: "00000007-0000-4000-8000-000000002213-c",
          label: "C",
          bodyMarkdown: "Ignore units and domain once a derivative has been computed."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002213-a"]
      },
      hints: [
        "Use the C4 method from C4.P Problems for Chapter 4: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.",
        "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
      ],
      solutionMarkdown:
        "The required method depends on whether the question asks for proof, computation, tangent, rate, or approximation.",
      solutionLatex: "\\text{choose method before computing}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ],
      tags: [
        "C4",
        "C4.P",
        "computation",
        "C4.P-Q",
        "exam-style",
        "authored-c4-practice"
      ],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      title: "C4 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000002031",
        "00000007-0000-4000-8000-000000002032",
        "00000007-0000-4000-8000-000000002033",
        "00000007-0000-4000-8000-000000002034",
        "00000007-0000-4000-8000-000000002035",
        "00000007-0000-4000-8000-000000002041"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ],
      tags: ["C4", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "secant-tangent",
      title: "C4: Secant to Tangent Explorer",
      promptMarkdown:
        "Use the secant to tangent explorer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000036",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "implicit-differentiation",
      title: "C4: Implicit Differentiation Walk-through",
      promptMarkdown:
        "Use the implicit differentiation walk-through to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000037",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "limit-explorer",
      title: "C4: Limit Explorer",
      promptMarkdown:
        "Use the limit explorer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000038",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "proof-step-fill",
      title: "C4: Proof Step-Fill Trainer",
      promptMarkdown:
        "Use the proof step-fill trainer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000039",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "function-inequality-refresher",
      title: "C4: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000040",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "line-plane-explorer",
      title: "C4: Line and Plane Explorer",
      promptMarkdown:
        "Use the line and plane explorer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "mvt-optimization",
      title: "C4: MVT and Optimisation Explorer",
      promptMarkdown:
        "Use the mvt and optimisation explorer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "maple-sandbox",
      title: "C4: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000002031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002031",
      title: "C4.1-D C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002032",
      title: "C4.1-D C4 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002033",
      title: "C4.1-D C4 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002034",
      title: "C4.1-D C4 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002035",
      title: "C4.1-D C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002041",
      title: "C4.1-C C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002042",
      title: "C4.1-C C4 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002043",
      title: "C4.1-C C4 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002044",
      title: "C4.1-C C4 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002045",
      title: "C4.1-C C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002051",
      title: "C4.2-H C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002052",
      title: "C4.2-H C4 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002053",
      title: "C4.2-H C4 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002054",
      title: "C4.2-H C4 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002055",
      title: "C4.2-H C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002061",
      title: "C4.2-C C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002062",
      title: "C4.2-C C4 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002063",
      title: "C4.2-C C4 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002064",
      title: "C4.2-C C4 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002065",
      title: "C4.2-C C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002071",
      title: "C4.3-P C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002072",
      title: "C4.3-P C4 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002073",
      title: "C4.3-P C4 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002081",
      title: "C4.3-H C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002082",
      title: "C4.3-H C4 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002083",
      title: "C4.3-H C4 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002091",
      title: "C4.4-T C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002092",
      title: "C4.4-T C4 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002093",
      title: "C4.4-T C4 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002094",
      title: "C4.4-T C4 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002095",
      title: "C4.4-T C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002101",
      title: "C4.4-C C4 answer help",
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
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002102",
      title: "C4.4-C C4 answer help",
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
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002103",
      title: "C4.4-C C4 answer help",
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
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002104",
      title: "C4.4-C C4 answer help",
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
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002105",
      title: "C4.4-C C4 answer help",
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
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002111",
      title: "C4.5-H C4 answer help",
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
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002112",
      title: "C4.5-H C4 answer help",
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
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002113",
      title: "C4.5-H C4 answer help",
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
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002114",
      title: "C4.5-H C4 answer help",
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
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002115",
      title: "C4.5-H C4 answer help",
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
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002121",
      title: "C4.5-C C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002122",
      title: "C4.5-C C4 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002123",
      title: "C4.5-C C4 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002124",
      title: "C4.5-C C4 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002125",
      title: "C4.5-C C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002131",
      title: "C4.6-T C4 answer help",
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
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002132",
      title: "C4.6-T C4 answer help",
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
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002133",
      title: "C4.6-T C4 answer help",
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
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002134",
      title: "C4.6-T C4 answer help",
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
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002135",
      title: "C4.6-T C4 answer help",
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
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002141",
      title: "C4.6-C C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002142",
      title: "C4.6-C C4 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002143",
      title: "C4.6-C C4 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002144",
      title: "C4.6-C C4 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002145",
      title: "C4.6-C C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002151",
      title: "C4.7-A C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002152",
      title: "C4.7-A C4 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002153",
      title: "C4.7-A C4 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002154",
      title: "C4.7-A C4 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002155",
      title: "C4.7-A C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002161",
      title: "C4.7-C C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002162",
      title: "C4.7-C C4 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002163",
      title: "C4.7-C C4 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002164",
      title: "C4.7-C C4 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002165",
      title: "C4.7-C C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002171",
      title: "C4.8-D C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002172",
      title: "C4.8-D C4 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002173",
      title: "C4.8-D C4 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002174",
      title: "C4.8-D C4 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002175",
      title: "C4.8-D C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002181",
      title: "C4.8-H C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002182",
      title: "C4.8-H C4 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002183",
      title: "C4.8-H C4 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002191",
      title: "C4.8-C C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002192",
      title: "C4.8-C C4 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002193",
      title: "C4.8-C C4 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002194",
      title: "C4.8-C C4 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002195",
      title: "C4.8-C C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002201",
      title: "C4.9-A C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002202",
      title: "C4.9-A C4 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002203",
      title: "C4.9-A C4 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002211",
      title: "C4.P-Q C4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002212",
      title: "C4.P-Q C4 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002213",
      title: "C4.P-Q C4 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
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
    id: "00000008-0000-4000-8000-000000000011",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c4-boss",
    title: "C4 Boss Fight: Differentiable Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000011",
    questionIds: [
      "00000007-0000-4000-8000-000000002031",
      "00000007-0000-4000-8000-000000002032",
      "00000007-0000-4000-8000-000000002033",
      "00000007-0000-4000-8000-000000002035",
      "00000007-0000-4000-8000-000000002041",
      "00000007-0000-4000-8000-000000002042",
      "00000007-0000-4000-8000-000000002043",
      "00000007-0000-4000-8000-000000002045",
      "00000007-0000-4000-8000-000000002051",
      "00000007-0000-4000-8000-000000002052"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000012"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C4",
        note: "C4"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C4.1-D#204",
      code: "C4.1-D",
      chapterCode: "C4",
      sectionCode: "C4.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002031",
        "00000007-0000-4000-8000-000000002032",
        "00000007-0000-4000-8000-000000002033",
        "00000007-0000-4000-8000-000000002034",
        "00000007-0000-4000-8000-000000002035"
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
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002031",
        "00000007-0000-4000-8000-000000002032",
        "00000007-0000-4000-8000-000000002033",
        "00000007-0000-4000-8000-000000002035"
      ]
    },
    {
      leafKey: "C4.1-C#205",
      code: "C4.1-C",
      chapterCode: "C4",
      sectionCode: "C4.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002041",
        "00000007-0000-4000-8000-000000002042",
        "00000007-0000-4000-8000-000000002043",
        "00000007-0000-4000-8000-000000002044",
        "00000007-0000-4000-8000-000000002045"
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
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002041",
        "00000007-0000-4000-8000-000000002042",
        "00000007-0000-4000-8000-000000002043",
        "00000007-0000-4000-8000-000000002045"
      ]
    },
    {
      leafKey: "C4.2-H#206",
      code: "C4.2-H",
      chapterCode: "C4",
      sectionCode: "C4.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002051",
        "00000007-0000-4000-8000-000000002052",
        "00000007-0000-4000-8000-000000002053",
        "00000007-0000-4000-8000-000000002054",
        "00000007-0000-4000-8000-000000002055"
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
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002051",
        "00000007-0000-4000-8000-000000002052",
        "00000007-0000-4000-8000-000000002053",
        "00000007-0000-4000-8000-000000002055"
      ]
    },
    {
      leafKey: "C4.2-C#207",
      code: "C4.2-C",
      chapterCode: "C4",
      sectionCode: "C4.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002061",
        "00000007-0000-4000-8000-000000002062",
        "00000007-0000-4000-8000-000000002063",
        "00000007-0000-4000-8000-000000002064",
        "00000007-0000-4000-8000-000000002065"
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
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002061",
        "00000007-0000-4000-8000-000000002062",
        "00000007-0000-4000-8000-000000002063",
        "00000007-0000-4000-8000-000000002065"
      ]
    },
    {
      leafKey: "C4.3-P#208",
      code: "C4.3-P",
      chapterCode: "C4",
      sectionCode: "C4.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002071",
        "00000007-0000-4000-8000-000000002072",
        "00000007-0000-4000-8000-000000002073"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "secant-tangent",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002071",
        "00000007-0000-4000-8000-000000002072",
        "00000007-0000-4000-8000-000000002073"
      ]
    },
    {
      leafKey: "C4.3-H#209",
      code: "C4.3-H",
      chapterCode: "C4",
      sectionCode: "C4.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002081",
        "00000007-0000-4000-8000-000000002082",
        "00000007-0000-4000-8000-000000002083"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "secant-tangent",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002081",
        "00000007-0000-4000-8000-000000002082",
        "00000007-0000-4000-8000-000000002083"
      ]
    },
    {
      leafKey: "C4.4-T#210",
      code: "C4.4-T",
      chapterCode: "C4",
      sectionCode: "C4.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002091",
        "00000007-0000-4000-8000-000000002092",
        "00000007-0000-4000-8000-000000002093",
        "00000007-0000-4000-8000-000000002094",
        "00000007-0000-4000-8000-000000002095"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "implicit-differentiation",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002091",
        "00000007-0000-4000-8000-000000002092",
        "00000007-0000-4000-8000-000000002093",
        "00000007-0000-4000-8000-000000002095"
      ]
    },
    {
      leafKey: "C4.4-C#211",
      code: "C4.4-C",
      chapterCode: "C4",
      sectionCode: "C4.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002101",
        "00000007-0000-4000-8000-000000002102",
        "00000007-0000-4000-8000-000000002103",
        "00000007-0000-4000-8000-000000002104",
        "00000007-0000-4000-8000-000000002105"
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
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002101",
        "00000007-0000-4000-8000-000000002102",
        "00000007-0000-4000-8000-000000002103",
        "00000007-0000-4000-8000-000000002105"
      ]
    },
    {
      leafKey: "C4.5-H#212",
      code: "C4.5-H",
      chapterCode: "C4",
      sectionCode: "C4.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002111",
        "00000007-0000-4000-8000-000000002112",
        "00000007-0000-4000-8000-000000002113",
        "00000007-0000-4000-8000-000000002114",
        "00000007-0000-4000-8000-000000002115"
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
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002111",
        "00000007-0000-4000-8000-000000002112",
        "00000007-0000-4000-8000-000000002113",
        "00000007-0000-4000-8000-000000002115"
      ]
    },
    {
      leafKey: "C4.5-C#213",
      code: "C4.5-C",
      chapterCode: "C4",
      sectionCode: "C4.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002121",
        "00000007-0000-4000-8000-000000002122",
        "00000007-0000-4000-8000-000000002123",
        "00000007-0000-4000-8000-000000002124",
        "00000007-0000-4000-8000-000000002125"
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
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002121",
        "00000007-0000-4000-8000-000000002122",
        "00000007-0000-4000-8000-000000002123",
        "00000007-0000-4000-8000-000000002125"
      ]
    },
    {
      leafKey: "C4.6-T#214",
      code: "C4.6-T",
      chapterCode: "C4",
      sectionCode: "C4.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002131",
        "00000007-0000-4000-8000-000000002132",
        "00000007-0000-4000-8000-000000002133",
        "00000007-0000-4000-8000-000000002134",
        "00000007-0000-4000-8000-000000002135"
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
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002131",
        "00000007-0000-4000-8000-000000002132",
        "00000007-0000-4000-8000-000000002133",
        "00000007-0000-4000-8000-000000002135"
      ]
    },
    {
      leafKey: "C4.6-C#215",
      code: "C4.6-C",
      chapterCode: "C4",
      sectionCode: "C4.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002141",
        "00000007-0000-4000-8000-000000002142",
        "00000007-0000-4000-8000-000000002143",
        "00000007-0000-4000-8000-000000002144",
        "00000007-0000-4000-8000-000000002145"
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
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002141",
        "00000007-0000-4000-8000-000000002142",
        "00000007-0000-4000-8000-000000002143",
        "00000007-0000-4000-8000-000000002145"
      ]
    },
    {
      leafKey: "C4.7-A#216",
      code: "C4.7-A",
      chapterCode: "C4",
      sectionCode: "C4.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002151",
        "00000007-0000-4000-8000-000000002152",
        "00000007-0000-4000-8000-000000002153",
        "00000007-0000-4000-8000-000000002154",
        "00000007-0000-4000-8000-000000002155"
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
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002151",
        "00000007-0000-4000-8000-000000002152",
        "00000007-0000-4000-8000-000000002153",
        "00000007-0000-4000-8000-000000002155"
      ]
    },
    {
      leafKey: "C4.7-C#217",
      code: "C4.7-C",
      chapterCode: "C4",
      sectionCode: "C4.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002161",
        "00000007-0000-4000-8000-000000002162",
        "00000007-0000-4000-8000-000000002163",
        "00000007-0000-4000-8000-000000002164",
        "00000007-0000-4000-8000-000000002165"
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
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002161",
        "00000007-0000-4000-8000-000000002162",
        "00000007-0000-4000-8000-000000002163",
        "00000007-0000-4000-8000-000000002165"
      ]
    },
    {
      leafKey: "C4.8-D#218",
      code: "C4.8-D",
      chapterCode: "C4",
      sectionCode: "C4.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002171",
        "00000007-0000-4000-8000-000000002172",
        "00000007-0000-4000-8000-000000002173",
        "00000007-0000-4000-8000-000000002174",
        "00000007-0000-4000-8000-000000002175"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "mvt-optimization",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002171",
        "00000007-0000-4000-8000-000000002172",
        "00000007-0000-4000-8000-000000002173",
        "00000007-0000-4000-8000-000000002175"
      ]
    },
    {
      leafKey: "C4.8-H#219",
      code: "C4.8-H",
      chapterCode: "C4",
      sectionCode: "C4.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002181",
        "00000007-0000-4000-8000-000000002182",
        "00000007-0000-4000-8000-000000002183"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "secant-tangent",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002181",
        "00000007-0000-4000-8000-000000002182",
        "00000007-0000-4000-8000-000000002183"
      ]
    },
    {
      leafKey: "C4.8-C#220",
      code: "C4.8-C",
      chapterCode: "C4",
      sectionCode: "C4.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002191",
        "00000007-0000-4000-8000-000000002192",
        "00000007-0000-4000-8000-000000002193",
        "00000007-0000-4000-8000-000000002194",
        "00000007-0000-4000-8000-000000002195"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "mvt-optimization",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002191",
        "00000007-0000-4000-8000-000000002192",
        "00000007-0000-4000-8000-000000002193",
        "00000007-0000-4000-8000-000000002195"
      ]
    },
    {
      leafKey: "C4.9-A#221",
      code: "C4.9-A",
      chapterCode: "C4",
      sectionCode: "C4.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002201",
        "00000007-0000-4000-8000-000000002202",
        "00000007-0000-4000-8000-000000002203"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002201",
        "00000007-0000-4000-8000-000000002202",
        "00000007-0000-4000-8000-000000002203"
      ]
    },
    {
      leafKey: "C4.P-Q#222",
      code: "C4.P-Q",
      chapterCode: "C4",
      sectionCode: "C4.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002211",
        "00000007-0000-4000-8000-000000002212",
        "00000007-0000-4000-8000-000000002213"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002211",
        "00000007-0000-4000-8000-000000002212",
        "00000007-0000-4000-8000-000000002213"
      ]
    }
  ]
};
