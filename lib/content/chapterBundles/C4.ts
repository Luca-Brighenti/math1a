import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000009",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C4",
    strand: "calculus",
    title: "Differentiable Functions",
    order: 9,
    topicIds: ["00000002-0000-4000-8000-000000000009"],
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
    id: "00000002-0000-4000-8000-000000000009",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C4",
    strand: "calculus",
    course: "shared",
    title: "Differentiable Functions",
    summary:
      "gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. compute derivatives from first principles; interpret tangent slopes. constant, power, sum, product, quotient, and cha...",
    order: 9,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000008"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000197",
      "00000003-0000-4000-8000-000000000198",
      "00000003-0000-4000-8000-000000000199",
      "00000003-0000-4000-8000-000000000200",
      "00000003-0000-4000-8000-000000000201",
      "00000003-0000-4000-8000-000000000202",
      "00000003-0000-4000-8000-000000000203",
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
      "00000003-0000-4000-8000-000000000215"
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
  subLessons: [
    {
      id: "00000016-0000-4000-8000-000000000069",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.1",
      title: "Tangents and derivatives",
      summary:
        "gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability.",
      order: 1,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000197",
        "00000004-0000-4000-8000-000000000198"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000197",
        "00000005-0000-4000-8000-000000000198"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001961",
        "00000007-0000-4000-8000-000000001962",
        "00000007-0000-4000-8000-000000001963",
        "00000007-0000-4000-8000-000000001964",
        "00000007-0000-4000-8000-000000001965",
        "00000007-0000-4000-8000-000000001971",
        "00000007-0000-4000-8000-000000001972",
        "00000007-0000-4000-8000-000000001973",
        "00000007-0000-4000-8000-000000001974",
        "00000007-0000-4000-8000-000000001975"
      ],
      quickCheckCount: 10
    },
    {
      id: "00000016-0000-4000-8000-000000000070",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.2",
      title: "Rules for differentiation",
      summary: "constant, power, sum, product, quotient, and chain rules.",
      order: 2,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000199",
        "00000004-0000-4000-8000-000000000200"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000199",
        "00000005-0000-4000-8000-000000000200"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001981",
        "00000007-0000-4000-8000-000000001982",
        "00000007-0000-4000-8000-000000001983",
        "00000007-0000-4000-8000-000000001984",
        "00000007-0000-4000-8000-000000001985",
        "00000007-0000-4000-8000-000000001991",
        "00000007-0000-4000-8000-000000001992",
        "00000007-0000-4000-8000-000000001993",
        "00000007-0000-4000-8000-000000001994",
        "00000007-0000-4000-8000-000000001995"
      ],
      quickCheckCount: 10
    },
    {
      id: "00000016-0000-4000-8000-000000000071",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.3",
      title: "Proofs of differentiation rules",
      summary:
        "proofs of results in Section 4.2; derivations of rules from the derivative definition.",
      order: 3,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000201",
        "00000004-0000-4000-8000-000000000202"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000201",
        "00000005-0000-4000-8000-000000000202"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002001",
        "00000007-0000-4000-8000-000000002002",
        "00000007-0000-4000-8000-000000002003",
        "00000007-0000-4000-8000-000000002011",
        "00000007-0000-4000-8000-000000002012",
        "00000007-0000-4000-8000-000000002013"
      ],
      quickCheckCount: 6
    },
    {
      id: "00000016-0000-4000-8000-000000000072",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.4",
      title: "Implicit differentiation",
      summary: "differentiating implicitly defined relations.",
      order: 4,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000203",
        "00000004-0000-4000-8000-000000000204"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000203",
        "00000005-0000-4000-8000-000000000204"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002021",
        "00000007-0000-4000-8000-000000002022",
        "00000007-0000-4000-8000-000000002023",
        "00000007-0000-4000-8000-000000002024",
        "00000007-0000-4000-8000-000000002025",
        "00000007-0000-4000-8000-000000002031",
        "00000007-0000-4000-8000-000000002032",
        "00000007-0000-4000-8000-000000002033",
        "00000007-0000-4000-8000-000000002034",
        "00000007-0000-4000-8000-000000002035"
      ],
      quickCheckCount: 10
    },
    {
      id: "00000016-0000-4000-8000-000000000073",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.5",
      title: "Differentiation, continuity and split functions",
      summary:
        "differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation.",
      order: 5,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000205",
        "00000004-0000-4000-8000-000000000206"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000205",
        "00000005-0000-4000-8000-000000000206"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002041",
        "00000007-0000-4000-8000-000000002042",
        "00000007-0000-4000-8000-000000002043",
        "00000007-0000-4000-8000-000000002044",
        "00000007-0000-4000-8000-000000002045",
        "00000007-0000-4000-8000-000000002051",
        "00000007-0000-4000-8000-000000002052",
        "00000007-0000-4000-8000-000000002053",
        "00000007-0000-4000-8000-000000002054",
        "00000007-0000-4000-8000-000000002055"
      ],
      quickCheckCount: 10
    },
    {
      id: "00000016-0000-4000-8000-000000000074",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.6",
      title: "Function approximation",
      summary:
        "derivatives and function approximation; linear approximation and local tangent-line approximation.",
      order: 6,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000207",
        "00000004-0000-4000-8000-000000000208"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000207",
        "00000005-0000-4000-8000-000000000208"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002061",
        "00000007-0000-4000-8000-000000002062",
        "00000007-0000-4000-8000-000000002063",
        "00000007-0000-4000-8000-000000002064",
        "00000007-0000-4000-8000-000000002065",
        "00000007-0000-4000-8000-000000002071",
        "00000007-0000-4000-8000-000000002072",
        "00000007-0000-4000-8000-000000002073",
        "00000007-0000-4000-8000-000000002074",
        "00000007-0000-4000-8000-000000002075"
      ],
      quickCheckCount: 10
    },
    {
      id: "00000016-0000-4000-8000-000000000075",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.7",
      title: "Rates of change",
      summary:
        "derivatives and rates of change, including related-rate style interpretations.",
      order: 7,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000209",
        "00000004-0000-4000-8000-000000000210"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000209",
        "00000005-0000-4000-8000-000000000210"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002081",
        "00000007-0000-4000-8000-000000002082",
        "00000007-0000-4000-8000-000000002083",
        "00000007-0000-4000-8000-000000002084",
        "00000007-0000-4000-8000-000000002085",
        "00000007-0000-4000-8000-000000002091",
        "00000007-0000-4000-8000-000000002092",
        "00000007-0000-4000-8000-000000002093",
        "00000007-0000-4000-8000-000000002094",
        "00000007-0000-4000-8000-000000002095"
      ],
      quickCheckCount: 10
    },
    {
      id: "00000016-0000-4000-8000-000000000076",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.8",
      title: "Stationary points",
      summary:
        "local maximum, local minimum and stationary points; critical point where introduced.",
      order: 8,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000211",
        "00000004-0000-4000-8000-000000000212",
        "00000004-0000-4000-8000-000000000213"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000211",
        "00000005-0000-4000-8000-000000000212",
        "00000005-0000-4000-8000-000000000213"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002101",
        "00000007-0000-4000-8000-000000002102",
        "00000007-0000-4000-8000-000000002103",
        "00000007-0000-4000-8000-000000002104",
        "00000007-0000-4000-8000-000000002105",
        "00000007-0000-4000-8000-000000002111",
        "00000007-0000-4000-8000-000000002112",
        "00000007-0000-4000-8000-000000002113",
        "00000007-0000-4000-8000-000000002121",
        "00000007-0000-4000-8000-000000002122",
        "00000007-0000-4000-8000-000000002123",
        "00000007-0000-4000-8000-000000002124",
        "00000007-0000-4000-8000-000000002125"
      ],
      quickCheckCount: 13
    },
    {
      id: "00000016-0000-4000-8000-000000000077",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.9",
      title: "Maple notes",
      summary:
        "Maple derivative syntax, implicit differentiation, and plotting derivatives.",
      order: 9,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000214"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000214"],
      questionIds: [
        "00000007-0000-4000-8000-000000002131",
        "00000007-0000-4000-8000-000000002132",
        "00000007-0000-4000-8000-000000002133"
      ],
      quickCheckCount: 3
    },
    {
      id: "00000016-0000-4000-8000-000000000078",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.P",
      title: "Problems for Chapter 4",
      summary:
        "derivatives, rules, implicit differentiation, split functions, approximations, rates, stationary points, Maple.",
      order: 10,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000215"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000215"],
      questionIds: [
        "00000007-0000-4000-8000-000000002141",
        "00000007-0000-4000-8000-000000002142",
        "00000007-0000-4000-8000-000000002143"
      ],
      quickCheckCount: 3
    }
  ],
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000197",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.1-D",
      title: "Definitions: gradients of tangents and derivatives",
      order: 197,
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
        "00000007-0000-4000-8000-000000001961",
        "00000007-0000-4000-8000-000000001962",
        "00000007-0000-4000-8000-000000001963",
        "00000007-0000-4000-8000-000000001964",
        "00000007-0000-4000-8000-000000001965"
      ],
      lessonMarkdown:
        "What this means:\nA derivative is not just a slope.\n\nIt is like a speedometer for a curve: it reads how fast the output is changing at one exact instant.\n\nYou build it by shrinking a secant line until it skims the curve at one point.\n\n$$f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}.$$\n\nThat limiting gradient is the tangent line — the speed read-out at that instant.\n\nIn a Maple-style terminal, fire the radar gun with `diff(f(x), x)`, where the second argument names the variable whose change you are tracking.\n\nEngineers use these instantaneous rates to find velocities and how fast quantities are changing right now.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000198",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.1-C",
      title: "Worked examples: compute derivatives from first principles",
      order: 198,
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
        "00000007-0000-4000-8000-000000001971",
        "00000007-0000-4000-8000-000000001972",
        "00000007-0000-4000-8000-000000001973",
        "00000007-0000-4000-8000-000000001974",
        "00000007-0000-4000-8000-000000001975"
      ],
      lessonMarkdown:
        "What this means:\nA first-principles tangent problem has two targets: the derivative value and the tangent equation. Once the derivative at $a$ is known, use\n\n$$y-f(a)=f'(a)(x-a).$$\n\nRoot expressions often need rationalisation before the limit can be evaluated.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000199",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.2-H",
      title:
        "Theorems/formula family: constant, power, sum, product, quotient, and chain rules",
      order: 199,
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
        "00000007-0000-4000-8000-000000001981",
        "00000007-0000-4000-8000-000000001982",
        "00000007-0000-4000-8000-000000001983",
        "00000007-0000-4000-8000-000000001984",
        "00000007-0000-4000-8000-000000001985"
      ],
      lessonMarkdown:
        "What this means:\nThe differentiation rules replace slow first-principles work with fast machinery.\n\nThe star of the chapter is the chain rule, and it is just nested transmission gears.\n\nIf gear A turns 3 times as fast as gear B, and gear B turns 2 times as fast as gear C, then gear A turns 6 times as fast as gear C.\n\nYou simply multiply the independent gear ratios — the derivatives — together from the outside in.\n\n$$(f\\circ g)'(x)=f'(g(x))\\,g'(x).$$\n\nIn a Maple-style terminal, nest every bracket carefully and put an explicit `*` between each derivative layer so the parser never mis-reads the chain.\n\nThe same multiply-the-rates idea works for any function built from layers of functions.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000200",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.2-C",
      title:
        "Worked examples: differentiate algebraic, trig, composite, product, and quotient expressions",
      order: 200,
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
        "00000007-0000-4000-8000-000000001991",
        "00000007-0000-4000-8000-000000001992",
        "00000007-0000-4000-8000-000000001993",
        "00000007-0000-4000-8000-000000001994",
        "00000007-0000-4000-8000-000000001995"
      ],
      lessonMarkdown:
        "What this means:\nMixed derivative computations usually require choosing the outer structure first. Products need the product rule, quotients need the quotient rule, and powers of composite expressions need the chain rule. Write the rule before simplifying so signs and factors are visible.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.3-P",
      title: "Proof topic: proofs of results in Section 4",
      order: 201,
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
        "00000007-0000-4000-8000-000000002001",
        "00000007-0000-4000-8000-000000002002",
        "00000007-0000-4000-8000-000000002003"
      ],
      lessonMarkdown:
        "What this means:\nThe differentiation rules are not magic — each one is a certified gear ratio you can prove from the difference quotient.\n\nThe product-rule proof adds and subtracts the same middle term to split one tangled quotient into two clean ones.\n\nThe chain-rule proof shows that nested gears genuinely multiply their rates.\n\n$$(f\\circ g)'(x)=f'(g(x))\\,g'(x).$$\n\nOnce a rule is proven, you can trust the gear ratio and stop returning to first principles every time.\n\nIn a Maple-style terminal, nest the brackets exactly and keep an explicit `*` between layers so a proof step never collapses on a parser error.\n\nThis is the same trust engineers place in a gearbox spec sheet once each stage has been bench-tested.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.3-H",
      title:
        "Theorem/proposition family: derivative of sin x from first principles and rational-power derivative rules whe...",
      order: 202,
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
        "00000007-0000-4000-8000-000000002011",
        "00000007-0000-4000-8000-000000002012",
        "00000007-0000-4000-8000-000000002013"
      ],
      lessonMarkdown:
        "What this means:\nThe notes prove $\\frac{d}{dx}\\sin x=\\cos x$ using the angle-sum identity and the standard limit\n\n$$\\lim_{h\\to0}\\frac{\\sin h}{h}=1.$$\n\nThey also extend the power rule to rational exponents by implicit differentiation: if $y=x^q$, raise both sides to an integer power and differentiate.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.4-T",
      title: "Topic: differentiating implicitly defined relations",
      order: 203,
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
        "00000007-0000-4000-8000-000000002021",
        "00000007-0000-4000-8000-000000002022",
        "00000007-0000-4000-8000-000000002023",
        "00000007-0000-4000-8000-000000002024",
        "00000007-0000-4000-8000-000000002025"
      ],
      lessonMarkdown:
        "What this means:\nSometimes you cannot cleanly isolate $y$ on one side of an equation.\n\nThe variables are welded together like an engine piston rod and a crankshaft.\n\nImplicit differentiation lets you analyse the system while it is still locked together.\n\nPush the $x$ variable and the $y$ variable is physically forced to react.\n\n$$\\frac{d}{dx}g(y)=g'(y)\\,\\frac{dy}{dx}.$$\n\nEvery $y$-term picks up that extra $\\frac{dy}{dx}$ factor from the chain rule, then you collect and solve.\n\nIn a Maple-style terminal, write the dependent variable as `y(x)`, never bare `y`, so the engine knows it is a moving part and not a static constant.\n\nThis is exactly what you need for curves like circles and ellipses that you cannot rearrange into $y=\\dots$ form.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.4-C",
      title: "Worked examples: find dy/dx from implicit equations",
      order: 204,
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
        "00000007-0000-4000-8000-000000002031",
        "00000007-0000-4000-8000-000000002032",
        "00000007-0000-4000-8000-000000002033",
        "00000007-0000-4000-8000-000000002034",
        "00000007-0000-4000-8000-000000002035"
      ],
      lessonMarkdown:
        "What this means:\nFor a tangent to an implicit curve, first differentiate the relation, then substitute the point to find the gradient. The point must lie on the curve. Once the gradient is known, use the point-gradient line equation.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.5-H",
      title: "Theorem/corollary family: differentiability implies continuity",
      order: 205,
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
        "00000007-0000-4000-8000-000000002041",
        "00000007-0000-4000-8000-000000002042",
        "00000007-0000-4000-8000-000000002043",
        "00000007-0000-4000-8000-000000002044",
        "00000007-0000-4000-8000-000000002045"
      ],
      lessonMarkdown:
        "What this means:\nDifferentiability is all about smoothness — a function has to be perfectly smooth at a point to be differentiable there.\n\nThe radar gun only works on a clean, flowing hull.\n\nA sharp jagged corner or a sudden fracture instantly breaks the reading.\n\n$$f\\text{ differentiable at }a\\ \\Rightarrow\\ f\\text{ continuous at }a.$$\n\nSo a break in the curve guarantees a break in the derivative — but a smooth-looking corner like the graph of the absolute value can still be non-differentiable.\n\nIn a Maple-style terminal, probe the joint with `diff(f(x), x)` and watch for an undefined crash at the corner.\n\nSo corners and jumps tell you exactly where a derivative is not allowed to exist.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000206",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.5-C",
      title:
        "Worked examples: test differentiability and continuity of piecewise/split functions",
      order: 206,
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
        "00000007-0000-4000-8000-000000002051",
        "00000007-0000-4000-8000-000000002052",
        "00000007-0000-4000-8000-000000002053",
        "00000007-0000-4000-8000-000000002054",
        "00000007-0000-4000-8000-000000002055"
      ],
      lessonMarkdown:
        "What this means:\nAt a split point, first force continuity, then compare left and right difference quotients. If the pieces are differentiable around the join and the function is continuous there, it is enough to match the one-sided derivatives.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000207",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.6-T",
      title: "Topic: derivatives and function approximation",
      order: 207,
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
        "00000007-0000-4000-8000-000000002061",
        "00000007-0000-4000-8000-000000002062",
        "00000007-0000-4000-8000-000000002063",
        "00000007-0000-4000-8000-000000002064",
        "00000007-0000-4000-8000-000000002065"
      ],
      lessonMarkdown:
        "What this means:\nLinear approximation is just zooming in on a curved structural hull until it looks perfectly flat.\n\nOnce a tiny patch of curve looks like a straight line, you can run cheap, fast linear calculations instead of heavy calculus.\n\n$$f(x)\\approx f(a)+f'(a)(x-a).$$\n\nThe tangent line at $a$ is that flat patch, accurate as long as $x$ stays close to $a$.\n\nYou only need one easy anchor point — $f(a)$ and $f'(a)$ — to estimate nearby values.\n\nIn a Maple-style terminal, get the slope of the flat patch with `diff(f(x), x)` evaluated at the anchor.\n\nThis is how calculators and quick mental estimates turn a hard function into one easy multiply-and-add.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000208",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.6-C",
      title: "Worked examples: approximate function values using derivatives",
      order: 208,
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
        "00000007-0000-4000-8000-000000002071",
        "00000007-0000-4000-8000-000000002072",
        "00000007-0000-4000-8000-000000002073",
        "00000007-0000-4000-8000-000000002074",
        "00000007-0000-4000-8000-000000002075"
      ],
      lessonMarkdown:
        "What this means:\nFor approximation questions, choose the nearby clean input first. Then compute the tangent line once and substitute the nearby target value. The method is more accurate than using the function value alone because it includes the first-order rate of change.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000209",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.7-A",
      title:
        "Application: derivatives and rates of change, including related-rate style interpretations",
      order: 209,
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
        "00000007-0000-4000-8000-000000002081",
        "00000007-0000-4000-8000-000000002082",
        "00000007-0000-4000-8000-000000002083",
        "00000007-0000-4000-8000-000000002084",
        "00000007-0000-4000-8000-000000002085"
      ],
      lessonMarkdown:
        "What this means:\nA derivative taken with respect to time is a rate of change — how fast a quantity is moving right now.\n\nRelated-rates problems are locked mechanisms running in real time.\n\nWhen one welded variable moves, the chain rule transmits its rate straight into the others.\n\n$$\\frac{dV}{dt}=\\frac{dV}{dr}\\,\\frac{dr}{dt}.$$\n\nThe reliable setup is variables, known rates, target rate, relation equation, then differentiate with respect to time.\n\nIn a Maple-style terminal, declare every dependent quantity as a function like `r(t)` so the engine threads the time-rate through correctly.\n\nEngineers run this to track fluid flooding into a conical tank reservoir and to follow the kinematics of a moving crankshaft.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000210",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.7-C",
      title:
        "Worked examples: translate physical/geometric rate statements into derivative equations",
      order: 210,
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
        "00000007-0000-4000-8000-000000002091",
        "00000007-0000-4000-8000-000000002092",
        "00000007-0000-4000-8000-000000002093",
        "00000007-0000-4000-8000-000000002094",
        "00000007-0000-4000-8000-000000002095"
      ],
      lessonMarkdown:
        "What this means:\nA related-rates solution translates the geometry or physics into an equation before differentiating. For moving points on axes, the distance relation is usually\n\n$$x^2+y^2=s^2.$$\n\nDifferentiate with respect to time and only then substitute the instant values.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.8-D",
      title: "Definitions: local maximum, local minimum and stationary points",
      order: 211,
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
        "00000007-0000-4000-8000-000000002101",
        "00000007-0000-4000-8000-000000002102",
        "00000007-0000-4000-8000-000000002103",
        "00000007-0000-4000-8000-000000002104",
        "00000007-0000-4000-8000-000000002105"
      ],
      lessonMarkdown:
        "What this means:\nA stationary point is an orbital apogee.\n\nIt is the exact microsecond a rocket hits its absolute peak altitude.\n\nAt that instant the vertical velocity registers as exactly zero, just before it begins to fall.\n\n$$f'(c)=0.$$\n\nA zero derivative marks every stationary point — though not every stationary point is a true maximum or minimum.\n\nIn a Maple-style terminal, find them by combining the solver and the derivative: `solve(diff(f(x), x) = 0, x)`.\n\nThese zero-slope points are where quantities reach their biggest or smallest values, which is the heart of every optimisation problem.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.8-H",
      title:
        "Theorem/formula family: derivative-zero necessary condition for interior extrema",
      order: 212,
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
        "00000007-0000-4000-8000-000000002111",
        "00000007-0000-4000-8000-000000002112",
        "00000007-0000-4000-8000-000000002113"
      ],
      lessonMarkdown:
        "What this means:\nThe derivative-zero condition is necessary, not sufficient. It only applies to interior points where the derivative exists. It gives candidates for local extrema, but later tools are needed to classify them.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.8-C",
      title:
        "Worked examples: find and classify stationary points at an introductory level",
      order: 213,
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
        "00000007-0000-4000-8000-000000002121",
        "00000007-0000-4000-8000-000000002122",
        "00000007-0000-4000-8000-000000002123",
        "00000007-0000-4000-8000-000000002124",
        "00000007-0000-4000-8000-000000002125"
      ],
      lessonMarkdown:
        "What this means:\nTo find stationary points, differentiate and solve $f'(x)=0$. In C4, classification is introductory: you can identify the stationary values, but the systematic max/min tests are developed in the next chapter.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.9-A",
      title:
        "Application: Maple derivative syntax, implicit differentiation, and plotting derivatives",
      order: 214,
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
        "00000007-0000-4000-8000-000000002131",
        "00000007-0000-4000-8000-000000002132",
        "00000007-0000-4000-8000-000000002133"
      ],
      lessonMarkdown:
        "What this means:\nReal velocity analysis demands absolute terminal precision.\n\nThe Maple engine is a master diagnostic console — it executes exactly what you type.\n\nEvery derivative command must name the variable whose change you are tracking.\n\n$$\\texttt{diff}(f(x),\\ x)\\ \\Rightarrow\\ \\text{the rate of }f\\text{ in }x.$$\n\nA second derivative just chains another call — `diff(f(x), x, x)`.\n\nDeclare dependent variables as `y(x)` so implicit links survive, and chain `diff` calls without dropping a bracket.\n\nSet up the derivative rule by hand first, then let the console verify the result.\n\nSetting up the rule by hand first, then checking with the console, is what keeps your work free of slips.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C4.P-Q",
      title:
        "Practice categories: derivatives, rules, implicit differentiation, split functions, approximations, ra...",
      order: 215,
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
        "00000007-0000-4000-8000-000000002141",
        "00000007-0000-4000-8000-000000002142",
        "00000007-0000-4000-8000-000000002143"
      ],
      lessonMarkdown:
        "What this means:\nReal velocity analysis never tests one derivative in isolation.\n\nChapter 4 practice is the master diagnostic console for the whole system.\n\nYou chain `diff` commands, implicitly link welded variables, and solve for zero-velocity apogees in one flow.\n\n$$\\text{definition}\\to\\text{rule}\\to\\text{context}\\to\\text{check}.$$\n\nUse first principles when asked, otherwise pick the rule, read the result in context, and check continuity, domain, and units.\n\nKeep terminal entries exact — `diff(f(x), x)`, dependent variables as `y(x)`, and stationary points from `solve(diff(f(x), x) = 0, x)`.\n\nThis is how an engineer signs off the full velocity and stability analysis of a design.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000197",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      inventoryCode: "C4.1-D",
      kind: "definition",
      title: "C4.1 Tangents, Difference Quotients, and Derivatives",
      bodyMarkdown:
        "What this means:\nA derivative is not just a slope.\n\nIt is like a speedometer for a curve: it reads how fast the output is changing at one exact instant.\n\nYou build it by shrinking a secant line until it skims the curve at one point.\n\n$$f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}.$$\n\nThat limiting gradient is the tangent line — the speed read-out at that instant.\n\nIn a Maple-style terminal, fire the radar gun with `diff(f(x), x)`, where the second argument names the variable whose change you are tracking.\n\nEngineers use these instantaneous rates to find velocities and how fast quantities are changing right now.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA derivative is a speedometer for a curve: it reads off how fast the output is changing at one exact instant. You get it by taking the slope between two nearby points and sliding them together until they merge into a single touching point, giving $$f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}.$$ That limiting slope is the tangent line, the straight line that just grazes the curve at $x$. So 'derivative', 'instantaneous rate of change', and 'tangent slope' are three names for the same number.\n\nWhy this matters:\nIt turns any curve into a speed read-out at every point, which is how you find velocities, growth rates, and where a graph is rising or falling.",
      bodyLatex: "f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}",
      visualDirective:
        "Slide the tracking node along the roller-coaster curve. Watch how the laser tangent line perfectly skims the hull, then force the node over a sharp corner and watch the laser glitch out where the joint is not differentiable.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c4-secant-tangent",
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
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      inventoryCode: "C4.1-C",
      kind: "computation",
      title: "C4.1 First-Principles and Tangent-Line Examples",
      bodyMarkdown:
        "What this means:\nA first-principles tangent problem has two targets: the derivative value and the tangent equation. Once the derivative at $a$ is known, use\n\n$$y-f(a)=f'(a)(x-a).$$\n\nRoot expressions often need rationalisation before the limit can be evaluated.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA derivative is a speedometer for a curve: it reads off how fast the output is changing at one exact instant. You get it by taking the slope between two nearby points and sliding them together until they merge into a single touching point, giving $$f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}.$$ That limiting slope is the tangent line, the straight line that just grazes the curve at $x$. So 'derivative', 'instantaneous rate of change', and 'tangent slope' are three names for the same number.\n\nWhy this matters:\nIt turns any curve into a speed read-out at every point, which is how you find velocities, growth rates, and where a graph is rising or falling.",
      bodyLatex: "y-f(a)=f'(a)(x-a)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c4-secant-tangent",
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
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      inventoryCode: "C4.2-H",
      kind: "theorem",
      title: "C4.2 Differentiation Rules",
      bodyMarkdown:
        "What this means:\nThe differentiation rules replace slow first-principles work with fast machinery.\n\nThe star of the chapter is the chain rule, and it is just nested transmission gears.\n\nIf gear A turns 3 times as fast as gear B, and gear B turns 2 times as fast as gear C, then gear A turns 6 times as fast as gear C.\n\nYou simply multiply the independent gear ratios — the derivatives — together from the outside in.\n\n$$(f\\circ g)'(x)=f'(g(x))\\,g'(x).$$\n\nIn a Maple-style terminal, nest every bracket carefully and put an explicit `*` between each derivative layer so the parser never mis-reads the chain.\n\nThe same multiply-the-rates idea works for any function built from layers of functions.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nInstead of redoing the slow limit every time, these rules are ready-made shortcuts for differentiating products, quotients, and compositions. The star of the chapter is the chain rule, which works like stacked gears: if gear A spins 3 times as fast as B, and B spins 2 times as fast as C, then A spins $3\\times 2=6$ times as fast as C. You just multiply the rates from the outside in: $(f\\circ g)'(x)=f'(g(x))\\,g'(x)$. The product rule gives $(fg)'=f'g+fg'$, and the quotient rule handles a fraction: $\\left(\\tfrac{f}{g}\\right)'=\\dfrac{f'g-fg'}{g^2}$.\n\nWhy this matters:\nThese rules let you differentiate complicated nested formulas in seconds, which is essential before tackling anything built from layers of functions.",
      bodyLatex:
        "(fg)'=f'g+fg',\\qquad \\left(\\frac fg\\right)'=\\frac{f'g-fg'}{g^2},\\qquad (f\\circ g)'=f'(g)g'",
      visualDirective:
        "Engage the multi-gear transmission slider. Watch how the large outer gear dictates the speed of the middle gear, which in turn drives the inner core. The final output velocity on the HUD is just the direct multiplication of these nested transfer rates.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c4-rules",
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
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      inventoryCode: "C4.2-C",
      kind: "computation",
      title: "C4.2 Differentiating Mixed Expressions",
      bodyMarkdown:
        "What this means:\nMixed derivative computations usually require choosing the outer structure first. Products need the product rule, quotients need the quotient rule, and powers of composite expressions need the chain rule. Write the rule before simplifying so signs and factors are visible.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nInstead of redoing the slow limit every time, these rules are ready-made shortcuts for differentiating products, quotients, and compositions. The star of the chapter is the chain rule, which works like stacked gears: if gear A spins 3 times as fast as B, and B spins 2 times as fast as C, then A spins $3\\times 2=6$ times as fast as C. You just multiply the rates from the outside in: $(f\\circ g)'(x)=f'(g(x))\\,g'(x)$. The product rule gives $(fg)'=f'g+fg'$, and the quotient rule handles a fraction: $\\left(\\tfrac{f}{g}\\right)'=\\dfrac{f'g-fg'}{g^2}$.\n\nWhy this matters:\nThese rules let you differentiate complicated nested formulas in seconds, which is essential before tackling anything built from layers of functions.",
      bodyLatex: "\\frac{d}{dx}\\left[x(x^2-4)^{1/2}\\right]",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c4-rules",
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
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      inventoryCode: "C4.3-P",
      kind: "proof",
      title: "C4.3 Proofs of Differentiation Rules",
      bodyMarkdown:
        "What this means:\nThe differentiation rules are not magic — each one is a certified gear ratio you can prove from the difference quotient.\n\nThe product-rule proof adds and subtracts the same middle term to split one tangled quotient into two clean ones.\n\nThe chain-rule proof shows that nested gears genuinely multiply their rates.\n\n$$(f\\circ g)'(x)=f'(g(x))\\,g'(x).$$\n\nOnce a rule is proven, you can trust the gear ratio and stop returning to first principles every time.\n\nIn a Maple-style terminal, nest the brackets exactly and keep an explicit `*` between layers so a proof step never collapses on a parser error.\n\nThis is the same trust engineers place in a gearbox spec sheet once each stage has been bench-tested.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nWhen a shop sells you a gearbox, it comes with a spec sheet you can trust because each gear was bench-tested first. This lesson is the bench-test for the differentiation rules: instead of accepting the product rule and chain rule on faith, you derive them straight from the limit definition $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. The classic trick for the product rule is sneaking in a clever zero, adding and subtracting the same middle term to split one messy fraction into two tidy ones. The chain rule proof confirms that nested rates really do multiply: $(f\\circ g)'(x)=f'(g(x))\\,g'(x)$.\n\nWhy this matters:\nOnce a rule is proven, you can use it forever without going back to first principles, and you learn the 'add-and-subtract a clever zero' move that shows up all over calculus.",
      bodyLatex: "\\frac{(fg)(x+h)-(fg)(x)}{h}",
      visualDirective:
        "Step through the product-rule proof on the deck. Watch the added-and-subtracted middle term split the single tangled gear train into two independently certified ratios.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c4-product-rule-proof",
      questionIds: [
        "00000007-0000-4000-8000-000000002001",
        "00000007-0000-4000-8000-000000002002",
        "00000007-0000-4000-8000-000000002003"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      inventoryCode: "C4.3-H",
      kind: "theorem",
      title: "C4.3 Derivatives of Sine and Rational Powers",
      bodyMarkdown:
        "What this means:\nThe notes prove $\\frac{d}{dx}\\sin x=\\cos x$ using the angle-sum identity and the standard limit\n\n$$\\lim_{h\\to0}\\frac{\\sin h}{h}=1.$$\n\nThey also extend the power rule to rational exponents by implicit differentiation: if $y=x^q$, raise both sides to an integer power and differentiate.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nWhen a shop sells you a gearbox, it comes with a spec sheet you can trust because each gear was bench-tested first. This lesson is the bench-test for the differentiation rules: instead of accepting the product rule and chain rule on faith, you derive them straight from the limit definition $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. The classic trick for the product rule is sneaking in a clever zero, adding and subtracting the same middle term to split one messy fraction into two tidy ones. The chain rule proof confirms that nested rates really do multiply: $(f\\circ g)'(x)=f'(g(x))\\,g'(x)$.\n\nWhy this matters:\nOnce a rule is proven, you can use it forever without going back to first principles, and you learn the 'add-and-subtract a clever zero' move that shows up all over calculus.",
      bodyLatex: "\\lim_{h\\to0}\\frac{\\sin h}{h}=1,\\qquad \\frac{d}{dx}x^q=qx^{q-1}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c4-product-rule-proof",
      questionIds: [
        "00000007-0000-4000-8000-000000002011",
        "00000007-0000-4000-8000-000000002012",
        "00000007-0000-4000-8000-000000002013"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      inventoryCode: "C4.4-T",
      kind: "definition",
      title: "C4.4 Implicit Differentiation",
      bodyMarkdown:
        "What this means:\nSometimes you cannot cleanly isolate $y$ on one side of an equation.\n\nThe variables are welded together like an engine piston rod and a crankshaft.\n\nImplicit differentiation lets you analyse the system while it is still locked together.\n\nPush the $x$ variable and the $y$ variable is physically forced to react.\n\n$$\\frac{d}{dx}g(y)=g'(y)\\,\\frac{dy}{dx}.$$\n\nEvery $y$-term picks up that extra $\\frac{dy}{dx}$ factor from the chain rule, then you collect and solve.\n\nIn a Maple-style terminal, write the dependent variable as `y(x)`, never bare `y`, so the engine knows it is a moving part and not a static constant.\n\nThis is exactly what you need for curves like circles and ellipses that you cannot rearrange into $y=\\dots$ form.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine two gears welded together so you cannot pull them apart to study one alone. Sometimes an equation tangles $x$ and $y$ that way, like $x^2+y^2=25$, and you cannot neatly solve for $y$. Implicit differentiation lets you differentiate the whole equation as it stands, treating $y$ as a hidden function of $x$. Every time you hit a $y$, the chain rule tacks on a factor of $\\frac{dy}{dx}$; then you collect those terms and solve for the slope. $$\\frac{d}{dx}\\,g(y)=g'(y)\\,\\frac{dy}{dx}.$$\n\nWhy this matters:\nIt gives you the slope of curves you could never untangle into $y=\\dots$ form, which is exactly what you need for circles, ellipses, and any linked-variable system.",
      bodyLatex: "\\frac{d}{dx}g(y)=g'(y)\\frac{dy}{dx}",
      visualDirective:
        "Pull the horizontal 'x' slider on the locked mechanical linkage. Notice how the vertical 'y' node is physically forced to move in response to maintain the rigid structural equation of the rods.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c4-implicit-diff",
      questionIds: [
        "00000007-0000-4000-8000-000000002021",
        "00000007-0000-4000-8000-000000002022",
        "00000007-0000-4000-8000-000000002023",
        "00000007-0000-4000-8000-000000002024",
        "00000007-0000-4000-8000-000000002025"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      inventoryCode: "C4.4-C",
      kind: "computation",
      title: "C4.4 Tangents to Implicit Curves",
      bodyMarkdown:
        "What this means:\nFor a tangent to an implicit curve, first differentiate the relation, then substitute the point to find the gradient. The point must lie on the curve. Once the gradient is known, use the point-gradient line equation.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine two gears welded together so you cannot pull them apart to study one alone. Sometimes an equation tangles $x$ and $y$ that way, like $x^2+y^2=25$, and you cannot neatly solve for $y$. Implicit differentiation lets you differentiate the whole equation as it stands, treating $y$ as a hidden function of $x$. Every time you hit a $y$, the chain rule tacks on a factor of $\\frac{dy}{dx}$; then you collect those terms and solve for the slope. $$\\frac{d}{dx}\\,g(y)=g'(y)\\,\\frac{dy}{dx}.$$\n\nWhy this matters:\nIt gives you the slope of curves you could never untangle into $y=\\dots$ form, which is exactly what you need for circles, ellipses, and any linked-variable system.",
      bodyLatex: "x^3+y^3=3(x+y)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c4-implicit-diff",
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
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      inventoryCode: "C4.5-H",
      kind: "theorem",
      title: "C4.5 Differentiability, Continuity, and Split Functions",
      bodyMarkdown:
        "What this means:\nDifferentiability is all about smoothness — a function has to be perfectly smooth at a point to be differentiable there.\n\nThe radar gun only works on a clean, flowing hull.\n\nA sharp jagged corner or a sudden fracture instantly breaks the reading.\n\n$$f\\text{ differentiable at }a\\ \\Rightarrow\\ f\\text{ continuous at }a.$$\n\nSo a break in the curve guarantees a break in the derivative — but a smooth-looking corner like the graph of the absolute value can still be non-differentiable.\n\nIn a Maple-style terminal, probe the joint with `diff(f(x), x)` and watch for an undefined crash at the corner.\n\nSo corners and jumps tell you exactly where a derivative is not allowed to exist.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA radar speed gun needs a smooth, flowing surface to get a clean reading; point it at a sharp corner and the reading breaks. A derivative is the same: a function must be smooth at a point to be differentiable there. This lesson nails the one-way rule: differentiable always means continuous, but continuous does NOT always mean differentiable. The famous counterexample is $|x|$ at $x=0$, an unbroken curve with a sharp corner, so it has no single slope there. For split (piecewise) functions you check both that the pieces join up and that their slopes match at the seam.\n\nWhy this matters:\nIt tells you exactly where a derivative is allowed to exist, so you know when a graph's corners or jumps will sabotage your calculus.",
      bodyLatex: "f\\text{ differentiable at }a\\Rightarrow f\\text{ continuous at }a",
      visualDirective:
        "Drag the tracking node straight at a sharp corner on the curve. Watch the tangent laser swing violently and report an undefined crash the instant the joint stops being smooth.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c4-split",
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
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      inventoryCode: "C4.5-C",
      kind: "computation",
      title: "C4.5 Split-Function Differentiability Checks",
      bodyMarkdown:
        "What this means:\nAt a split point, first force continuity, then compare left and right difference quotients. If the pieces are differentiable around the join and the function is continuous there, it is enough to match the one-sided derivatives.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA radar speed gun needs a smooth, flowing surface to get a clean reading; point it at a sharp corner and the reading breaks. A derivative is the same: a function must be smooth at a point to be differentiable there. This lesson nails the one-way rule: differentiable always means continuous, but continuous does NOT always mean differentiable. The famous counterexample is $|x|$ at $x=0$, an unbroken curve with a sharp corner, so it has no single slope there. For split (piecewise) functions you check both that the pieces join up and that their slopes match at the seam.\n\nWhy this matters:\nIt tells you exactly where a derivative is allowed to exist, so you know when a graph's corners or jumps will sabotage your calculus.",
      bodyLatex:
        "\\lim_{h\\to0^-}\\frac{f(a+h)-f(a)}{h}=\\lim_{h\\to0^+}\\frac{f(a+h)-f(a)}{h}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c4-split",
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
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      inventoryCode: "C4.6-T",
      kind: "definition",
      title: "C4.6 Linear Approximation",
      bodyMarkdown:
        "What this means:\nLinear approximation is just zooming in on a curved structural hull until it looks perfectly flat.\n\nOnce a tiny patch of curve looks like a straight line, you can run cheap, fast linear calculations instead of heavy calculus.\n\n$$f(x)\\approx f(a)+f'(a)(x-a).$$\n\nThe tangent line at $a$ is that flat patch, accurate as long as $x$ stays close to $a$.\n\nYou only need one easy anchor point — $f(a)$ and $f'(a)$ — to estimate nearby values.\n\nIn a Maple-style terminal, get the slope of the flat patch with `diff(f(x), x)` evaluated at the anchor.\n\nThis is how calculators and quick mental estimates turn a hard function into one easy multiply-and-add.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nZoom in far enough on any curved road on a map and the little patch you see looks dead straight. Linear approximation uses that trick: near a point $a$, replace the curve with its tangent line so you can do quick straight-line arithmetic instead of hard calculus. $$f(x)\\approx f(a)+f'(a)(x-a).$$ For example, to estimate $\\sqrt{16.1}$, anchor at $a=16$ where $f=4$ and $f'=\\tfrac18$, giving $4+\\tfrac18(0.1)=4.0125$, almost exactly the true $4.01248$. It only stays accurate while $x$ hugs the anchor $a$.\n\nWhy this matters:\nIt turns a hard function into one easy multiply-and-add, which is how calculators, physics engines, and quick mental estimates approximate values fast.",
      bodyLatex: "f(x)\\approx f(a)+f'(a)(x-a)",
      visualDirective:
        "Activate the zoom-lens on the curve until the curved function and the linear tangent line become completely indistinguishable, proving the flat-patch approximation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c4-linear-approx",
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
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000208",
      inventoryCode: "C4.6-C",
      kind: "computation",
      title: "C4.6 Approximation Computations",
      bodyMarkdown:
        "What this means:\nFor approximation questions, choose the nearby clean input first. Then compute the tangent line once and substitute the nearby target value. The method is more accurate than using the function value alone because it includes the first-order rate of change.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nZoom in far enough on any curved road on a map and the little patch you see looks dead straight. Linear approximation uses that trick: near a point $a$, replace the curve with its tangent line so you can do quick straight-line arithmetic instead of hard calculus. $$f(x)\\approx f(a)+f'(a)(x-a).$$ For example, to estimate $\\sqrt{16.1}$, anchor at $a=16$ where $f=4$ and $f'=\\tfrac18$, giving $4+\\tfrac18(0.1)=4.0125$, almost exactly the true $4.01248$. It only stays accurate while $x$ hugs the anchor $a$.\n\nWhy this matters:\nIt turns a hard function into one easy multiply-and-add, which is how calculators, physics engines, and quick mental estimates approximate values fast.",
      bodyLatex: "\\sqrt[3]{8.01}\\approx 2+\\frac{0.01}{12}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c4-linear-approx",
      questionIds: [
        "00000007-0000-4000-8000-000000002071",
        "00000007-0000-4000-8000-000000002072",
        "00000007-0000-4000-8000-000000002073",
        "00000007-0000-4000-8000-000000002074",
        "00000007-0000-4000-8000-000000002075"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000209",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000209",
      inventoryCode: "C4.7-A",
      kind: "application",
      title: "C4.7 Derivatives as Rates of Change",
      bodyMarkdown:
        "What this means:\nA derivative taken with respect to time is a rate of change — how fast a quantity is moving right now.\n\nRelated-rates problems are locked mechanisms running in real time.\n\nWhen one welded variable moves, the chain rule transmits its rate straight into the others.\n\n$$\\frac{dV}{dt}=\\frac{dV}{dr}\\,\\frac{dr}{dt}.$$\n\nThe reliable setup is variables, known rates, target rate, relation equation, then differentiate with respect to time.\n\nIn a Maple-style terminal, declare every dependent quantity as a function like `r(t)` so the engine threads the time-rate through correctly.\n\nEngineers run this to track fluid flooding into a conical tank reservoir and to follow the kinematics of a moving crankshaft.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture air being pumped into a balloon: as the radius grows, the volume grows too, and both are changing every second. A rate of change is a derivative taken with respect to time, $\\frac{dr}{dt}$, telling you how fast something moves right now. Related-rates problems link two such moving quantities through one equation, then the chain rule passes the speed from one to the other. $$\\frac{dV}{dt}=\\frac{dV}{dr}\\,\\frac{dr}{dt}.$$ The reliable recipe: name the variables, write the equation connecting them, differentiate with respect to time, then plug in the known rate.\n\nWhy this matters:\nIt lets you find one unknown speed from another, like how fast a water level rises in a draining tank or how fast a shadow lengthens as someone walks.",
      bodyLatex: "\\frac{dV}{dt}=\\frac{dV}{dr}\\frac{dr}{dt}",
      visualDirective:
        "Drive the time slider forward and watch one rate feed the next: as the radius rate ticks up, the volume rate on the HUD climbs in locked proportion.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c4-rates",
      questionIds: [
        "00000007-0000-4000-8000-000000002081",
        "00000007-0000-4000-8000-000000002082",
        "00000007-0000-4000-8000-000000002083",
        "00000007-0000-4000-8000-000000002084",
        "00000007-0000-4000-8000-000000002085"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000210",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      inventoryCode: "C4.7-C",
      kind: "computation",
      title: "C4.7 Related-Rates Workflows",
      bodyMarkdown:
        "What this means:\nA related-rates solution translates the geometry or physics into an equation before differentiating. For moving points on axes, the distance relation is usually\n\n$$x^2+y^2=s^2.$$\n\nDifferentiate with respect to time and only then substitute the instant values.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture air being pumped into a balloon: as the radius grows, the volume grows too, and both are changing every second. A rate of change is a derivative taken with respect to time, $\\frac{dr}{dt}$, telling you how fast something moves right now. Related-rates problems link two such moving quantities through one equation, then the chain rule passes the speed from one to the other. $$\\frac{dV}{dt}=\\frac{dV}{dr}\\,\\frac{dr}{dt}.$$ The reliable recipe: name the variables, write the equation connecting them, differentiate with respect to time, then plug in the known rate.\n\nWhy this matters:\nIt lets you find one unknown speed from another, like how fast a water level rises in a draining tank or how fast a shadow lengthens as someone walks.",
      bodyLatex: "x^2+y^2=s^2",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c4-rates",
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
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      inventoryCode: "C4.8-D",
      kind: "definition",
      title: "C4.8 Local Extrema and Stationary Points",
      bodyMarkdown:
        "What this means:\nA stationary point is an orbital apogee.\n\nIt is the exact microsecond a rocket hits its absolute peak altitude.\n\nAt that instant the vertical velocity registers as exactly zero, just before it begins to fall.\n\n$$f'(c)=0.$$\n\nA zero derivative marks every stationary point — though not every stationary point is a true maximum or minimum.\n\nIn a Maple-style terminal, find them by combining the solver and the derivative: `solve(diff(f(x), x) = 0, x)`.\n\nThese zero-slope points are where quantities reach their biggest or smallest values, which is the heart of every optimisation problem.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThrow a ball straight up: at the very top of its flight, for one frozen instant, its vertical speed is exactly zero before it falls back down. A stationary point is that moment for any curve, the place where the slope flattens to zero. $$f'(c)=0.$$ You find them by setting the derivative equal to zero and solving. Careful, though: zero slope marks peaks (maxima), valleys (minima), AND flat pauses that are neither, so finding $f'(c)=0$ is only step one.\n\nWhy this matters:\nStationary points are where things reach their biggest or smallest values, which is the heart of every optimisation problem, from maximum profit to minimum material.",
      bodyLatex: "f'(c)=0",
      visualDirective:
        "Track the rocket trajectory up the curve and watch the velocity read-out fall to exactly 0.00 the instant it reaches the stationary apogee.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c4-stationary",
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
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      inventoryCode: "C4.8-H",
      kind: "theorem",
      title: "C4.8 Derivative-Zero Necessary Condition",
      bodyMarkdown:
        "What this means:\nThe derivative-zero condition is necessary, not sufficient. It only applies to interior points where the derivative exists. It gives candidates for local extrema, but later tools are needed to classify them.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThrow a ball straight up: at the very top of its flight, for one frozen instant, its vertical speed is exactly zero before it falls back down. A stationary point is that moment for any curve, the place where the slope flattens to zero. $$f'(c)=0.$$ You find them by setting the derivative equal to zero and solving. Careful, though: zero slope marks peaks (maxima), valleys (minima), AND flat pauses that are neither, so finding $f'(c)=0$ is only step one.\n\nWhy this matters:\nStationary points are where things reach their biggest or smallest values, which is the heart of every optimisation problem, from maximum profit to minimum material.",
      bodyLatex:
        "c\\text{ interior local extremum and }f\\text{ differentiable at }c\\Rightarrow f'(c)=0",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c4-stationary",
      questionIds: [
        "00000007-0000-4000-8000-000000002111",
        "00000007-0000-4000-8000-000000002112",
        "00000007-0000-4000-8000-000000002113"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      inventoryCode: "C4.8-C",
      kind: "computation",
      title: "C4.8 Finding Stationary Points",
      bodyMarkdown:
        "What this means:\nTo find stationary points, differentiate and solve $f'(x)=0$. In C4, classification is introductory: you can identify the stationary values, but the systematic max/min tests are developed in the next chapter.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThrow a ball straight up: at the very top of its flight, for one frozen instant, its vertical speed is exactly zero before it falls back down. A stationary point is that moment for any curve, the place where the slope flattens to zero. $$f'(c)=0.$$ You find them by setting the derivative equal to zero and solving. Careful, though: zero slope marks peaks (maxima), valleys (minima), AND flat pauses that are neither, so finding $f'(c)=0$ is only step one.\n\nWhy this matters:\nStationary points are where things reach their biggest or smallest values, which is the heart of every optimisation problem, from maximum profit to minimum material.",
      bodyLatex: "f'(x)=20x^2(x+2)(x-3)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c4-stationary",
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
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      inventoryCode: "C4.9-A",
      kind: "application",
      title: "C4.9 Maple Derivative Syntax",
      bodyMarkdown:
        "What this means:\nReal velocity analysis demands absolute terminal precision.\n\nThe Maple engine is a master diagnostic console — it executes exactly what you type.\n\nEvery derivative command must name the variable whose change you are tracking.\n\n$$\\texttt{diff}(f(x),\\ x)\\ \\Rightarrow\\ \\text{the rate of }f\\text{ in }x.$$\n\nA second derivative just chains another call — `diff(f(x), x, x)`.\n\nDeclare dependent variables as `y(x)` so implicit links survive, and chain `diff` calls without dropping a bracket.\n\nSet up the derivative rule by hand first, then let the console verify the result.\n\nSetting up the rule by hand first, then checking with the console, is what keeps your work free of slips.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of Maple as a tireless lab assistant that does the algebra exactly as told, but only if you spell out the command precisely. For derivatives you type $\\texttt{diff(f(x), x)}$, where the second slot names the variable you are differentiating by. A second derivative is just another call: $\\texttt{diff(f(x), x, x)}$. The key habit is writing a dependent variable as $\\texttt{y(x)}$, not bare $\\texttt{y}$, so Maple knows it is a moving function (this is what makes implicit differentiation work). Set the problem up by hand first, then let Maple check the grind.\n\nWhy this matters:\nIt lets you verify messy derivatives and handle huge expressions without arithmetic slips, freeing you to focus on the reasoning instead of the bookkeeping.",
      bodyLatex: "\\texttt{diff}(f(x),x),\\qquad \\texttt{diff}(f(x),x\\$2)",
      visualDirective:
        "Use the interactive console macro chart below to verify your diff syntax, ensuring you properly declare your tracking variables before pushing the final script to the evaluator.",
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
        "00000007-0000-4000-8000-000000002131",
        "00000007-0000-4000-8000-000000002132",
        "00000007-0000-4000-8000-000000002133"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      inventoryCode: "C4.P-Q",
      kind: "computation",
      title: "C4.P Chapter 4 Exam Practice Checklist",
      bodyMarkdown:
        "What this means:\nReal velocity analysis never tests one derivative in isolation.\n\nChapter 4 practice is the master diagnostic console for the whole system.\n\nYou chain `diff` commands, implicitly link welded variables, and solve for zero-velocity apogees in one flow.\n\n$$\\text{definition}\\to\\text{rule}\\to\\text{context}\\to\\text{check}.$$\n\nUse first principles when asked, otherwise pick the rule, read the result in context, and check continuity, domain, and units.\n\nKeep terminal entries exact — `diff(f(x), x)`, dependent variables as `y(x)`, and stationary points from `solve(diff(f(x), x) = 0, x)`.\n\nThis is how an engineer signs off the full velocity and stability analysis of a design.\n\nWhy this matters:\nDifferentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose the derivative rule, compute cleanly, and interpret the derivative in context.\n\nSmall example to anchor it:\nFor $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.\n\nCommon trap:\nDifferentiating a composite function without the chain rule.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is a mixed bag of exam-style problems spanning all of Chapter 4, like a sports tryout that throws every drill at you in random order. No problem is labelled with its method, so your first job is to diagnose: does it say 'from first principles' (use the limit definition), is $y$ tangled with $x$ (implicit differentiation), is something changing in time (related rates), or does it ask for a peak or valley (set $f'=0$)? Pick the tool, run it, then sanity-check the domain, continuity, and units. $$\\text{spot the type}\\to\\text{choose the rule}\\to\\text{solve}\\to\\text{check}.$$\n\nWhy this matters:\nIt trains you to recognise which technique a bare problem needs, which is the real skill an exam tests, not just executing a rule you were handed.",
      bodyLatex:
        "\\text{definition}\\to\\text{rule}\\to\\text{context}\\to\\text{check}",
      visualDirective:
        "Use the interactive console macro chart below to chain a diff command, an implicit link, and a stationary-point solve into one verified velocity-analysis script.",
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
        "00000007-0000-4000-8000-000000002141",
        "00000007-0000-4000-8000-000000002142",
        "00000007-0000-4000-8000-000000002143"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000197",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      inventoryCode: "C4.1-D",
      title: "Compute a derivative from the definition",
      promptMarkdown: "Use the definition to find the derivative of $f(x)=x^2$.",
      stepsMarkdown: [
        "Start with $\\frac{f(x+h)-f(x)}{h}$.",
        "Substitute $f(x)=x^2$: $\\frac{(x+h)^2-x^2}{h}$.",
        "Simplify to $2x+h$, then let $h\\to0$."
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
      id: "00000005-0000-4000-8000-000000000198",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      inventoryCode: "C4.1-C",
      title: "Tangent to a square-root curve",
      promptMarkdown: "Find the tangent to $f(x)=\\sqrt{x}$ at $x=16$.",
      stepsMarkdown: [
        "Rationalise the difference quotient $\\frac{\\sqrt{16+h}-4}{h}$.",
        "It becomes $\\frac{1}{\\sqrt{16+h}+4}$, so the derivative value is $1/8$.",
        "Use the point $(16,4)$ and gradient $1/8$."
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
      id: "00000005-0000-4000-8000-000000000199",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      inventoryCode: "C4.2-H",
      title: "Identify the correct rule",
      promptMarkdown: "Differentiate $y=(\\sin x+1)^7$.",
      stepsMarkdown: [
        "Use the chain rule with outside function $u^7$ and inside function $u=\\sin x+1$.",
        "Differentiate the outside to get $7u^6$.",
        "Multiply by the inside derivative $\\cos x$."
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
      id: "00000005-0000-4000-8000-000000000200",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      inventoryCode: "C4.2-C",
      title: "Differentiate a product with a chain-rule factor",
      promptMarkdown: "Differentiate $f(x)=x(x^2-4)^{1/2}$.",
      stepsMarkdown: [
        "Use the product rule with $u=x$ and $v=(x^2-4)^{1/2}$.",
        "The derivative of $v$ is $x(x^2-4)^{-1/2}$ by the chain rule.",
        "Combine the two product-rule terms."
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
      id: "00000005-0000-4000-8000-000000000201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      inventoryCode: "C4.3-P",
      title: "Product-rule proof split",
      promptMarkdown: "What term is added and subtracted in the product-rule proof?",
      stepsMarkdown: [
        "Start from $f(x+h)g(x+h)-f(x)g(x)$.",
        "Insert a term that contains $f(x)$ and $g(x+h)$.",
        "This creates one difference in $f$ and one difference in $g$."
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
      id: "00000005-0000-4000-8000-000000000202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      inventoryCode: "C4.3-H",
      title: "Use rational-power differentiation",
      promptMarkdown: "Differentiate $x^{1/2}$.",
      stepsMarkdown: [
        "Use the rational-power rule with $q=1/2$.",
        "Compute $q-1=-1/2$.",
        "Write the derivative in radical form if useful."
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
      id: "00000005-0000-4000-8000-000000000203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      inventoryCode: "C4.4-T",
      title: "Differentiate the unit circle implicitly",
      promptMarkdown: "Find $\\frac{dy}{dx}$ from $x^2+y^2=1$.",
      stepsMarkdown: [
        "Differentiate both sides with respect to $x$.",
        "Use $\\frac{d}{dx}(y^2)=2y\\frac{dy}{dx}$.",
        "Solve $2x+2y\\frac{dy}{dx}=0$."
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
      id: "00000005-0000-4000-8000-000000000204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      inventoryCode: "C4.4-C",
      title: "Find an implicit tangent gradient",
      promptMarkdown: "Find $\\frac{dy}{dx}$ for $x^2-xy+y^2=6$.",
      stepsMarkdown: [
        "Differentiate term by term: $2x-(y+x\\frac{dy}{dx})+2y\\frac{dy}{dx}=0$.",
        "Collect the $\\frac{dy}{dx}$ terms.",
        "Solve for $\\frac{dy}{dx}$."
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
      id: "00000005-0000-4000-8000-000000000205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      inventoryCode: "C4.5-H",
      title: "Use the contrapositive",
      promptMarkdown:
        "If a function has a jump discontinuity at $a$, what can you conclude about differentiability at $a$?",
      stepsMarkdown: [
        "A jump discontinuity means the function is not continuous at $a$.",
        "Differentiability would imply continuity.",
        "Use the contrapositive."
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
      id: "00000005-0000-4000-8000-000000000206",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      inventoryCode: "C4.5-C",
      title: "Match a sine-polynomial split",
      promptMarkdown:
        "Let $f(x)=\\sin x$ for $x\\ge0$ and $f(x)=x^2+bx+c$ for $x<0$. Find $b,c$ for differentiability at $0$.",
      stepsMarkdown: [
        "Continuity gives $c=0$.",
        "The right derivative is $\\cos0=1$.",
        "The left derivative is $b$."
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
      id: "00000005-0000-4000-8000-000000000207",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      inventoryCode: "C4.6-T",
      title: "Build a tangent approximation",
      promptMarkdown: "Use a tangent line at $a=9$ to approximate $\\sqrt{9.001}$.",
      stepsMarkdown: [
        "For $f(x)=\\sqrt{x}$, $f(9)=3$.",
        "The derivative is $f'(x)=\\frac{1}{2\\sqrt{x}}$, so $f'(9)=\\frac16$.",
        "Use $f(x)\\approx3+\\frac16(x-9)$."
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
      id: "00000005-0000-4000-8000-000000000208",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000208",
      inventoryCode: "C4.6-C",
      title: "Approximate a cube root",
      promptMarkdown: "Approximate $\\sqrt[3]{8.01}$ using a tangent at $8$.",
      stepsMarkdown: [
        "Let $f(x)=x^{1/3}$ and choose $a=8$.",
        "$f(8)=2$ and $f'(x)=\\frac13x^{-2/3}$, so $f'(8)=\\frac1{12}$.",
        "Substitute $x=8.01$ into the tangent approximation."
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
      id: "00000005-0000-4000-8000-000000000209",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000209",
      inventoryCode: "C4.7-A",
      title: "Balloon volume rate",
      promptMarkdown:
        "A sphere has $V=\\frac43\\pi r^3$ and $\\frac{dr}{dt}=6$. Find $\\frac{dV}{dt}$ when $r=20$.",
      stepsMarkdown: [
        "Differentiate $V$ with respect to $r$: $\\frac{dV}{dr}=4\\pi r^2$.",
        "Use $\\frac{dV}{dt}=\\frac{dV}{dr}\\frac{dr}{dt}$.",
        "Substitute $r=20$ and $\\frac{dr}{dt}=6$."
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
      id: "00000005-0000-4000-8000-000000000210",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      inventoryCode: "C4.7-C",
      title: "Distance between moving points",
      promptMarkdown:
        "If $x=30$, $y=40$, $\\frac{dx}{dt}=5$, and $\\frac{dy}{dt}=10$, find $\\frac{ds}{dt}$ for $s^2=x^2+y^2$.",
      stepsMarkdown: [
        "Differentiate: $2s\\frac{ds}{dt}=2x\\frac{dx}{dt}+2y\\frac{dy}{dt}$.",
        "At the instant, $s=50$.",
        "Substitute the rates and lengths."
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
      id: "00000005-0000-4000-8000-000000000211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      inventoryCode: "C4.8-D",
      title: "Identify stationary point candidates",
      promptMarkdown:
        "Why must an interior differentiable local extremum have horizontal tangent?",
      stepsMarkdown: [
        "At a local maximum, nearby right-hand difference quotients are non-positive.",
        "Nearby left-hand difference quotients are non-negative.",
        "If the two-sided derivative exists, the only possible common value is $0$."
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
      id: "00000005-0000-4000-8000-000000000212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      inventoryCode: "C4.8-H",
      title: "Use the necessary condition carefully",
      promptMarkdown:
        "Does $f'(c)=0$ by itself prove that $c$ is a local maximum or minimum?",
      stepsMarkdown: [
        "The theorem gives one implication: local extremum plus differentiability implies derivative zero.",
        "It does not give the reverse implication.",
        "A stationary point can be neither a maximum nor a minimum."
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
      id: "00000005-0000-4000-8000-000000000213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      inventoryCode: "C4.8-C",
      title: "Factor a derivative",
      promptMarkdown: "Find the stationary points of $f(x)=4x^5-5x^4-40x^3-2$.",
      stepsMarkdown: [
        "Differentiate: $f'(x)=20x^4-20x^3-120x^2$.",
        "Factor: $f'(x)=20x^2(x+2)(x-3)$.",
        "Set each factor equal to zero."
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
      id: "00000005-0000-4000-8000-000000000214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      inventoryCode: "C4.9-A",
      title: "Write a Maple derivative command",
      promptMarkdown:
        "Write a Maple-style command for the second derivative of $x^3e^{5x}$.",
      stepsMarkdown: [
        "Use `diff` with the expression first.",
        "Use `x$2` for the second derivative with respect to $x$.",
        "Keep the command local and deterministic."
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
      id: "00000005-0000-4000-8000-000000000215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      inventoryCode: "C4.P-Q",
      title: "Choose the C4 method",
      promptMarkdown:
        "A problem asks for the rate at which a volume changes as a radius changes. What is the C4 method?",
      stepsMarkdown: [
        "Define the variables and known rates.",
        "Write the relation between volume and radius.",
        "Differentiate with respect to time using the chain rule."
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
      id: "00000006-0000-4000-8000-000000000197",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      inventoryCode: "C4.1-D",
      title: "Practice set: C4.1-D",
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
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000198",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      inventoryCode: "C4.1-C",
      title: "Practice set: C4.1-C",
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
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000199",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      inventoryCode: "C4.2-H",
      title: "Practice set: C4.2-H",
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
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000200",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      inventoryCode: "C4.2-C",
      title: "Practice set: C4.2-C",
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
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      inventoryCode: "C4.3-P",
      title: "Practice set: C4.3-P",
      questionIds: [
        "00000007-0000-4000-8000-000000002001",
        "00000007-0000-4000-8000-000000002002",
        "00000007-0000-4000-8000-000000002003"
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
      id: "00000006-0000-4000-8000-000000000202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      inventoryCode: "C4.3-H",
      title: "Practice set: C4.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002011",
        "00000007-0000-4000-8000-000000002012",
        "00000007-0000-4000-8000-000000002013"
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
      id: "00000006-0000-4000-8000-000000000203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      inventoryCode: "C4.4-T",
      title: "Practice set: C4.4-T",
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
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      inventoryCode: "C4.4-C",
      title: "Practice set: C4.4-C",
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
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      inventoryCode: "C4.5-H",
      title: "Practice set: C4.5-H",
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
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000206",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      inventoryCode: "C4.5-C",
      title: "Practice set: C4.5-C",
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
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000207",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      inventoryCode: "C4.6-T",
      title: "Practice set: C4.6-T",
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
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000208",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000208",
      inventoryCode: "C4.6-C",
      title: "Practice set: C4.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002071",
        "00000007-0000-4000-8000-000000002072",
        "00000007-0000-4000-8000-000000002073",
        "00000007-0000-4000-8000-000000002074",
        "00000007-0000-4000-8000-000000002075"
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
      id: "00000006-0000-4000-8000-000000000209",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000209",
      inventoryCode: "C4.7-A",
      title: "Practice set: C4.7-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002081",
        "00000007-0000-4000-8000-000000002082",
        "00000007-0000-4000-8000-000000002083",
        "00000007-0000-4000-8000-000000002084",
        "00000007-0000-4000-8000-000000002085"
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
      id: "00000006-0000-4000-8000-000000000210",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      inventoryCode: "C4.7-C",
      title: "Practice set: C4.7-C",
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
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      inventoryCode: "C4.8-D",
      title: "Practice set: C4.8-D",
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
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      inventoryCode: "C4.8-H",
      title: "Practice set: C4.8-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002111",
        "00000007-0000-4000-8000-000000002112",
        "00000007-0000-4000-8000-000000002113"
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
      id: "00000006-0000-4000-8000-000000000213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      inventoryCode: "C4.8-C",
      title: "Practice set: C4.8-C",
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
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      inventoryCode: "C4.9-A",
      title: "Practice set: C4.9-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002131",
        "00000007-0000-4000-8000-000000002132",
        "00000007-0000-4000-8000-000000002133"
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
      id: "00000006-0000-4000-8000-000000000215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      inventoryCode: "C4.P-Q",
      title: "Practice set: C4.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000002141",
        "00000007-0000-4000-8000-000000002142",
        "00000007-0000-4000-8000-000000002143"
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
      id: "00000007-0000-4000-8000-000000001961",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000197",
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
        "For C4.1 Tangents and derivatives, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001962",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000197",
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
        "For C4.1 Tangents and derivatives, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001963",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.1-D: Choose the correct geometric interpretation.",
      promptLatex: "\\frac{f(x+h)-f(x)}{h}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001963-a",
          label: "A",
          bodyMarkdown:
            "The difference quotient is the gradient of a secant; its limit is the tangent gradient."
        },
        {
          id: "00000007-0000-4000-8000-000000001963-b",
          label: "B",
          bodyMarkdown: "The difference quotient is the equation of the tangent line."
        },
        {
          id: "00000007-0000-4000-8000-000000001963-c",
          label: "C",
          bodyMarkdown: "The derivative exists whenever the function value exists."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001963-a"]
      },
      hints: [
        "For C4.1 Tangents and derivatives, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001964",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C4.1-D: Fill the first-principles derivative of $x^2$.",
      promptLatex: "f(x)=x^2",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019791",
            promptMarkdown: "Difference quotient.",
            acceptedLatex: ["\\frac{(x+h)^2-x^2}{h}"],
            hintMarkdown: "Substitute $f(x+h)$ and $f(x)$ into the difference quotient."
          },
          {
            id: "00000012-0000-4000-8000-000000019792",
            promptMarkdown: "Simplified quotient for $h\\ne0$.",
            acceptedLatex: ["2x+h"],
            hintMarkdown: "Expand and cancel before taking the limit."
          },
          {
            id: "00000012-0000-4000-8000-000000019793",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["2x"],
            hintMarkdown: "Now let $h\\to0$."
          }
        ]
      },
      hints: [
        "For C4.1 Tangents and derivatives, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001965",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000197",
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
        "For C4.1 Tangents and derivatives, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001971",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000198",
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
        "For C4.1 Tangents and derivatives, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001972",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000198",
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
        "For C4.1 Tangents and derivatives, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001973",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.1-C: Choose the correct geometric interpretation.",
      promptLatex: "\\frac{f(x+h)-f(x)}{h}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001973-a",
          label: "A",
          bodyMarkdown:
            "The difference quotient is the gradient of a secant; its limit is the tangent gradient."
        },
        {
          id: "00000007-0000-4000-8000-000000001973-b",
          label: "B",
          bodyMarkdown: "The difference quotient is the equation of the tangent line."
        },
        {
          id: "00000007-0000-4000-8000-000000001973-c",
          label: "C",
          bodyMarkdown: "The derivative exists whenever the function value exists."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001973-a"]
      },
      hints: [
        "For C4.1 Tangents and derivatives, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001974",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C4.1-C: Fill the first-principles derivative of $x^2$.",
      promptLatex: "f(x)=x^2",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019891",
            promptMarkdown: "Difference quotient.",
            acceptedLatex: ["\\frac{(x+h)^2-x^2}{h}"],
            hintMarkdown: "Substitute $f(x+h)$ and $f(x)$ into the difference quotient."
          },
          {
            id: "00000012-0000-4000-8000-000000019892",
            promptMarkdown: "Simplified quotient for $h\\ne0$.",
            acceptedLatex: ["2x+h"],
            hintMarkdown: "Expand and cancel before taking the limit."
          },
          {
            id: "00000012-0000-4000-8000-000000019893",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["2x"],
            hintMarkdown: "Now let $h\\to0$."
          }
        ]
      },
      hints: [
        "For C4.1 Tangents and derivatives, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001975",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000198",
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
        "For C4.1 Tangents and derivatives, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001981",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000199",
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
        "For C4.2 Rules for differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001982",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000199",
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
        "For C4.2 Rules for differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001983",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.2-H: Choose the correct product rule.",
      promptLatex: "(fg)'",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001983-a",
          label: "A",
          bodyMarkdown: "The product rule is $(fg)'=f'g+fg'$."
        },
        {
          id: "00000007-0000-4000-8000-000000001983-b",
          label: "B",
          bodyMarkdown: "The product rule is $(fg)'=f'g'$."
        },
        {
          id: "00000007-0000-4000-8000-000000001983-c",
          label: "C",
          bodyMarkdown: "The product rule is $(fg)'=f'+g'$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001983-a"]
      },
      hints: [
        "For C4.2 Rules for differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001984",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.2-H: Fill the product and chain rule pieces for $f(x)=x(x^2-4)^{1/2}$.",
      promptLatex: "f(x)=x(x^2-4)^{1/2}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000019991",
            promptMarkdown: "First product-rule term.",
            acceptedLatex: ["(x^2-4)^{1/2}"],
            hintMarkdown: "Differentiate the first factor $x$ and leave the second."
          },
          {
            id: "00000012-0000-4000-8000-000000019992",
            promptMarkdown: "Second product-rule term.",
            acceptedLatex: ["x(x^2-4)^{-1/2}"],
            hintMarkdown:
              "Differentiate $(x^2-4)^{1/2}$ using the chain rule, then multiply by $x$."
          }
        ]
      },
      hints: [
        "For C4.2 Rules for differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001985",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000199",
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
        "For C4.2 Rules for differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001991",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000200",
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
        "For C4.2 Rules for differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001992",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000200",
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
        "For C4.2 Rules for differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001993",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.2-C: Choose the correct product rule.",
      promptLatex: "(fg)'",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001993-a",
          label: "A",
          bodyMarkdown: "The product rule is $(fg)'=f'g+fg'$."
        },
        {
          id: "00000007-0000-4000-8000-000000001993-b",
          label: "B",
          bodyMarkdown: "The product rule is $(fg)'=f'g'$."
        },
        {
          id: "00000007-0000-4000-8000-000000001993-c",
          label: "C",
          bodyMarkdown: "The product rule is $(fg)'=f'+g'$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001993-a"]
      },
      hints: [
        "For C4.2 Rules for differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001994",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.2-C: Fill the product and chain rule pieces for $f(x)=x(x^2-4)^{1/2}$.",
      promptLatex: "f(x)=x(x^2-4)^{1/2}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000020091",
            promptMarkdown: "First product-rule term.",
            acceptedLatex: ["(x^2-4)^{1/2}"],
            hintMarkdown: "Differentiate the first factor $x$ and leave the second."
          },
          {
            id: "00000012-0000-4000-8000-000000020092",
            promptMarkdown: "Second product-rule term.",
            acceptedLatex: ["x(x^2-4)^{-1/2}"],
            hintMarkdown:
              "Differentiate $(x^2-4)^{1/2}$ using the chain rule, then multiply by $x$."
          }
        ]
      },
      hints: [
        "For C4.2 Rules for differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001995",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000200",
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
        "For C4.2 Rules for differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000201",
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
        "For C4.3 Proofs of differentiation rules, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000201",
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
        "For C4.3 Proofs of differentiation rules, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C4.3-P: Choose the product-rule proof move.",
      promptLatex: "\\frac{(fg)(x+h)-(fg)(x)}{h}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002003-a",
          label: "A",
          bodyMarkdown:
            "Add and subtract $f(x)g(x+h)$ so the product difference splits into two derivative quotients."
        },
        {
          id: "00000007-0000-4000-8000-000000002003-b",
          label: "B",
          bodyMarkdown: "Cancel $f(x+h)$ with $f(x)$ before splitting."
        },
        {
          id: "00000007-0000-4000-8000-000000002003-c",
          label: "C",
          bodyMarkdown: "Assume $g(x+h)=g(x)$ before taking the limit."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002003-a"]
      },
      hints: [
        "For C4.3 Proofs of differentiation rules, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000202",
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
        "For C4.3 Proofs of differentiation rules, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000202",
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
        "For C4.3 Proofs of differentiation rules, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C4.3-H: Choose the product-rule proof move.",
      promptLatex: "\\frac{(fg)(x+h)-(fg)(x)}{h}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002013-a",
          label: "A",
          bodyMarkdown:
            "Add and subtract $f(x)g(x+h)$ so the product difference splits into two derivative quotients."
        },
        {
          id: "00000007-0000-4000-8000-000000002013-b",
          label: "B",
          bodyMarkdown: "Cancel $f(x+h)$ with $f(x)$ before splitting."
        },
        {
          id: "00000007-0000-4000-8000-000000002013-c",
          label: "C",
          bodyMarkdown: "Assume $g(x+h)=g(x)$ before taking the limit."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002013-a"]
      },
      hints: [
        "For C4.3 Proofs of differentiation rules, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000203",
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
        "For C4.4 Implicit differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000203",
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
        "For C4.4 Implicit differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.4-T: Choose the key implicit-differentiation rule.",
      promptLatex: "\\frac{d}{dx}g(y)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002023-a",
          label: "A",
          bodyMarkdown:
            "Every time a $y$ expression is differentiated with respect to $x$, the chain rule contributes $dy/dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000002023-b",
          label: "B",
          bodyMarkdown:
            "Treat $y$ as a constant when differentiating with respect to $x$."
        },
        {
          id: "00000007-0000-4000-8000-000000002023-c",
          label: "C",
          bodyMarkdown: "Differentiate $y^2$ as $2y$ with no chain-rule factor."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002023-a"]
      },
      hints: [
        "For C4.4 Implicit differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.4-T: Fill the implicit differentiation steps for $x^2-xy+y^2=6$.",
      promptLatex: "x^2-xy+y^2=6",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000020391",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["2x-y-x\\frac{dy}{dx}+2y\\frac{dy}{dx}=0"],
            hintMarkdown: "Use the product rule on $xy$ and the chain rule on $y^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000020392",
            promptMarkdown: "Expression for $dy/dx$.",
            acceptedLatex: ["\\frac{y-2x}{2y-x}"],
            hintMarkdown: "Collect the $dy/dx$ terms and solve."
          }
        ]
      },
      hints: [
        "For C4.4 Implicit differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000203",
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
        "For C4.4 Implicit differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000204",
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
        "For C4.4 Implicit differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000204",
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
        "For C4.4 Implicit differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.4-C: Choose the key implicit-differentiation rule.",
      promptLatex: "\\frac{d}{dx}g(y)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002033-a",
          label: "A",
          bodyMarkdown:
            "Every time a $y$ expression is differentiated with respect to $x$, the chain rule contributes $dy/dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000002033-b",
          label: "B",
          bodyMarkdown:
            "Treat $y$ as a constant when differentiating with respect to $x$."
        },
        {
          id: "00000007-0000-4000-8000-000000002033-c",
          label: "C",
          bodyMarkdown: "Differentiate $y^2$ as $2y$ with no chain-rule factor."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002033-a"]
      },
      hints: [
        "For C4.4 Implicit differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.4-C: Fill the implicit differentiation steps for $x^2-xy+y^2=6$.",
      promptLatex: "x^2-xy+y^2=6",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000020491",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["2x-y-x\\frac{dy}{dx}+2y\\frac{dy}{dx}=0"],
            hintMarkdown: "Use the product rule on $xy$ and the chain rule on $y^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000020492",
            promptMarkdown: "Expression for $dy/dx$.",
            acceptedLatex: ["\\frac{y-2x}{2y-x}"],
            hintMarkdown: "Collect the $dy/dx$ terms and solve."
          }
        ]
      },
      hints: [
        "For C4.4 Implicit differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000204",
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
        "For C4.4 Implicit differentiation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000205",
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
        "For C4.5 Differentiation, continuity and split functions, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000205",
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
        "For C4.5 Differentiation, continuity and split functions, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "C4.5-H: Choose the correct continuity/differentiability statement.",
      promptLatex: "|x|\\text{ at }0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002043-a",
          label: "A",
          bodyMarkdown:
            "Continuity at a point does not guarantee differentiability there."
        },
        {
          id: "00000007-0000-4000-8000-000000002043-b",
          label: "B",
          bodyMarkdown: "Every continuous function is differentiable."
        },
        {
          id: "00000007-0000-4000-8000-000000002043-c",
          label: "C",
          bodyMarkdown: "Every non-differentiable function is discontinuous."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002043-a"]
      },
      hints: [
        "For C4.5 Differentiation, continuity and split functions, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.5-H: Fill the split-function conditions for differentiability at $0$.",
      promptLatex: "f(x)=\\sin x\\ (x\\ge0),\\quad f(x)=x^2+bx+c\\ (x<0)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000020591",
            promptMarkdown: "Continuity condition.",
            acceptedLatex: ["c=0"],
            hintMarkdown: "First match the function values at the split point."
          },
          {
            id: "00000012-0000-4000-8000-000000020592",
            promptMarkdown: "Derivative matching condition.",
            acceptedLatex: ["b=1"],
            hintMarkdown:
              "Match the left derivative to the right derivative $\\cos0=1$."
          }
        ]
      },
      hints: [
        "For C4.5 Differentiation, continuity and split functions, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000205",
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
        "For C4.5 Differentiation, continuity and split functions, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000206",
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
        "For C4.5 Differentiation, continuity and split functions, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000206",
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
        "For C4.5 Differentiation, continuity and split functions, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "C4.5-C: Choose the correct continuity/differentiability statement.",
      promptLatex: "|x|\\text{ at }0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002053-a",
          label: "A",
          bodyMarkdown:
            "Continuity at a point does not guarantee differentiability there."
        },
        {
          id: "00000007-0000-4000-8000-000000002053-b",
          label: "B",
          bodyMarkdown: "Every continuous function is differentiable."
        },
        {
          id: "00000007-0000-4000-8000-000000002053-c",
          label: "C",
          bodyMarkdown: "Every non-differentiable function is discontinuous."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002053-a"]
      },
      hints: [
        "For C4.5 Differentiation, continuity and split functions, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.5-C: Fill the split-function conditions for differentiability at $0$.",
      promptLatex: "f(x)=\\sin x\\ (x\\ge0),\\quad f(x)=x^2+bx+c\\ (x<0)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000020691",
            promptMarkdown: "Continuity condition.",
            acceptedLatex: ["c=0"],
            hintMarkdown: "First match the function values at the split point."
          },
          {
            id: "00000012-0000-4000-8000-000000020692",
            promptMarkdown: "Derivative matching condition.",
            acceptedLatex: ["b=1"],
            hintMarkdown:
              "Match the left derivative to the right derivative $\\cos0=1$."
          }
        ]
      },
      hints: [
        "For C4.5 Differentiation, continuity and split functions, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000206",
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
        "For C4.5 Differentiation, continuity and split functions, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000207",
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
        "For C4.6 Function approximation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000207",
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
        "For C4.6 Function approximation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.6-T: Choose the reliable linear-approximation workflow.",
      promptLatex: "f(x)\\approx f(a)+f'(a)(x-a)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002063-a",
          label: "A",
          bodyMarkdown:
            "Choose a nearby input where $f(a)$ and $f'(a)$ are easy to compute, then use the tangent line."
        },
        {
          id: "00000007-0000-4000-8000-000000002063-b",
          label: "B",
          bodyMarkdown:
            "Always approximate by rounding the input and ignoring the derivative."
        },
        {
          id: "00000007-0000-4000-8000-000000002063-c",
          label: "C",
          bodyMarkdown:
            "Use a tangent line at the target input before knowing the exact value."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002063-a"]
      },
      hints: [
        "For C4.6 Function approximation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.6-T: Fill the tangent approximation for $\\sqrt[3]{8.01}$ at $8$.",
      promptLatex: "\\sqrt[3]{8.01}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000020791",
            promptMarkdown: "Derivative value at $8$.",
            acceptedLatex: ["\\frac{1}{12}"],
            hintMarkdown: "For $f(x)=x^{1/3}$, evaluate $f'(8)$."
          },
          {
            id: "00000012-0000-4000-8000-000000020792",
            promptMarkdown: "Linear approximation.",
            acceptedLatex: ["2+\\frac{0.01}{12}"],
            hintMarkdown: "Use $f(8)+f'(8)(8.01-8)$."
          }
        ]
      },
      hints: [
        "For C4.6 Function approximation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000207",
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
        "For C4.6 Function approximation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000208",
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
        "For C4.6 Function approximation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000208",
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
        "For C4.6 Function approximation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000208",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.6-C: Choose the reliable linear-approximation workflow.",
      promptLatex: "f(x)\\approx f(a)+f'(a)(x-a)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002073-a",
          label: "A",
          bodyMarkdown:
            "Choose a nearby input where $f(a)$ and $f'(a)$ are easy to compute, then use the tangent line."
        },
        {
          id: "00000007-0000-4000-8000-000000002073-b",
          label: "B",
          bodyMarkdown:
            "Always approximate by rounding the input and ignoring the derivative."
        },
        {
          id: "00000007-0000-4000-8000-000000002073-c",
          label: "C",
          bodyMarkdown:
            "Use a tangent line at the target input before knowing the exact value."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002073-a"]
      },
      hints: [
        "For C4.6 Function approximation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000208",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.6-C: Fill the tangent approximation for $\\sqrt[3]{8.01}$ at $8$.",
      promptLatex: "\\sqrt[3]{8.01}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000020891",
            promptMarkdown: "Derivative value at $8$.",
            acceptedLatex: ["\\frac{1}{12}"],
            hintMarkdown: "For $f(x)=x^{1/3}$, evaluate $f'(8)$."
          },
          {
            id: "00000012-0000-4000-8000-000000020892",
            promptMarkdown: "Linear approximation.",
            acceptedLatex: ["2+\\frac{0.01}{12}"],
            hintMarkdown: "Use $f(8)+f'(8)(8.01-8)$."
          }
        ]
      },
      hints: [
        "For C4.6 Function approximation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000208",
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
        "For C4.6 Function approximation, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000209",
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
        "For C4.7 Rates of change, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000209",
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
        "For C4.7 Rates of change, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000209",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.7-A: Choose the correct related-rates workflow.",
      promptLatex: "\\text{related rates}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002083-a",
          label: "A",
          bodyMarkdown:
            "Define variables, write known rates, write the relation, differentiate with respect to time, then substitute."
        },
        {
          id: "00000007-0000-4000-8000-000000002083-b",
          label: "B",
          bodyMarkdown: "Substitute all numbers first, then differentiate constants."
        },
        {
          id: "00000007-0000-4000-8000-000000002083-c",
          label: "C",
          bodyMarkdown:
            "Differentiate with respect to the wrong variable and ignore units."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002083-a"]
      },
      hints: [
        "For C4.7 Rates of change, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000209",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.7-A: Fill the moving-points related-rate calculation for $x=30$, $y=40$, $dx/dt=5$, $dy/dt=10$.",
      promptLatex: "s^2=x^2+y^2",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000020991",
            promptMarkdown: "Distance $s$ at the instant.",
            acceptedLatex: ["50"],
            hintMarkdown: "Use the $30$-$40$-$50$ triangle."
          },
          {
            id: "00000012-0000-4000-8000-000000020992",
            promptMarkdown: "Value of $ds/dt$.",
            acceptedLatex: ["11"],
            hintMarkdown: "Use $s\\frac{ds}{dt}=x\\frac{dx}{dt}+y\\frac{dy}{dt}$."
          }
        ]
      },
      hints: [
        "For C4.7 Rates of change, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000209",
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
        "For C4.7 Rates of change, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type using explicit calculator operators: use * for multiplication and sqrt() for roots, e.g., sqrt(25 - x^2)"
    },
    {
      id: "00000007-0000-4000-8000-000000002091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000210",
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
        "For C4.7 Rates of change, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000210",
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
        "For C4.7 Rates of change, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.7-C: Choose the correct related-rates workflow.",
      promptLatex: "\\text{related rates}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002093-a",
          label: "A",
          bodyMarkdown:
            "Define variables, write known rates, write the relation, differentiate with respect to time, then substitute."
        },
        {
          id: "00000007-0000-4000-8000-000000002093-b",
          label: "B",
          bodyMarkdown: "Substitute all numbers first, then differentiate constants."
        },
        {
          id: "00000007-0000-4000-8000-000000002093-c",
          label: "C",
          bodyMarkdown:
            "Differentiate with respect to the wrong variable and ignore units."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002093-a"]
      },
      hints: [
        "For C4.7 Rates of change, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C4.7-C: Fill the moving-points related-rate calculation for $x=30$, $y=40$, $dx/dt=5$, $dy/dt=10$.",
      promptLatex: "s^2=x^2+y^2",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000021091",
            promptMarkdown: "Distance $s$ at the instant.",
            acceptedLatex: ["50"],
            hintMarkdown: "Use the $30$-$40$-$50$ triangle."
          },
          {
            id: "00000012-0000-4000-8000-000000021092",
            promptMarkdown: "Value of $ds/dt$.",
            acceptedLatex: ["11"],
            hintMarkdown: "Use $s\\frac{ds}{dt}=x\\frac{dx}{dt}+y\\frac{dy}{dt}$."
          }
        ]
      },
      hints: [
        "For C4.7 Rates of change, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000210",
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
        "For C4.7 Rates of change, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type using explicit calculator operators: use * for multiplication and sqrt() for roots, e.g., sqrt(25 - x^2)"
    },
    {
      id: "00000007-0000-4000-8000-000000002101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000211",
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
        "For C4.8 Stationary points, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000211",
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
        "For C4.8 Stationary points, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.8-D: Choose the correct stationary-point warning.",
      promptLatex: "f'(c)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002103-a",
          label: "A",
          bodyMarkdown:
            "$f'(c)=0$ is necessary for an interior differentiable local extremum, but it is not sufficient."
        },
        {
          id: "00000007-0000-4000-8000-000000002103-b",
          label: "B",
          bodyMarkdown: "Every stationary point is a local maximum or minimum."
        },
        {
          id: "00000007-0000-4000-8000-000000002103-c",
          label: "C",
          bodyMarkdown: "Local extrema can never occur where the derivative is zero."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002103-a"]
      },
      hints: [
        "For C4.8 Stationary points, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C4.8-D: Fill the stationary-point calculation.",
      promptLatex: "f(x)=4x^5-5x^4-40x^3-2",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000021191",
            promptMarkdown: "Factored derivative.",
            acceptedLatex: ["20x^2(x+2)(x-3)"],
            hintMarkdown: "Differentiate and factor."
          },
          {
            id: "00000012-0000-4000-8000-000000021192",
            promptMarkdown: "Stationary $x$-values.",
            acceptedLatex: ["-2,0,3", "0,-2,3", "-2,3,0"],
            hintMarkdown: "Set each factor equal to zero."
          }
        ]
      },
      hints: [
        "For C4.8 Stationary points, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000211",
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
        "For C4.8 Stationary points, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000002111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000212",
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
        "For C4.8 Stationary points, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000212",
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
        "For C4.8 Stationary points, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C4.8-H: Choose the correct stationary-point warning.",
      promptLatex: "f'(c)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002113-a",
          label: "A",
          bodyMarkdown:
            "$f'(c)=0$ is necessary for an interior differentiable local extremum, but it is not sufficient."
        },
        {
          id: "00000007-0000-4000-8000-000000002113-b",
          label: "B",
          bodyMarkdown: "Every stationary point is a local maximum or minimum."
        },
        {
          id: "00000007-0000-4000-8000-000000002113-c",
          label: "C",
          bodyMarkdown: "Local extrema can never occur where the derivative is zero."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002113-a"]
      },
      hints: [
        "For C4.8 Stationary points, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000213",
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
        "For C4.8 Stationary points, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000213",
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
        "For C4.8 Stationary points, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C4.8-C: Choose the correct stationary-point warning.",
      promptLatex: "f'(c)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002123-a",
          label: "A",
          bodyMarkdown:
            "$f'(c)=0$ is necessary for an interior differentiable local extremum, but it is not sufficient."
        },
        {
          id: "00000007-0000-4000-8000-000000002123-b",
          label: "B",
          bodyMarkdown: "Every stationary point is a local maximum or minimum."
        },
        {
          id: "00000007-0000-4000-8000-000000002123-c",
          label: "C",
          bodyMarkdown: "Local extrema can never occur where the derivative is zero."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002123-a"]
      },
      hints: [
        "For C4.8 Stationary points, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C4.8-C: Fill the stationary-point calculation.",
      promptLatex: "f(x)=4x^5-5x^4-40x^3-2",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000021391",
            promptMarkdown: "Factored derivative.",
            acceptedLatex: ["20x^2(x+2)(x-3)"],
            hintMarkdown: "Differentiate and factor."
          },
          {
            id: "00000012-0000-4000-8000-000000021392",
            promptMarkdown: "Stationary $x$-values.",
            acceptedLatex: ["-2,0,3", "0,-2,3", "-2,3,0"],
            hintMarkdown: "Set each factor equal to zero."
          }
        ]
      },
      hints: [
        "For C4.8 Stationary points, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000213",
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
        "For C4.8 Stationary points, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000002131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000214",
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
        "For C4.9 Maple notes, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000214",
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
        "For C4.9 Maple notes, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C4.9-A: Choose the correct Maple habit for C4.",
      promptLatex: "\\texttt{diff}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002133-a",
          label: "A",
          bodyMarkdown:
            "Use Maple output as a computational check, then still identify the derivative rule and simplify."
        },
        {
          id: "00000007-0000-4000-8000-000000002133-b",
          label: "B",
          bodyMarkdown: "Maple output replaces the need to understand the chain rule."
        },
        {
          id: "00000007-0000-4000-8000-000000002133-c",
          label: "C",
          bodyMarkdown: "Maple cannot compute higher derivatives."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002133-a"]
      },
      hints: [
        "For C4.9 Maple notes, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000215",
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
        "For C4.P Problems for Chapter 4, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000215",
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
        "For C4.P Problems for Chapter 4, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C4.P-Q: Choose the safest C4 exam habit.",
      promptLatex: "\\text{C4 method choice}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002143-a",
          label: "A",
          bodyMarkdown:
            "Use first principles only when requested; otherwise choose the relevant rule or interpretation workflow."
        },
        {
          id: "00000007-0000-4000-8000-000000002143-b",
          label: "B",
          bodyMarkdown:
            "Use first principles for every derivative even when a rule is available."
        },
        {
          id: "00000007-0000-4000-8000-000000002143-c",
          label: "C",
          bodyMarkdown: "Ignore units and domain once a derivative has been computed."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002143-a"]
      },
      hints: [
        "For C4.P Problems for Chapter 4, decide which derivative tool the question needs: first principles (the difference quotient), a rule (product/quotient/chain), implicit differentiation, or a rate of change.",
        "Write that tool's formula with this question's functions substituted in before simplifying - keep every factor and sign visible.",
        "Work the matching example's steps: set up the quotient or rule, simplify the algebra, then isolate the derivative or target variable. Type the result in Maple-style input and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      title: "C4 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000001961",
        "00000007-0000-4000-8000-000000001962",
        "00000007-0000-4000-8000-000000001963",
        "00000007-0000-4000-8000-000000001964",
        "00000007-0000-4000-8000-000000001965",
        "00000007-0000-4000-8000-000000001971"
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
      id: "00000014-0000-4000-8000-000000000072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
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
      id: "00000014-0000-4000-8000-000000000073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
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
      id: "00000014-0000-4000-8000-000000000074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      widgetKey: "c4-secant-tangent",
      title: "C4: c4 secant tangent",
      promptMarkdown:
        "Use the c4 secant tangent to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      widgetKey: "c4-rules",
      title: "C4: c4 rules",
      promptMarkdown:
        "Use the c4 rules to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000076",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      widgetKey: "c4-product-rule-proof",
      title: "C4: c4 product rule proof",
      promptMarkdown:
        "Use the c4 product rule proof to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000077",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      widgetKey: "c4-implicit-diff",
      title: "C4: c4 implicit diff",
      promptMarkdown:
        "Use the c4 implicit diff to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000078",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      widgetKey: "c4-split",
      title: "C4: c4 split",
      promptMarkdown:
        "Use the c4 split to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000079",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      widgetKey: "c4-linear-approx",
      title: "C4: c4 linear approx",
      promptMarkdown:
        "Use the c4 linear approx to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000080",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      widgetKey: "c4-rates",
      title: "C4: c4 rates",
      promptMarkdown:
        "Use the c4 rates to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
      widgetKey: "c4-stationary",
      title: "C4: c4 stationary",
      promptMarkdown:
        "Use the c4 stationary to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000009",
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
      id: "00000010-0000-4000-8000-000000001961",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001961",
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
      id: "00000010-0000-4000-8000-000000001962",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001962",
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
      id: "00000010-0000-4000-8000-000000001963",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001963",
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
      id: "00000010-0000-4000-8000-000000001964",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001964",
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
      id: "00000010-0000-4000-8000-000000001965",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001965",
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
      id: "00000010-0000-4000-8000-000000001971",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001971",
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
      id: "00000010-0000-4000-8000-000000001972",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001972",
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
      id: "00000010-0000-4000-8000-000000001973",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001973",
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
      id: "00000010-0000-4000-8000-000000001974",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001974",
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
      id: "00000010-0000-4000-8000-000000001975",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001975",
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
      id: "00000010-0000-4000-8000-000000001981",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001981",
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
      id: "00000010-0000-4000-8000-000000001982",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001982",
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
      id: "00000010-0000-4000-8000-000000001983",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001983",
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
      id: "00000010-0000-4000-8000-000000001984",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001984",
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
      id: "00000010-0000-4000-8000-000000001985",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001985",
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
      id: "00000010-0000-4000-8000-000000001991",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001991",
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
      id: "00000010-0000-4000-8000-000000001992",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001992",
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
      id: "00000010-0000-4000-8000-000000001993",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001993",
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
      id: "00000010-0000-4000-8000-000000001994",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001994",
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
      id: "00000010-0000-4000-8000-000000001995",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001995",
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
      id: "00000010-0000-4000-8000-000000002001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002001",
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
      id: "00000010-0000-4000-8000-000000002002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002002",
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
      id: "00000010-0000-4000-8000-000000002003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002003",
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
      id: "00000010-0000-4000-8000-000000002011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002011",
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
      id: "00000010-0000-4000-8000-000000002012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002012",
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
      id: "00000010-0000-4000-8000-000000002013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002013",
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
      id: "00000010-0000-4000-8000-000000002021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002021",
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
      id: "00000010-0000-4000-8000-000000002022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002022",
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
      id: "00000010-0000-4000-8000-000000002023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002023",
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
      id: "00000010-0000-4000-8000-000000002024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002024",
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
      id: "00000010-0000-4000-8000-000000002025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002025",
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
      id: "00000010-0000-4000-8000-000000002031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002031",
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
      id: "00000010-0000-4000-8000-000000002032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002032",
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
      id: "00000010-0000-4000-8000-000000002033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002033",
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
      id: "00000010-0000-4000-8000-000000002034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002034",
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
      id: "00000010-0000-4000-8000-000000002035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002035",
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
      id: "00000010-0000-4000-8000-000000002041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002041",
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
      id: "00000010-0000-4000-8000-000000002042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002042",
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
      id: "00000010-0000-4000-8000-000000002043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002043",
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
      id: "00000010-0000-4000-8000-000000002044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002044",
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
      id: "00000010-0000-4000-8000-000000002045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002045",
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
      id: "00000010-0000-4000-8000-000000002051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002051",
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
      id: "00000010-0000-4000-8000-000000002052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002052",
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
      id: "00000010-0000-4000-8000-000000002053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002053",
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
      id: "00000010-0000-4000-8000-000000002054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002054",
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
      id: "00000010-0000-4000-8000-000000002055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002055",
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
      id: "00000010-0000-4000-8000-000000002061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002061",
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
      id: "00000010-0000-4000-8000-000000002062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002062",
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
      id: "00000010-0000-4000-8000-000000002063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002063",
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
      id: "00000010-0000-4000-8000-000000002064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002064",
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
      id: "00000010-0000-4000-8000-000000002065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002065",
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
      id: "00000010-0000-4000-8000-000000002071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002071",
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
      id: "00000010-0000-4000-8000-000000002072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002072",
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
      id: "00000010-0000-4000-8000-000000002073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002073",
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
      id: "00000010-0000-4000-8000-000000002074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002074",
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
      id: "00000010-0000-4000-8000-000000002075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002075",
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
      id: "00000010-0000-4000-8000-000000002081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002081",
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
      id: "00000010-0000-4000-8000-000000002082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002082",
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
      id: "00000010-0000-4000-8000-000000002083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002083",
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
      id: "00000010-0000-4000-8000-000000002084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002084",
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
      id: "00000010-0000-4000-8000-000000002085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002085",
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
      id: "00000010-0000-4000-8000-000000002091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002091",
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
      id: "00000010-0000-4000-8000-000000002092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002092",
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
      id: "00000010-0000-4000-8000-000000002093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002093",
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
      id: "00000010-0000-4000-8000-000000002094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002094",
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
      id: "00000010-0000-4000-8000-000000002095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002095",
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
      id: "00000010-0000-4000-8000-000000002101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002101",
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
      id: "00000010-0000-4000-8000-000000002102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002102",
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
      id: "00000010-0000-4000-8000-000000002103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002103",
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
      id: "00000010-0000-4000-8000-000000002104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002104",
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
      id: "00000010-0000-4000-8000-000000002105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002105",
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
      id: "00000010-0000-4000-8000-000000002111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002111",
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
      id: "00000010-0000-4000-8000-000000002112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002112",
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
      id: "00000010-0000-4000-8000-000000002113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002113",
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
      id: "00000010-0000-4000-8000-000000002121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002121",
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
      id: "00000010-0000-4000-8000-000000002122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002122",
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
      id: "00000010-0000-4000-8000-000000002123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002123",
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
      id: "00000010-0000-4000-8000-000000002124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002124",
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
      id: "00000010-0000-4000-8000-000000002125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002125",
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
      id: "00000010-0000-4000-8000-000000002131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002131",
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
      id: "00000010-0000-4000-8000-000000002132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002132",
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
      id: "00000010-0000-4000-8000-000000002133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002133",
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
      id: "00000010-0000-4000-8000-000000002141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002141",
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
      id: "00000010-0000-4000-8000-000000002142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002142",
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
      id: "00000010-0000-4000-8000-000000002143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002143",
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
    id: "00000008-0000-4000-8000-000000000009",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c4-boss",
    title: "C4 Boss Fight: Differentiable Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000009",
    questionIds: [
      "00000007-0000-4000-8000-000000001961",
      "00000007-0000-4000-8000-000000001962",
      "00000007-0000-4000-8000-000000001963",
      "00000007-0000-4000-8000-000000001965",
      "00000007-0000-4000-8000-000000001971",
      "00000007-0000-4000-8000-000000001972",
      "00000007-0000-4000-8000-000000001973",
      "00000007-0000-4000-8000-000000001975",
      "00000007-0000-4000-8000-000000001981",
      "00000007-0000-4000-8000-000000001982"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000010"],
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
      leafKey: "C4.1-D#197",
      code: "C4.1-D",
      chapterCode: "C4",
      sectionCode: "C4.1",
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
      widgetKey: "c4-secant-tangent",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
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
      leafKey: "C4.1-C#198",
      code: "C4.1-C",
      chapterCode: "C4",
      sectionCode: "C4.1",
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
      widgetKey: "c4-secant-tangent",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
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
      leafKey: "C4.2-H#199",
      code: "C4.2-H",
      chapterCode: "C4",
      sectionCode: "C4.2",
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
      widgetKey: "c4-rules",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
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
      leafKey: "C4.2-C#200",
      code: "C4.2-C",
      chapterCode: "C4",
      sectionCode: "C4.2",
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
      widgetKey: "c4-rules",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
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
      leafKey: "C4.3-P#201",
      code: "C4.3-P",
      chapterCode: "C4",
      sectionCode: "C4.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002001",
        "00000007-0000-4000-8000-000000002002",
        "00000007-0000-4000-8000-000000002003"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "c4-product-rule-proof",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002001",
        "00000007-0000-4000-8000-000000002002",
        "00000007-0000-4000-8000-000000002003"
      ]
    },
    {
      leafKey: "C4.3-H#202",
      code: "C4.3-H",
      chapterCode: "C4",
      sectionCode: "C4.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002011",
        "00000007-0000-4000-8000-000000002012",
        "00000007-0000-4000-8000-000000002013"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "c4-product-rule-proof",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002011",
        "00000007-0000-4000-8000-000000002012",
        "00000007-0000-4000-8000-000000002013"
      ]
    },
    {
      leafKey: "C4.4-T#203",
      code: "C4.4-T",
      chapterCode: "C4",
      sectionCode: "C4.4",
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
      widgetKey: "c4-implicit-diff",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002021",
        "00000007-0000-4000-8000-000000002022",
        "00000007-0000-4000-8000-000000002023",
        "00000007-0000-4000-8000-000000002025"
      ]
    },
    {
      leafKey: "C4.4-C#204",
      code: "C4.4-C",
      chapterCode: "C4",
      sectionCode: "C4.4",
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
      widgetKey: "c4-implicit-diff",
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
      leafKey: "C4.5-H#205",
      code: "C4.5-H",
      chapterCode: "C4",
      sectionCode: "C4.5",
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
      widgetKey: "c4-split",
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
      leafKey: "C4.5-C#206",
      code: "C4.5-C",
      chapterCode: "C4",
      sectionCode: "C4.5",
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
      widgetKey: "c4-split",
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
      leafKey: "C4.6-T#207",
      code: "C4.6-T",
      chapterCode: "C4",
      sectionCode: "C4.6",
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
      widgetKey: "c4-linear-approx",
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
      leafKey: "C4.6-C#208",
      code: "C4.6-C",
      chapterCode: "C4",
      sectionCode: "C4.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002071",
        "00000007-0000-4000-8000-000000002072",
        "00000007-0000-4000-8000-000000002073",
        "00000007-0000-4000-8000-000000002074",
        "00000007-0000-4000-8000-000000002075"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c4-linear-approx",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002071",
        "00000007-0000-4000-8000-000000002072",
        "00000007-0000-4000-8000-000000002073",
        "00000007-0000-4000-8000-000000002075"
      ]
    },
    {
      leafKey: "C4.7-A#209",
      code: "C4.7-A",
      chapterCode: "C4",
      sectionCode: "C4.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002081",
        "00000007-0000-4000-8000-000000002082",
        "00000007-0000-4000-8000-000000002083",
        "00000007-0000-4000-8000-000000002084",
        "00000007-0000-4000-8000-000000002085"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c4-rates",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002081",
        "00000007-0000-4000-8000-000000002082",
        "00000007-0000-4000-8000-000000002083",
        "00000007-0000-4000-8000-000000002085"
      ]
    },
    {
      leafKey: "C4.7-C#210",
      code: "C4.7-C",
      chapterCode: "C4",
      sectionCode: "C4.7",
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
      widgetKey: "c4-rates",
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
      leafKey: "C4.8-D#211",
      code: "C4.8-D",
      chapterCode: "C4",
      sectionCode: "C4.8",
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
      widgetKey: "c4-stationary",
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
      leafKey: "C4.8-H#212",
      code: "C4.8-H",
      chapterCode: "C4",
      sectionCode: "C4.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002111",
        "00000007-0000-4000-8000-000000002112",
        "00000007-0000-4000-8000-000000002113"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "c4-stationary",
      authoredOverlay: true,
      authoredReview: "C4 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002111",
        "00000007-0000-4000-8000-000000002112",
        "00000007-0000-4000-8000-000000002113"
      ]
    },
    {
      leafKey: "C4.8-C#213",
      code: "C4.8-C",
      chapterCode: "C4",
      sectionCode: "C4.8",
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
      widgetKey: "c4-stationary",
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
      leafKey: "C4.9-A#214",
      code: "C4.9-A",
      chapterCode: "C4",
      sectionCode: "C4.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002131",
        "00000007-0000-4000-8000-000000002132",
        "00000007-0000-4000-8000-000000002133"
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
        "00000007-0000-4000-8000-000000002131",
        "00000007-0000-4000-8000-000000002132",
        "00000007-0000-4000-8000-000000002133"
      ]
    },
    {
      leafKey: "C4.P-Q#215",
      code: "C4.P-Q",
      chapterCode: "C4",
      sectionCode: "C4.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002141",
        "00000007-0000-4000-8000-000000002142",
        "00000007-0000-4000-8000-000000002143"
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
        "00000007-0000-4000-8000-000000002141",
        "00000007-0000-4000-8000-000000002142",
        "00000007-0000-4000-8000-000000002143"
      ]
    }
  ]
};
