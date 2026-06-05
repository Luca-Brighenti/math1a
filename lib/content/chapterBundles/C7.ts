import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000012",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C7",
    strand: "calculus",
    title: "Curve Sketching",
    order: 12,
    topicIds: ["00000002-0000-4000-8000-000000000012"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C7",
        note: "C7"
      }
    ],
    summary: "Full-course study track for Curve Sketching."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000012",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C7",
    strand: "calculus",
    course: "shared",
    title: "Curve Sketching",
    summary:
      "graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes. vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features. checklist for sketching curves from a ...",
    order: 12,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000011"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000254",
      "00000003-0000-4000-8000-000000000255",
      "00000003-0000-4000-8000-000000000256",
      "00000003-0000-4000-8000-000000000257",
      "00000003-0000-4000-8000-000000000258",
      "00000003-0000-4000-8000-000000000259",
      "00000003-0000-4000-8000-000000000260",
      "00000003-0000-4000-8000-000000000261",
      "00000003-0000-4000-8000-000000000262",
      "00000003-0000-4000-8000-000000000263",
      "00000003-0000-4000-8000-000000000264",
      "00000003-0000-4000-8000-000000000265",
      "00000003-0000-4000-8000-000000000266",
      "00000003-0000-4000-8000-000000000267",
      "00000003-0000-4000-8000-000000000268",
      "00000003-0000-4000-8000-000000000269",
      "00000003-0000-4000-8000-000000000270",
      "00000003-0000-4000-8000-000000000271"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C7",
        note: "C7"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subLessons: [
    {
      id: "00000016-0000-4000-8000-000000000097",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.1",
      title: "Cartesian curves",
      summary:
        "graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes.",
      order: 1,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000254",
        "00000004-0000-4000-8000-000000000255",
        "00000004-0000-4000-8000-000000000256",
        "00000004-0000-4000-8000-000000000257",
        "00000004-0000-4000-8000-000000000258"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000254",
        "00000005-0000-4000-8000-000000000255",
        "00000005-0000-4000-8000-000000000256",
        "00000005-0000-4000-8000-000000000257",
        "00000005-0000-4000-8000-000000000258"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002531",
        "00000007-0000-4000-8000-000000002532",
        "00000007-0000-4000-8000-000000002533",
        "00000007-0000-4000-8000-000000002541",
        "00000007-0000-4000-8000-000000002542",
        "00000007-0000-4000-8000-000000002543",
        "00000007-0000-4000-8000-000000002544",
        "00000007-0000-4000-8000-000000002545",
        "00000007-0000-4000-8000-000000002551",
        "00000007-0000-4000-8000-000000002552",
        "00000007-0000-4000-8000-000000002553",
        "00000007-0000-4000-8000-000000002554",
        "00000007-0000-4000-8000-000000002555",
        "00000007-0000-4000-8000-000000002561",
        "00000007-0000-4000-8000-000000002562",
        "00000007-0000-4000-8000-000000002563",
        "00000007-0000-4000-8000-000000002564",
        "00000007-0000-4000-8000-000000002565",
        "00000007-0000-4000-8000-000000002571",
        "00000007-0000-4000-8000-000000002572",
        "00000007-0000-4000-8000-000000002573",
        "00000007-0000-4000-8000-000000002574",
        "00000007-0000-4000-8000-000000002575"
      ],
      quickCheckCount: 23
    },
    {
      id: "00000016-0000-4000-8000-000000000098",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.2",
      title: "Parametric curves",
      summary: "parametric curve; parameter; parametrisation of conics.",
      order: 2,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000259",
        "00000004-0000-4000-8000-000000000260",
        "00000004-0000-4000-8000-000000000261",
        "00000004-0000-4000-8000-000000000262",
        "00000004-0000-4000-8000-000000000263",
        "00000004-0000-4000-8000-000000000264"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000259",
        "00000005-0000-4000-8000-000000000260",
        "00000005-0000-4000-8000-000000000261",
        "00000005-0000-4000-8000-000000000262",
        "00000005-0000-4000-8000-000000000263",
        "00000005-0000-4000-8000-000000000264"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002581",
        "00000007-0000-4000-8000-000000002582",
        "00000007-0000-4000-8000-000000002583",
        "00000007-0000-4000-8000-000000002584",
        "00000007-0000-4000-8000-000000002585",
        "00000007-0000-4000-8000-000000002591",
        "00000007-0000-4000-8000-000000002592",
        "00000007-0000-4000-8000-000000002593",
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603",
        "00000007-0000-4000-8000-000000002604",
        "00000007-0000-4000-8000-000000002605",
        "00000007-0000-4000-8000-000000002611",
        "00000007-0000-4000-8000-000000002612",
        "00000007-0000-4000-8000-000000002613",
        "00000007-0000-4000-8000-000000002614",
        "00000007-0000-4000-8000-000000002615",
        "00000007-0000-4000-8000-000000002621",
        "00000007-0000-4000-8000-000000002622",
        "00000007-0000-4000-8000-000000002623",
        "00000007-0000-4000-8000-000000002624",
        "00000007-0000-4000-8000-000000002625",
        "00000007-0000-4000-8000-000000002631",
        "00000007-0000-4000-8000-000000002632",
        "00000007-0000-4000-8000-000000002633",
        "00000007-0000-4000-8000-000000002634",
        "00000007-0000-4000-8000-000000002635"
      ],
      quickCheckCount: 28
    },
    {
      id: "00000016-0000-4000-8000-000000000099",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.3",
      title: "Polar curves",
      summary: "polar coordinates; polar curve r=f(theta).",
      order: 3,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000265",
        "00000004-0000-4000-8000-000000000266",
        "00000004-0000-4000-8000-000000000267",
        "00000004-0000-4000-8000-000000000268",
        "00000004-0000-4000-8000-000000000269"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000265",
        "00000005-0000-4000-8000-000000000266",
        "00000005-0000-4000-8000-000000000267",
        "00000005-0000-4000-8000-000000000268",
        "00000005-0000-4000-8000-000000000269"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002641",
        "00000007-0000-4000-8000-000000002642",
        "00000007-0000-4000-8000-000000002643",
        "00000007-0000-4000-8000-000000002644",
        "00000007-0000-4000-8000-000000002645",
        "00000007-0000-4000-8000-000000002651",
        "00000007-0000-4000-8000-000000002652",
        "00000007-0000-4000-8000-000000002653",
        "00000007-0000-4000-8000-000000002654",
        "00000007-0000-4000-8000-000000002655",
        "00000007-0000-4000-8000-000000002661",
        "00000007-0000-4000-8000-000000002662",
        "00000007-0000-4000-8000-000000002663",
        "00000007-0000-4000-8000-000000002664",
        "00000007-0000-4000-8000-000000002665",
        "00000007-0000-4000-8000-000000002671",
        "00000007-0000-4000-8000-000000002672",
        "00000007-0000-4000-8000-000000002673",
        "00000007-0000-4000-8000-000000002674",
        "00000007-0000-4000-8000-000000002675",
        "00000007-0000-4000-8000-000000002681",
        "00000007-0000-4000-8000-000000002682",
        "00000007-0000-4000-8000-000000002683",
        "00000007-0000-4000-8000-000000002684",
        "00000007-0000-4000-8000-000000002685"
      ],
      quickCheckCount: 25
    },
    {
      id: "00000016-0000-4000-8000-000000000100",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.4",
      title: "Maple notes",
      summary: "Maple plotting for Cartesian, parametric, and polar curves.",
      order: 4,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000270"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000270"],
      questionIds: [
        "00000007-0000-4000-8000-000000002691",
        "00000007-0000-4000-8000-000000002692",
        "00000007-0000-4000-8000-000000002693"
      ],
      quickCheckCount: 3
    },
    {
      id: "00000016-0000-4000-8000-000000000101",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.P",
      title: "Problems for Chapter 7",
      summary:
        "Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordinates, polar calculus, Maple.",
      order: 5,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000271"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000271"],
      questionIds: [
        "00000007-0000-4000-8000-000000002701",
        "00000007-0000-4000-8000-000000002702",
        "00000007-0000-4000-8000-000000002703"
      ],
      quickCheckCount: 3
    }
  ],
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.1-T",
      title:
        "Topic: graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concav...",
      order: 254,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002531",
        "00000007-0000-4000-8000-000000002532",
        "00000007-0000-4000-8000-000000002533"
      ],
      lessonMarkdown:
        "What this means:\nA Cartesian curve is not just a collection of points.\n\nIt is the physical profile of a structural hull, $y=f(x)$.\n\nBuild the hull from its structure first — domain, symmetry, intercepts, asymptotes, then the calculus features.\n\nAn asymptote acts like an invisible wall: the curve bends to run alongside it, getting ever closer but never crossing.\n\nIn a Maple-style terminal, render the hull with `plot(f(x), x = a..b)`, which assumes $y$ depends entirely on $x$.\n\nThese sketched profiles are the same shapes engineers and scientists read whenever they need to see how one quantity varies with another.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.1-D",
      title: "Definitions: vertical/horizontal/oblique asymptote",
      order: 255,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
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
        "What this means:\nA vertical asymptote occurs when the curve becomes unbounded near a vertical line $x=a$. A horizontal asymptote records a finite long-run value. An oblique asymptote is a non-horizontal line $y=ax+b$ with $a\\ne0$ such that\n\n$$\\lim_{x\\to\\infty}(f(x)-(ax+b))=0.$$\n\nTurning points come from derivative sign changes. Concavity features come from the sign of $f''$ or from geometric reasoning.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000256",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.1-T",
      title: "Subtopic: checklist for sketching curves from a Cartesian equation",
      order: 256,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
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
        "What this means:\nThe Cartesian checklist becomes efficient when each feature has a purpose. Domain catches holes and vertical asymptotes. Symmetry reduces work: $f(-x)=f(x)$ gives even symmetry about the $y$-axis, while $f(-x)=-f(x)$ gives odd symmetry about the origin. Intercepts anchor the sketch. First and second derivatives refine turning points, monotonicity, and concavity.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000257",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.1-T",
      title: "Subtopic: oblique asymptotes and long-run linear behaviour",
      order: 257,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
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
        "What this means:\nFor rational functions where the numerator degree is one more than the denominator degree, polynomial division often reveals an oblique asymptote. For\n\n$$f(x)=\\frac{x^2-4}{x+1},$$\n\nwe rewrite\n\n$$f(x)=x-1-\\frac{3}{x+1}.$$\n\nThe remainder term tends to $0$, so $y=x-1$ is the oblique asymptote, while $x=-1$ is a vertical asymptote.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000258",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.1-C",
      title: "Worked examples: sketch Cartesian curves from calculus data",
      order: 258,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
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
        "What this means:\nA worked Cartesian sketch should combine algebraic anchors with derivative information. For $f(x)=xe^{-x^2}$, the function is odd and has intercept $(0,0)$. L'Hopital or dominance of $e^{x^2}$ gives $y=0$ as a horizontal asymptote. The derivative\n\n$$f'(x)=(1-2x^2)e^{-x^2}$$\n\nplaces stationary points at $x=\\pm1/\\sqrt2$.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000259",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.2-D",
      title: "Definitions: parametric curve",
      order: 259,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002581",
        "00000007-0000-4000-8000-000000002582",
        "00000007-0000-4000-8000-000000002583",
        "00000007-0000-4000-8000-000000002584",
        "00000007-0000-4000-8000-000000002585"
      ],
      lessonMarkdown:
        "What this means:\nIn a standard curve, $y$ reacts to $x$.\n\nIn a parametric system, $x$ and $y$ are no longer tied directly to each other.\n\nThey are independent horizontal and vertical thrusters, each driven by a master clock parameter $t$.\n\n$$x=x(t),\\qquad y=y(t).$$\n\nYou are not plotting a static shape — you are tracking a drone's live flight path second by second, with a recorded direction of travel.\n\nIn a Maple-style terminal, group the equations in explicit square brackets — `plot([x(t), y(t), t = a..b])`; miss the brackets and the engine crashes.\n\nThe same idea describes any motion over time, such as a robot's tool path or an object's flight path.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000260",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.2-T",
      title: "Subtopic: parametrisation of conic sections",
      order: 260,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002591",
        "00000007-0000-4000-8000-000000002592",
        "00000007-0000-4000-8000-000000002593"
      ],
      lessonMarkdown:
        "What this means:\nThe notes give standard parametrisations for conics. An ellipse\n\n$$\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$$\n\ncan be parametrised by\n\n$$x=a\\cos t,\\qquad y=b\\sin t,\\qquad 0\\le t\\le2\\pi.$$\n\nThis works because $\\cos^2t+\\sin^2t=1$.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.2-T",
      title: "Subtopic: calculus and parametric curves",
      order: 261,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603",
        "00000007-0000-4000-8000-000000002604",
        "00000007-0000-4000-8000-000000002605"
      ],
      lessonMarkdown:
        "What this means:\nFor a smooth parametric curve, the gradient can be found without eliminating the parameter. If $x'(t)\\ne0$, then\n\n$$\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}=\\frac{y'(t)}{x'(t)}.$$\n\nThis formula comes from the chain rule applied to $y=f(x(t))$.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.2-H",
      title:
        "Theorem/proposition family: dy/dx and higher derivative relationships for parametric curves",
      order: 262,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002611",
        "00000007-0000-4000-8000-000000002612",
        "00000007-0000-4000-8000-000000002613",
        "00000007-0000-4000-8000-000000002614",
        "00000007-0000-4000-8000-000000002615"
      ],
      lessonMarkdown:
        "What this means:\nThe parametric derivative proposition states: if $x(t)$ and $y(t)$ are differentiable and $x'(t)\\ne0$, then\n\n$$\\frac{dy}{dx}=\\frac{y'(t)}{x'(t)}.$$\n\nFor higher derivatives, differentiate $dy/dx$ with respect to $t$ and divide by $dx/dt$ again. Always find the parameter value for the requested point before substituting.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.2-A",
      title: "Application: cycloid and curve of fastest descent context",
      order: 263,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002621",
        "00000007-0000-4000-8000-000000002622",
        "00000007-0000-4000-8000-000000002623",
        "00000007-0000-4000-8000-000000002624",
        "00000007-0000-4000-8000-000000002625"
      ],
      lessonMarkdown:
        "What this means:\nThe cycloid is traced by a point on the rim of a circle rolling without slipping. For a circle of radius $r$ rolling along the $x$-axis, the locus is\n\n$$x=r(t-\\sin t),\\qquad y=r(1-\\cos t),\\qquad t\\ge0.$$\n\nThe notes connect the cycloid to the brachistochrone, the curve of fastest descent under gravity.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.2-C",
      title: "Worked examples: sketch parametric curves",
      order: 264,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002631",
        "00000007-0000-4000-8000-000000002632",
        "00000007-0000-4000-8000-000000002633",
        "00000007-0000-4000-8000-000000002634",
        "00000007-0000-4000-8000-000000002635"
      ],
      lessonMarkdown:
        "What this means:\nParametric sketches can be built from known shapes, parameter tables, and derivative information. The spiral example\n\n$$x=t^2\\cos t,\\qquad y=t^2\\sin t$$\n\nhas angle $t$ and radius $t^2$, so the point rotates while moving farther from the origin. Tables at $t=0,\\pi/2,\\pi,3\\pi/2,\\ldots$ anchor the sketch.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.3-D",
      title: "Definitions: polar coordinates",
      order: 265,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002641",
        "00000007-0000-4000-8000-000000002642",
        "00000007-0000-4000-8000-000000002643",
        "00000007-0000-4000-8000-000000002644",
        "00000007-0000-4000-8000-000000002645"
      ],
      lessonMarkdown:
        "What this means:\nStop thinking in square city grids.\n\nPolar coordinates drop you into a rotating radar turret.\n\nYou do not walk left or right — you spin the turret to an angle $\\theta$ and fire a laser out to a distance $r$.\n\n$$x=r\\cos\\theta,\\qquad y=r\\sin\\theta.$$\n\nA circle is not a complex equation here — it is just locking the laser distance and spinning the turret all the way around.\n\nIn a Maple-style terminal, sweep the turret with `polarplot(r(theta), theta = a..b)` from the `plots` package, and format exact angles with `Pi`.\n\nPolar coordinates are the natural choice for anything organised around a centre or built from rotation, such as radar sweeps and spirals.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000266",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.3-T",
      title: "Subtopic: basic sketches of polar curves",
      order: 266,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002651",
        "00000007-0000-4000-8000-000000002652",
        "00000007-0000-4000-8000-000000002653",
        "00000007-0000-4000-8000-000000002654",
        "00000007-0000-4000-8000-000000002655"
      ],
      lessonMarkdown:
        "What this means:\nA polar curve $r=f(\\theta)$ can often be sketched by first plotting $r$ against $\\theta$. Constant $r$ gives a circle centred at the origin. Constant $\\theta$ gives a ray from the origin. Symmetry checks help: if $f(-\\theta)=f(\\theta)$, the polar curve is symmetric about the $x$-axis.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000267",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.3-T",
      title: "Subtopic: sketching polar curves using calculus",
      order: 267,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002661",
        "00000007-0000-4000-8000-000000002662",
        "00000007-0000-4000-8000-000000002663",
        "00000007-0000-4000-8000-000000002664",
        "00000007-0000-4000-8000-000000002665"
      ],
      lessonMarkdown:
        "What this means:\nA polar curve can be treated as a parametric curve with parameter $\\theta$:\n\n$$x=r\\cos\\theta,\\qquad y=r\\sin\\theta.$$\n\nDifferentiating gives\n\n$$\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}.$$\n\nUse this to locate horizontal and vertical tangents after a basic sketch is already understood.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000268",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.3-H",
      title:
        "Theorem/formula family: Cartesian-polar conversion and calculus features for polar curves",
      order: 268,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002671",
        "00000007-0000-4000-8000-000000002672",
        "00000007-0000-4000-8000-000000002673",
        "00000007-0000-4000-8000-000000002674",
        "00000007-0000-4000-8000-000000002675"
      ],
      lessonMarkdown:
        "What this means:\nThe key polar formulae are the Cartesian conversions\n\n$$x=r\\cos\\theta,\\qquad y=r\\sin\\theta,\\qquad r^2=x^2+y^2,$$\n\nand the polar slope formula derived from parametric differentiation. Rather than memorising it alone, derive it from $x=r\\cos\\theta$ and $y=r\\sin\\theta$ so signs are correct.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000269",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.3-C",
      title: "Worked examples: sketch basic polar curves",
      order: 269,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002681",
        "00000007-0000-4000-8000-000000002682",
        "00000007-0000-4000-8000-000000002683",
        "00000007-0000-4000-8000-000000002684",
        "00000007-0000-4000-8000-000000002685"
      ],
      lessonMarkdown:
        "What this means:\nFor a polar worked example, first understand the $r$-values, symmetry, and zeros. Then use calculus only if the sketch needs tangent accuracy. For $r=1-\\sin\\theta$, $r=0$ at $\\theta=\\pi/2$ and $r=2$ at $\\theta=3\\pi/2$, giving a cardioid with a cusp at the origin.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000270",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.4-A",
      title: "Application: Maple plotting for Cartesian, parametric, and polar curves",
      order: 270,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002691",
        "00000007-0000-4000-8000-000000002692",
        "00000007-0000-4000-8000-000000002693"
      ],
      lessonMarkdown:
        "What this means:\nThe execution terminal does not have eyes.\n\nFeed a time-based parametric equation into a standard Cartesian plot command and the engine simply fails.\n\nYou must explicitly declare the coordinate system before pushing the render command.\n\n$$\\texttt{plot}(f(x),\\ x=a..b)\\quad\\text{Cartesian},\\qquad \\texttt{coords=polar}\\quad\\text{polar}.$$\n\nA standard plot is `plot(f(x), x = a..b)`, a parametric plot needs bracketed lists `plot([x(t), y(t), t = a..b])`, and a polar sweep uses `polarplot(...)` from the `plots` package.\n\nPick the command that matches the coordinate system, set up the curve by hand first, then render.\n\nThis is the discipline that keeps a multi-mode plotting script from crashing the render engine.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C7.P-Q",
      title:
        "Practice categories: Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordi...",
      order: 271,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002701",
        "00000007-0000-4000-8000-000000002702",
        "00000007-0000-4000-8000-000000002703"
      ],
      lessonMarkdown:
        "What this means:\nChapter 7 practice pulls all three curve types together.\n\nEvery curve question starts with one decision — which coordinate system is this?\n\n$$\\text{coordinate form}\\to\\text{features}\\to\\text{derivatives}\\to\\text{labelled sketch}.$$\n\nA Cartesian hull needs domain, symmetry, intercepts, asymptotes, and derivative features.\n\nA parametric flight path needs parameter values, direction, and $dy/dx$; a polar sweep needs conversion, $r$-anchors, and symmetry.\n\nIn a Maple-style terminal, match the command to the system — `plot(f(x), x = a..b)`, bracketed `plot([x(t), y(t), t = a..b])`, or `polarplot(...)`.\n\nMatching the method to the coordinate system is what lets you work through any curve question without a mode mismatch.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      inventoryCode: "C7.1-T",
      kind: "application",
      title: "C7.1 Cartesian Curve-Sketching Overview",
      bodyMarkdown:
        "What this means:\nA Cartesian curve is not just a collection of points.\n\nIt is the physical profile of a structural hull, $y=f(x)$.\n\nBuild the hull from its structure first — domain, symmetry, intercepts, asymptotes, then the calculus features.\n\nAn asymptote acts like an invisible wall: the curve bends to run alongside it, getting ever closer but never crossing.\n\nIn a Maple-style terminal, render the hull with `plot(f(x), x = a..b)`, which assumes $y$ depends entirely on $x$.\n\nThese sketched profiles are the same shapes engineers and scientists read whenever they need to see how one quantity varies with another.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA Cartesian curve is the familiar $y=f(x)$ graph, where the height $y$ is fully decided by the horizontal position $x$. Instead of plotting random points, you build the shape like a checklist: where is it allowed to live (domain), is it mirror-symmetric, where does it cross the axes (intercepts), and are there invisible walls it hugs but never touches (asymptotes)? An asymptote is like a guardrail the curve runs alongside forever, getting closer and closer but never crossing.\n\nWhy this matters:\nRunning this checklist lets you sketch any function's shape quickly and correctly, instead of guessing from a handful of plotted dots.",
      bodyLatex:
        "\\text{domain}\\to\\text{symmetry}\\to\\text{intercepts}\\to\\text{asymptotes}\\to\\text{calculus features}",
      visualDirective:
        "Drag the tracking node toward the vertical asymptote. Watch the telemetry scale infinitely upward as the curve is crushed against the invisible boundary wall, physically unable to breach the coordinate line.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c7-cartesian",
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
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      inventoryCode: "C7.1-D",
      kind: "definition",
      title: "C7.1 Sketching Features and Asymptotes",
      bodyMarkdown:
        "What this means:\nA vertical asymptote occurs when the curve becomes unbounded near a vertical line $x=a$. A horizontal asymptote records a finite long-run value. An oblique asymptote is a non-horizontal line $y=ax+b$ with $a\\ne0$ such that\n\n$$\\lim_{x\\to\\infty}(f(x)-(ax+b))=0.$$\n\nTurning points come from derivative sign changes. Concavity features come from the sign of $f''$ or from geometric reasoning.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA Cartesian curve is the familiar $y=f(x)$ graph, where the height $y$ is fully decided by the horizontal position $x$. Instead of plotting random points, you build the shape like a checklist: where is it allowed to live (domain), is it mirror-symmetric, where does it cross the axes (intercepts), and are there invisible walls it hugs but never touches (asymptotes)? An asymptote is like a guardrail the curve runs alongside forever, getting closer and closer but never crossing.\n\nWhy this matters:\nRunning this checklist lets you sketch any function's shape quickly and correctly, instead of guessing from a handful of plotted dots.",
      bodyLatex: "\\lim_{x\\to\\infty}(f(x)-(ax+b))=0",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c7-cartesian",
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
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      inventoryCode: "C7.1-T",
      kind: "application",
      title: "C7.1 Cartesian Sketching Checklist",
      bodyMarkdown:
        "What this means:\nThe Cartesian checklist becomes efficient when each feature has a purpose. Domain catches holes and vertical asymptotes. Symmetry reduces work: $f(-x)=f(x)$ gives even symmetry about the $y$-axis, while $f(-x)=-f(x)$ gives odd symmetry about the origin. Intercepts anchor the sketch. First and second derivatives refine turning points, monotonicity, and concavity.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA Cartesian curve is the familiar $y=f(x)$ graph, where the height $y$ is fully decided by the horizontal position $x$. Instead of plotting random points, you build the shape like a checklist: where is it allowed to live (domain), is it mirror-symmetric, where does it cross the axes (intercepts), and are there invisible walls it hugs but never touches (asymptotes)? An asymptote is like a guardrail the curve runs alongside forever, getting closer and closer but never crossing.\n\nWhy this matters:\nRunning this checklist lets you sketch any function's shape quickly and correctly, instead of guessing from a handful of plotted dots.",
      bodyLatex: "f(-x)=f(x),\\qquad f(-x)=-f(x)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c7-cartesian",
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
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      inventoryCode: "C7.1-T",
      kind: "definition",
      title: "C7.1 Oblique Asymptotes",
      bodyMarkdown:
        "What this means:\nFor rational functions where the numerator degree is one more than the denominator degree, polynomial division often reveals an oblique asymptote. For\n\n$$f(x)=\\frac{x^2-4}{x+1},$$\n\nwe rewrite\n\n$$f(x)=x-1-\\frac{3}{x+1}.$$\n\nThe remainder term tends to $0$, so $y=x-1$ is the oblique asymptote, while $x=-1$ is a vertical asymptote.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA Cartesian curve is the familiar $y=f(x)$ graph, where the height $y$ is fully decided by the horizontal position $x$. Instead of plotting random points, you build the shape like a checklist: where is it allowed to live (domain), is it mirror-symmetric, where does it cross the axes (intercepts), and are there invisible walls it hugs but never touches (asymptotes)? An asymptote is like a guardrail the curve runs alongside forever, getting closer and closer but never crossing.\n\nWhy this matters:\nRunning this checklist lets you sketch any function's shape quickly and correctly, instead of guessing from a handful of plotted dots.",
      bodyLatex: "\\frac{x^2-4}{x+1}=x-1-\\frac{3}{x+1}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c7-cartesian",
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
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      inventoryCode: "C7.1-C",
      kind: "computation",
      title: "C7.1 Cartesian Worked Sketches",
      bodyMarkdown:
        "What this means:\nA worked Cartesian sketch should combine algebraic anchors with derivative information. For $f(x)=xe^{-x^2}$, the function is odd and has intercept $(0,0)$. L'Hopital or dominance of $e^{x^2}$ gives $y=0$ as a horizontal asymptote. The derivative\n\n$$f'(x)=(1-2x^2)e^{-x^2}$$\n\nplaces stationary points at $x=\\pm1/\\sqrt2$.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA Cartesian curve is the familiar $y=f(x)$ graph, where the height $y$ is fully decided by the horizontal position $x$. Instead of plotting random points, you build the shape like a checklist: where is it allowed to live (domain), is it mirror-symmetric, where does it cross the axes (intercepts), and are there invisible walls it hugs but never touches (asymptotes)? An asymptote is like a guardrail the curve runs alongside forever, getting closer and closer but never crossing.\n\nWhy this matters:\nRunning this checklist lets you sketch any function's shape quickly and correctly, instead of guessing from a handful of plotted dots.",
      bodyLatex: "f(x)=xe^{-x^2}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c7-cartesian",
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
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      inventoryCode: "C7.2-D",
      kind: "definition",
      title: "C7.2 Parametric Curves",
      bodyMarkdown:
        "What this means:\nIn a standard curve, $y$ reacts to $x$.\n\nIn a parametric system, $x$ and $y$ are no longer tied directly to each other.\n\nThey are independent horizontal and vertical thrusters, each driven by a master clock parameter $t$.\n\n$$x=x(t),\\qquad y=y(t).$$\n\nYou are not plotting a static shape — you are tracking a drone's live flight path second by second, with a recorded direction of travel.\n\nIn a Maple-style terminal, group the equations in explicit square brackets — `plot([x(t), y(t), t = a..b])`; miss the brackets and the engine crashes.\n\nThe same idea describes any motion over time, such as a robot's tool path or an object's flight path.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a drone with two separate engines, one pushing it sideways and one pushing it up and down, both controlled by a single clock $t$. A parametric curve gives the position as $x=x(t)$ and $y=y(t)$, so instead of $y$ depending on $x$, both depend on time. This means you're tracing a path with a direction and a timeline, not just a static shape — the same point can even be revisited, and you know which way the curve was drawn.\n\nWhy this matters:\nThis unlocks curves that aren't ordinary functions (like a full circle or a loop) and lets you track motion over time, which is how robot toolpaths and orbits are programmed.",
      bodyLatex: "(x(t),y(t))",
      visualDirective:
        "Slide the independent 'Time (t)' throttle forward. Watch the separate horizontal and vertical thruster gauges dictate the exact live coordinate of the drone, tracing its 2D flight path across the HUD.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c7-parametric",
      questionIds: [
        "00000007-0000-4000-8000-000000002581",
        "00000007-0000-4000-8000-000000002582",
        "00000007-0000-4000-8000-000000002583",
        "00000007-0000-4000-8000-000000002584",
        "00000007-0000-4000-8000-000000002585"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000260",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      inventoryCode: "C7.2-T",
      kind: "definition",
      title: "C7.2 Parametrising Conic Sections",
      bodyMarkdown:
        "What this means:\nThe notes give standard parametrisations for conics. An ellipse\n\n$$\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$$\n\ncan be parametrised by\n\n$$x=a\\cos t,\\qquad y=b\\sin t,\\qquad 0\\le t\\le2\\pi.$$\n\nThis works because $\\cos^2t+\\sin^2t=1$.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a drone with two separate engines, one pushing it sideways and one pushing it up and down, both controlled by a single clock $t$. A parametric curve gives the position as $x=x(t)$ and $y=y(t)$, so instead of $y$ depending on $x$, both depend on time. This means you're tracing a path with a direction and a timeline, not just a static shape — the same point can even be revisited, and you know which way the curve was drawn.\n\nWhy this matters:\nThis unlocks curves that aren't ordinary functions (like a full circle or a loop) and lets you track motion over time, which is how robot toolpaths and orbits are programmed.",
      bodyLatex: "x=a\\cos t,\\qquad y=b\\sin t",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c7-parametric",
      questionIds: [
        "00000007-0000-4000-8000-000000002591",
        "00000007-0000-4000-8000-000000002592",
        "00000007-0000-4000-8000-000000002593"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      inventoryCode: "C7.2-T",
      kind: "application",
      title: "C7.2 Calculus with Parametric Curves",
      bodyMarkdown:
        "What this means:\nFor a smooth parametric curve, the gradient can be found without eliminating the parameter. If $x'(t)\\ne0$, then\n\n$$\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}=\\frac{y'(t)}{x'(t)}.$$\n\nThis formula comes from the chain rule applied to $y=f(x(t))$.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a drone with two separate engines, one pushing it sideways and one pushing it up and down, both controlled by a single clock $t$. A parametric curve gives the position as $x=x(t)$ and $y=y(t)$, so instead of $y$ depending on $x$, both depend on time. This means you're tracing a path with a direction and a timeline, not just a static shape — the same point can even be revisited, and you know which way the curve was drawn.\n\nWhy this matters:\nThis unlocks curves that aren't ordinary functions (like a full circle or a loop) and lets you track motion over time, which is how robot toolpaths and orbits are programmed.",
      bodyLatex: "\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c7-parametric",
      questionIds: [
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603",
        "00000007-0000-4000-8000-000000002604",
        "00000007-0000-4000-8000-000000002605"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      inventoryCode: "C7.2-H",
      kind: "theorem",
      title: "C7.2 Parametric Derivative Formula",
      bodyMarkdown:
        "What this means:\nThe parametric derivative proposition states: if $x(t)$ and $y(t)$ are differentiable and $x'(t)\\ne0$, then\n\n$$\\frac{dy}{dx}=\\frac{y'(t)}{x'(t)}.$$\n\nFor higher derivatives, differentiate $dy/dx$ with respect to $t$ and divide by $dx/dt$ again. Always find the parameter value for the requested point before substituting.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a drone with two separate engines, one pushing it sideways and one pushing it up and down, both controlled by a single clock $t$. A parametric curve gives the position as $x=x(t)$ and $y=y(t)$, so instead of $y$ depending on $x$, both depend on time. This means you're tracing a path with a direction and a timeline, not just a static shape — the same point can even be revisited, and you know which way the curve was drawn.\n\nWhy this matters:\nThis unlocks curves that aren't ordinary functions (like a full circle or a loop) and lets you track motion over time, which is how robot toolpaths and orbits are programmed.",
      bodyLatex: "\\frac{dy}{dx}=\\frac{y'(t)}{x'(t)}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c7-parametric",
      questionIds: [
        "00000007-0000-4000-8000-000000002611",
        "00000007-0000-4000-8000-000000002612",
        "00000007-0000-4000-8000-000000002613",
        "00000007-0000-4000-8000-000000002614",
        "00000007-0000-4000-8000-000000002615"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      inventoryCode: "C7.2-A",
      kind: "application",
      title: "C7.2 Cycloid and Brachistochrone Context",
      bodyMarkdown:
        "What this means:\nThe cycloid is traced by a point on the rim of a circle rolling without slipping. For a circle of radius $r$ rolling along the $x$-axis, the locus is\n\n$$x=r(t-\\sin t),\\qquad y=r(1-\\cos t),\\qquad t\\ge0.$$\n\nThe notes connect the cycloid to the brachistochrone, the curve of fastest descent under gravity.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a drone with two separate engines, one pushing it sideways and one pushing it up and down, both controlled by a single clock $t$. A parametric curve gives the position as $x=x(t)$ and $y=y(t)$, so instead of $y$ depending on $x$, both depend on time. This means you're tracing a path with a direction and a timeline, not just a static shape — the same point can even be revisited, and you know which way the curve was drawn.\n\nWhy this matters:\nThis unlocks curves that aren't ordinary functions (like a full circle or a loop) and lets you track motion over time, which is how robot toolpaths and orbits are programmed.",
      bodyLatex: "x=r(t-\\sin t),\\qquad y=r(1-\\cos t)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c7-parametric",
      questionIds: [
        "00000007-0000-4000-8000-000000002621",
        "00000007-0000-4000-8000-000000002622",
        "00000007-0000-4000-8000-000000002623",
        "00000007-0000-4000-8000-000000002624",
        "00000007-0000-4000-8000-000000002625"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      inventoryCode: "C7.2-C",
      kind: "computation",
      title: "C7.2 Parametric Worked Examples",
      bodyMarkdown:
        "What this means:\nParametric sketches can be built from known shapes, parameter tables, and derivative information. The spiral example\n\n$$x=t^2\\cos t,\\qquad y=t^2\\sin t$$\n\nhas angle $t$ and radius $t^2$, so the point rotates while moving farther from the origin. Tables at $t=0,\\pi/2,\\pi,3\\pi/2,\\ldots$ anchor the sketch.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a drone with two separate engines, one pushing it sideways and one pushing it up and down, both controlled by a single clock $t$. A parametric curve gives the position as $x=x(t)$ and $y=y(t)$, so instead of $y$ depending on $x$, both depend on time. This means you're tracing a path with a direction and a timeline, not just a static shape — the same point can even be revisited, and you know which way the curve was drawn.\n\nWhy this matters:\nThis unlocks curves that aren't ordinary functions (like a full circle or a loop) and lets you track motion over time, which is how robot toolpaths and orbits are programmed.",
      bodyLatex: "x=t^2\\cos t,\\qquad y=t^2\\sin t",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c7-parametric",
      questionIds: [
        "00000007-0000-4000-8000-000000002631",
        "00000007-0000-4000-8000-000000002632",
        "00000007-0000-4000-8000-000000002633",
        "00000007-0000-4000-8000-000000002634",
        "00000007-0000-4000-8000-000000002635"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      inventoryCode: "C7.3-D",
      kind: "definition",
      title: "C7.3 Polar Coordinates",
      bodyMarkdown:
        "What this means:\nStop thinking in square city grids.\n\nPolar coordinates drop you into a rotating radar turret.\n\nYou do not walk left or right — you spin the turret to an angle $\\theta$ and fire a laser out to a distance $r$.\n\n$$x=r\\cos\\theta,\\qquad y=r\\sin\\theta.$$\n\nA circle is not a complex equation here — it is just locking the laser distance and spinning the turret all the way around.\n\nIn a Maple-style terminal, sweep the turret with `polarplot(r(theta), theta = a..b)` from the `plots` package, and format exact angles with `Pi`.\n\nPolar coordinates are the natural choice for anything organised around a centre or built from rotation, such as radar sweeps and spirals.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nForget left-right-up-down grid walking; polar coordinates work like a radar turret that spins to an angle $\\theta$ and shoots out to a distance $r$. Every point is described by 'turn this far, then go out this far,' and you convert back to a normal grid with $$x=r\\cos\\theta,\\qquad y=r\\sin\\theta.$$ A circle becomes wonderfully simple here: just fix the distance $r$ and let the angle $\\theta$ sweep all the way around.\n\nWhy this matters:\nAnything built around a centre or that spins, like spirals, flower-petal shapes, and radar patterns, is far easier to describe by angle-and-distance than by an awkward $x$-$y$ equation.",
      bodyLatex: "x=r\\cos\\theta,\\qquad y=r\\sin\\theta",
      visualDirective:
        "Engage the turret tracking wheel. Watch the radar arm spin to the target angle, then watch the laser physically extend to lock onto the radial distance coordinate.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c7-polar",
      questionIds: [
        "00000007-0000-4000-8000-000000002641",
        "00000007-0000-4000-8000-000000002642",
        "00000007-0000-4000-8000-000000002643",
        "00000007-0000-4000-8000-000000002644",
        "00000007-0000-4000-8000-000000002645"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000266",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      inventoryCode: "C7.3-T",
      kind: "application",
      title: "C7.3 Basic Polar Sketches",
      bodyMarkdown:
        "What this means:\nA polar curve $r=f(\\theta)$ can often be sketched by first plotting $r$ against $\\theta$. Constant $r$ gives a circle centred at the origin. Constant $\\theta$ gives a ray from the origin. Symmetry checks help: if $f(-\\theta)=f(\\theta)$, the polar curve is symmetric about the $x$-axis.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nForget left-right-up-down grid walking; polar coordinates work like a radar turret that spins to an angle $\\theta$ and shoots out to a distance $r$. Every point is described by 'turn this far, then go out this far,' and you convert back to a normal grid with $$x=r\\cos\\theta,\\qquad y=r\\sin\\theta.$$ A circle becomes wonderfully simple here: just fix the distance $r$ and let the angle $\\theta$ sweep all the way around.\n\nWhy this matters:\nAnything built around a centre or that spins, like spirals, flower-petal shapes, and radar patterns, is far easier to describe by angle-and-distance than by an awkward $x$-$y$ equation.",
      bodyLatex: "r=f(\\theta)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c7-polar",
      questionIds: [
        "00000007-0000-4000-8000-000000002651",
        "00000007-0000-4000-8000-000000002652",
        "00000007-0000-4000-8000-000000002653",
        "00000007-0000-4000-8000-000000002654",
        "00000007-0000-4000-8000-000000002655"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000267",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      inventoryCode: "C7.3-T",
      kind: "application",
      title: "C7.3 Polar Curves with Calculus",
      bodyMarkdown:
        "What this means:\nA polar curve can be treated as a parametric curve with parameter $\\theta$:\n\n$$x=r\\cos\\theta,\\qquad y=r\\sin\\theta.$$\n\nDifferentiating gives\n\n$$\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}.$$\n\nUse this to locate horizontal and vertical tangents after a basic sketch is already understood.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nForget left-right-up-down grid walking; polar coordinates work like a radar turret that spins to an angle $\\theta$ and shoots out to a distance $r$. Every point is described by 'turn this far, then go out this far,' and you convert back to a normal grid with $$x=r\\cos\\theta,\\qquad y=r\\sin\\theta.$$ A circle becomes wonderfully simple here: just fix the distance $r$ and let the angle $\\theta$ sweep all the way around.\n\nWhy this matters:\nAnything built around a centre or that spins, like spirals, flower-petal shapes, and radar patterns, is far easier to describe by angle-and-distance than by an awkward $x$-$y$ equation.",
      bodyLatex:
        "\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c7-polar",
      questionIds: [
        "00000007-0000-4000-8000-000000002661",
        "00000007-0000-4000-8000-000000002662",
        "00000007-0000-4000-8000-000000002663",
        "00000007-0000-4000-8000-000000002664",
        "00000007-0000-4000-8000-000000002665"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000268",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      inventoryCode: "C7.3-H",
      kind: "theorem",
      title: "C7.3 Polar Conversion and Slope Formulae",
      bodyMarkdown:
        "What this means:\nThe key polar formulae are the Cartesian conversions\n\n$$x=r\\cos\\theta,\\qquad y=r\\sin\\theta,\\qquad r^2=x^2+y^2,$$\n\nand the polar slope formula derived from parametric differentiation. Rather than memorising it alone, derive it from $x=r\\cos\\theta$ and $y=r\\sin\\theta$ so signs are correct.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nForget left-right-up-down grid walking; polar coordinates work like a radar turret that spins to an angle $\\theta$ and shoots out to a distance $r$. Every point is described by 'turn this far, then go out this far,' and you convert back to a normal grid with $$x=r\\cos\\theta,\\qquad y=r\\sin\\theta.$$ A circle becomes wonderfully simple here: just fix the distance $r$ and let the angle $\\theta$ sweep all the way around.\n\nWhy this matters:\nAnything built around a centre or that spins, like spirals, flower-petal shapes, and radar patterns, is far easier to describe by angle-and-distance than by an awkward $x$-$y$ equation.",
      bodyLatex: "x=r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad r^2=x^2+y^2",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c7-polar",
      questionIds: [
        "00000007-0000-4000-8000-000000002671",
        "00000007-0000-4000-8000-000000002672",
        "00000007-0000-4000-8000-000000002673",
        "00000007-0000-4000-8000-000000002674",
        "00000007-0000-4000-8000-000000002675"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000269",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      inventoryCode: "C7.3-C",
      kind: "computation",
      title: "C7.3 Polar Worked Sketches",
      bodyMarkdown:
        "What this means:\nFor a polar worked example, first understand the $r$-values, symmetry, and zeros. Then use calculus only if the sketch needs tangent accuracy. For $r=1-\\sin\\theta$, $r=0$ at $\\theta=\\pi/2$ and $r=2$ at $\\theta=3\\pi/2$, giving a cardioid with a cusp at the origin.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nForget left-right-up-down grid walking; polar coordinates work like a radar turret that spins to an angle $\\theta$ and shoots out to a distance $r$. Every point is described by 'turn this far, then go out this far,' and you convert back to a normal grid with $$x=r\\cos\\theta,\\qquad y=r\\sin\\theta.$$ A circle becomes wonderfully simple here: just fix the distance $r$ and let the angle $\\theta$ sweep all the way around.\n\nWhy this matters:\nAnything built around a centre or that spins, like spirals, flower-petal shapes, and radar patterns, is far easier to describe by angle-and-distance than by an awkward $x$-$y$ equation.",
      bodyLatex: "r=1-\\sin\\theta",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c7-polar",
      questionIds: [
        "00000007-0000-4000-8000-000000002681",
        "00000007-0000-4000-8000-000000002682",
        "00000007-0000-4000-8000-000000002683",
        "00000007-0000-4000-8000-000000002684",
        "00000007-0000-4000-8000-000000002685"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000270",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      inventoryCode: "C7.4-A",
      kind: "application",
      title: "C7.4 Maple Plotting for Curves",
      bodyMarkdown:
        "What this means:\nThe execution terminal does not have eyes.\n\nFeed a time-based parametric equation into a standard Cartesian plot command and the engine simply fails.\n\nYou must explicitly declare the coordinate system before pushing the render command.\n\n$$\\texttt{plot}(f(x),\\ x=a..b)\\quad\\text{Cartesian},\\qquad \\texttt{coords=polar}\\quad\\text{polar}.$$\n\nA standard plot is `plot(f(x), x = a..b)`, a parametric plot needs bracketed lists `plot([x(t), y(t), t = a..b])`, and a polar sweep uses `polarplot(...)` from the `plots` package.\n\nPick the command that matches the coordinate system, set up the curve by hand first, then render.\n\nThis is the discipline that keeps a multi-mode plotting script from crashing the render engine.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is about telling Maple which kind of plot you mean, because the terminal can't see your curve and will just crash if the command doesn't match. There are three matching commands: an ordinary graph is `plot(f(x), x = a..b)`, a time-driven parametric path needs a bracketed list `plot([x(t), y(t), t = a..b])`, and an angle-based polar curve uses `polarplot(...)` from the `plots` package. The rule is simply: identify the coordinate system first, then pick the command that fits it.\n\nWhy this matters:\nMatching the command to the curve type is the difference between a clean picture and a failed render, and it's the practical skill that ties the whole chapter's curve-drawing together.",
      bodyLatex: "\\texttt{coords=polar}",
      visualDirective:
        "Use the interactive rendering macro chart below to practice formatting standard plots, bracketed parametric plots, and polar sweeps before submitting the final system visualization.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000002691",
        "00000007-0000-4000-8000-000000002692",
        "00000007-0000-4000-8000-000000002693"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      inventoryCode: "C7.P-Q",
      kind: "computation",
      title: "C7 Practice Strategy",
      bodyMarkdown:
        "What this means:\nChapter 7 practice pulls all three curve types together.\n\nEvery curve question starts with one decision — which coordinate system is this?\n\n$$\\text{coordinate form}\\to\\text{features}\\to\\text{derivatives}\\to\\text{labelled sketch}.$$\n\nA Cartesian hull needs domain, symmetry, intercepts, asymptotes, and derivative features.\n\nA parametric flight path needs parameter values, direction, and $dy/dx$; a polar sweep needs conversion, $r$-anchors, and symmetry.\n\nIn a Maple-style terminal, match the command to the system — `plot(f(x), x = a..b)`, bracketed `plot([x(t), y(t), t = a..b])`, or `polarplot(...)`.\n\nMatching the method to the coordinate system is what lets you work through any curve question without a mode mismatch.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is a grab-bag of Chapter 7 curve-sketching problems, and the very first decision is always: which coordinate system is this — ordinary $y=f(x)$, parametric $(x(t),y(t))$, or polar $(r,\\theta)$? Once you've named it, each type has its own checklist: a Cartesian curve needs domain, symmetry, intercepts, and asymptotes; a parametric path needs direction and key $t$-values; a polar curve needs converting and finding where $r$ is largest or zero. Spot the system first, then run the matching recipe.\n\nWhy this matters:\nGetting the 'which system?' question right at the start means you apply the correct tools and never waste time forcing a polar or parametric curve into the wrong method.",
      bodyLatex:
        "\\text{coordinate form}\\to\\text{features}\\to\\text{derivatives}\\to\\text{labelled sketch}",
      visualDirective:
        "Use the interactive rendering macro chart below to identify each curve's coordinate system and run its matching standard, parametric, or polar render command.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000002701",
        "00000007-0000-4000-8000-000000002702",
        "00000007-0000-4000-8000-000000002703"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      inventoryCode: "C7.1-T",
      title: "Plan a sketch before drawing",
      promptMarkdown: "List the first decisions for sketching a Cartesian curve.",
      stepsMarkdown: [
        "Find the domain and excluded points.",
        "Check symmetry and intercepts.",
        "Find asymptotes before using derivatives for local shape."
      ],
      conclusionMarkdown:
        "The reliable order is domain, symmetry/intercepts, asymptotes, then derivative information.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      inventoryCode: "C7.1-D",
      title: "Identify an oblique asymptote",
      promptMarkdown:
        "Show that $y=x+1$ is an oblique asymptote for $f(x)=x+1+\\frac{2}{x-2}$.",
      stepsMarkdown: [
        "Compute the difference $f(x)-(x+1)=\\frac{2}{x-2}$.",
        "Take the limit as $x\\to\\infty$.",
        "The difference tends to $0$."
      ],
      conclusionMarkdown: "Therefore $y=x+1$ is an oblique asymptote.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000256",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      inventoryCode: "C7.1-T",
      title: "Use odd symmetry",
      promptMarkdown: "Explain why $f(x)=xe^{-x^2}$ is odd.",
      stepsMarkdown: [
        "Substitute $-x$ into the formula.",
        "$f(-x)=(-x)e^{-(-x)^2}=-xe^{-x^2}$.",
        "Compare with $-f(x)$."
      ],
      conclusionMarkdown: "Since $f(-x)=-f(x)$, the graph has origin symmetry.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000257",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      inventoryCode: "C7.1-T",
      title: "Find the oblique asymptote by division",
      promptMarkdown: "Find the oblique asymptote of $f(x)=\\frac{x^2-4}{x+1}$.",
      stepsMarkdown: [
        "Divide $x^2-4$ by $x+1$.",
        "Get quotient $x-1$ and remainder $-3$.",
        "The remainder term $-3/(x+1)$ tends to $0$."
      ],
      conclusionMarkdown: "The oblique asymptote is $y=x-1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000258",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      inventoryCode: "C7.1-C",
      title: "Sketch $xe^{-x^2}$",
      promptMarkdown: "Identify the main sketching features of $f(x)=xe^{-x^2}$.",
      stepsMarkdown: [
        "Domain is all real numbers and the function is odd.",
        "The only intercept is $(0,0)$.",
        "$f'(x)=0$ at $x=\\pm1/\\sqrt2$, and $y=0$ is a horizontal asymptote."
      ],
      conclusionMarkdown:
        "The sketch has origin symmetry, approaches the $x$-axis at both ends, and has one positive peak and one negative trough.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000259",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      inventoryCode: "C7.2-D",
      title: "Eliminate the parameter in projectile motion",
      promptMarkdown:
        "Given $x(t)=20t$ and $y(t)=50-5t^2$, find the Cartesian equation.",
      stepsMarkdown: [
        "From $x=20t$, get $t=x/20$.",
        "Substitute into $y=50-5t^2$.",
        "Simplify the square."
      ],
      conclusionMarkdown: "The trajectory is $y=50-\\frac{x^2}{80}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000260",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      inventoryCode: "C7.2-T",
      title: "Verify an ellipse parametrisation",
      promptMarkdown: "Show that $x=a\\cos t$, $y=b\\sin t$ lies on the ellipse.",
      stepsMarkdown: [
        "Compute $x^2/a^2=\\cos^2t$.",
        "Compute $y^2/b^2=\\sin^2t$.",
        "Add the two expressions."
      ],
      conclusionMarkdown: "$x^2/a^2+y^2/b^2=1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      inventoryCode: "C7.2-T",
      title: "Use a parameter to find a tangent slope",
      promptMarkdown: "For $x=t^2-1$, $y=t^3+2t$, find $dy/dx$.",
      stepsMarkdown: [
        "Differentiate $x$ and $y$ with respect to $t$.",
        "$x'(t)=2t$ and $y'(t)=3t^2+2$.",
        "Divide $y'(t)$ by $x'(t)$ where $t\\ne0$."
      ],
      conclusionMarkdown: "$\\frac{dy}{dx}=\\frac{3t^2+2}{2t}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      inventoryCode: "C7.2-H",
      title: "Find a tangent at a specified point",
      promptMarkdown: "Find the tangent to $x=t^2-1$, $y=t^3+2t$ at $(0,3)$.",
      stepsMarkdown: [
        "The point $(0,3)$ occurs at $t=1$.",
        "$dy/dx=(3t^2+2)/(2t)$.",
        "At $t=1$, the slope is $5/2$."
      ],
      conclusionMarkdown: "The tangent is $y=\\frac52x+3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      inventoryCode: "C7.2-A",
      title: "Write the cycloid parametrisation",
      promptMarkdown:
        "State the cycloid parametrisation for a rolling circle of radius $r$.",
      stepsMarkdown: [
        "A rolling distance of $rt$ moves the centre horizontally.",
        "The point on the rim contributes $-r\\sin t$ horizontally.",
        "The vertical displacement after shifting up is $r(1-\\cos t)$."
      ],
      conclusionMarkdown: "$x=r(t-\\sin t)$ and $y=r(1-\\cos t)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      inventoryCode: "C7.2-C",
      title: "Recognise a spiral from polar-style parametrics",
      promptMarkdown: "Explain why $x=t^2\\cos t$, $y=t^2\\sin t$ gives a spiral.",
      stepsMarkdown: [
        "Compare with $x=r\\cos t$, $y=r\\sin t$.",
        "Here the radius is $r=t^2$.",
        "As $t$ increases, the angle turns and the radius grows."
      ],
      conclusionMarkdown: "The curve winds around the origin while moving outward.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      inventoryCode: "C7.3-D",
      title: "Convert from polar to Cartesian",
      promptMarkdown: "Convert $(2,\\pi/4)$ to Cartesian coordinates.",
      stepsMarkdown: [
        "Use $x=2\\cos(\\pi/4)$.",
        "Use $y=2\\sin(\\pi/4)$.",
        "Simplify the square-root values."
      ],
      conclusionMarkdown: "The point is $(\\sqrt2,\\sqrt2)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000266",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      inventoryCode: "C7.3-T",
      title: "Convert a simple polar circle",
      promptMarkdown: "Show that $r=2\\sin\\theta$ is a circle.",
      stepsMarkdown: [
        "Multiply by $r$ to get $r^2=2r\\sin\\theta$.",
        "Use $r^2=x^2+y^2$ and $r\\sin\\theta=y$.",
        "Complete the square."
      ],
      conclusionMarkdown: "$x^2+(y-1)^2=1$, a circle centred at $(0,1)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000267",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      inventoryCode: "C7.3-T",
      title: "Set up the derivative for a cardioid",
      promptMarkdown: "For $r=1-\\sin\\theta$, write $x(\\theta)$ and $y(\\theta)$.",
      stepsMarkdown: [
        "Use $x=r\\cos\\theta$.",
        "Use $y=r\\sin\\theta$.",
        "Substitute $r=1-\\sin\\theta$."
      ],
      conclusionMarkdown:
        "$x=(1-\\sin\\theta)\\cos\\theta$ and $y=(1-\\sin\\theta)\\sin\\theta$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000268",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      inventoryCode: "C7.3-H",
      title: "Derive the polar slope numerator and denominator",
      promptMarkdown:
        "Differentiate $x=r\\cos\\theta$ and $y=r\\sin\\theta$ with respect to $\\theta$.",
      stepsMarkdown: [
        "$dx/d\\theta=(dr/d\\theta)\\cos\\theta-r\\sin\\theta$.",
        "$dy/d\\theta=(dr/d\\theta)\\sin\\theta+r\\cos\\theta$.",
        "Divide $dy/d\\theta$ by $dx/d\\theta$."
      ],
      conclusionMarkdown:
        "$\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000269",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      inventoryCode: "C7.3-C",
      title: "Sketch a cardioid from values",
      promptMarkdown: "Find the key $r$-values for $r=1-\\sin\\theta$.",
      stepsMarkdown: [
        "At $\\theta=0$, $r=1$.",
        "At $\\theta=\\pi/2$, $r=0$.",
        "At $\\theta=3\\pi/2$, $r=2$."
      ],
      conclusionMarkdown:
        "These anchors produce a downward cardioid with a cusp at the origin.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000270",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      inventoryCode: "C7.4-A",
      title: "Select the polar plotting option",
      promptMarkdown: "What Maple option requests polar coordinates in a plot?",
      stepsMarkdown: [
        "Write the radial expression and angle range.",
        "Pass the coordinate system as a plot option.",
        "Remember that Maple may plot negative $r$ values."
      ],
      conclusionMarkdown: "Use $\\texttt{coords=polar}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      inventoryCode: "C7.P-Q",
      title: "Choose a sketching workflow",
      promptMarkdown: "Write a chapter-wide curve-sketching checklist.",
      stepsMarkdown: [
        "Identify whether the curve is Cartesian, parametric, or polar.",
        "Find anchors: domain, intercepts, parameter values, or polar radii.",
        "Use derivatives to refine slope, turning points, and tangents."
      ],
      conclusionMarkdown:
        "A polished sketch is evidence-driven: every visible feature should come from a calculation or symmetry.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      inventoryCode: "C7.1-T",
      title: "Practice set: C7.1-T",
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
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      inventoryCode: "C7.1-D",
      title: "Practice set: C7.1-D",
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
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000256",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      inventoryCode: "C7.1-T",
      title: "Practice set: C7.1-T",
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
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000257",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      inventoryCode: "C7.1-T",
      title: "Practice set: C7.1-T",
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
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000258",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      inventoryCode: "C7.1-C",
      title: "Practice set: C7.1-C",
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
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000259",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      inventoryCode: "C7.2-D",
      title: "Practice set: C7.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002581",
        "00000007-0000-4000-8000-000000002582",
        "00000007-0000-4000-8000-000000002583",
        "00000007-0000-4000-8000-000000002584",
        "00000007-0000-4000-8000-000000002585"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000260",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      inventoryCode: "C7.2-T",
      title: "Practice set: C7.2-T",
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
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      inventoryCode: "C7.2-T",
      title: "Practice set: C7.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603",
        "00000007-0000-4000-8000-000000002604",
        "00000007-0000-4000-8000-000000002605"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      inventoryCode: "C7.2-H",
      title: "Practice set: C7.2-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002611",
        "00000007-0000-4000-8000-000000002612",
        "00000007-0000-4000-8000-000000002613",
        "00000007-0000-4000-8000-000000002614",
        "00000007-0000-4000-8000-000000002615"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      inventoryCode: "C7.2-A",
      title: "Practice set: C7.2-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002621",
        "00000007-0000-4000-8000-000000002622",
        "00000007-0000-4000-8000-000000002623",
        "00000007-0000-4000-8000-000000002624",
        "00000007-0000-4000-8000-000000002625"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      inventoryCode: "C7.2-C",
      title: "Practice set: C7.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002631",
        "00000007-0000-4000-8000-000000002632",
        "00000007-0000-4000-8000-000000002633",
        "00000007-0000-4000-8000-000000002634",
        "00000007-0000-4000-8000-000000002635"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      inventoryCode: "C7.3-D",
      title: "Practice set: C7.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002641",
        "00000007-0000-4000-8000-000000002642",
        "00000007-0000-4000-8000-000000002643",
        "00000007-0000-4000-8000-000000002644",
        "00000007-0000-4000-8000-000000002645"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000266",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      inventoryCode: "C7.3-T",
      title: "Practice set: C7.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002651",
        "00000007-0000-4000-8000-000000002652",
        "00000007-0000-4000-8000-000000002653",
        "00000007-0000-4000-8000-000000002654",
        "00000007-0000-4000-8000-000000002655"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000267",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      inventoryCode: "C7.3-T",
      title: "Practice set: C7.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002661",
        "00000007-0000-4000-8000-000000002662",
        "00000007-0000-4000-8000-000000002663",
        "00000007-0000-4000-8000-000000002664",
        "00000007-0000-4000-8000-000000002665"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000268",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      inventoryCode: "C7.3-H",
      title: "Practice set: C7.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002671",
        "00000007-0000-4000-8000-000000002672",
        "00000007-0000-4000-8000-000000002673",
        "00000007-0000-4000-8000-000000002674",
        "00000007-0000-4000-8000-000000002675"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000269",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      inventoryCode: "C7.3-C",
      title: "Practice set: C7.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002681",
        "00000007-0000-4000-8000-000000002682",
        "00000007-0000-4000-8000-000000002683",
        "00000007-0000-4000-8000-000000002684",
        "00000007-0000-4000-8000-000000002685"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000270",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      inventoryCode: "C7.4-A",
      title: "Practice set: C7.4-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002691",
        "00000007-0000-4000-8000-000000002692",
        "00000007-0000-4000-8000-000000002693"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      inventoryCode: "C7.P-Q",
      title: "Practice set: C7.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000002701",
        "00000007-0000-4000-8000-000000002702",
        "00000007-0000-4000-8000-000000002703"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000002531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C7.1-T: Type the definition condition for an oblique asymptote.",
      promptLatex: "y=ax+b",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim_{x\\to\\infty}(f(x)-(ax+b))=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The graph approaches the line when the vertical difference tends to zero.",
      solutionLatex: "\\lim_{x\\to\\infty}(f(x)-(ax+b))=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "application",
        "C7.1-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000002532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown: "C7.1-T: Enter the $x$-value of the vertical asymptote.",
      promptLatex: "f(x)=\\frac{x^2-4}{x+1}",
      validation: {
        kind: "numeric",
        expected: -1,
        tolerance: 0.001
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The denominator is zero at $x=-1$.",
      solutionLatex: "-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "application",
        "C7.1-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C7.1-T: Choose the safest first step for a Cartesian sketch.",
      promptLatex: "y=f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002533-a",
          label: "A",
          bodyMarkdown:
            "Find the domain before intercepts, asymptotes, or calculus features."
        },
        {
          id: "00000007-0000-4000-8000-000000002533-b",
          label: "B",
          bodyMarkdown: "Differentiate before checking where the formula is defined."
        },
        {
          id: "00000007-0000-4000-8000-000000002533-c",
          label: "C",
          bodyMarkdown: "Draw the curve first, then choose asymptotes to match it."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002533-a"]
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Domain restrictions control holes, endpoints, and vertical asymptotes.",
      solutionLatex: "\\text{find the domain first}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "application",
        "C7.1-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.1-D: Type the definition condition for an oblique asymptote.",
      promptLatex: "y=ax+b",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim_{x\\to\\infty}(f(x)-(ax+b))=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The graph approaches the line when the vertical difference tends to zero.",
      solutionLatex: "\\lim_{x\\to\\infty}(f(x)-(ax+b))=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "definition",
        "C7.1-D",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000002542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C7.1-D: Enter the $x$-value of the vertical asymptote.",
      promptLatex: "f(x)=\\frac{x^2-4}{x+1}",
      validation: {
        kind: "numeric",
        expected: -1,
        tolerance: 0.001
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The denominator is zero at $x=-1$.",
      solutionLatex: "-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "definition",
        "C7.1-D",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.1-D: Choose the safest first step for a Cartesian sketch.",
      promptLatex: "y=f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002543-a",
          label: "A",
          bodyMarkdown:
            "Find the domain before intercepts, asymptotes, or calculus features."
        },
        {
          id: "00000007-0000-4000-8000-000000002543-b",
          label: "B",
          bodyMarkdown: "Differentiate before checking where the formula is defined."
        },
        {
          id: "00000007-0000-4000-8000-000000002543-c",
          label: "C",
          bodyMarkdown: "Draw the curve first, then choose asymptotes to match it."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002543-a"]
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Domain restrictions control holes, endpoints, and vertical asymptotes.",
      solutionLatex: "\\text{find the domain first}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "definition",
        "C7.1-D",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.1-D: Fill the oblique-asymptote calculation.",
      promptLatex: "\\frac{x^2-4}{x+1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000025591",
            promptMarkdown: "Rewritten expression.",
            acceptedLatex: ["x-1-\\frac{3}{x+1}"],
            hintMarkdown: "Divide $x^2-4$ by $x+1$."
          },
          {
            id: "00000012-0000-4000-8000-000000025592",
            promptMarkdown: "Limit of the remainder term.",
            acceptedLatex: ["0"],
            hintMarkdown: "Take the limit of $-3/(x+1)$ as $x\\to\\infty$."
          },
          {
            id: "00000012-0000-4000-8000-000000025593",
            promptMarkdown: "Oblique asymptote.",
            acceptedLatex: ["y=x-1"],
            hintMarkdown: "Use the quotient part as the asymptote."
          }
        ]
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The remainder tends to zero, so the line is asymptotic.",
      solutionLatex: "y=x-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "definition",
        "C7.1-D",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.1-D: Type the symmetry condition for an odd function.",
      promptLatex: "\\text{odd function}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(-x)=-f(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Odd graphs have origin symmetry.",
      solutionLatex: "f(-x)=-f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "definition",
        "C7.1-D",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.1-T: Type the definition condition for an oblique asymptote.",
      promptLatex: "y=ax+b",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim_{x\\to\\infty}(f(x)-(ax+b))=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The graph approaches the line when the vertical difference tends to zero.",
      solutionLatex: "\\lim_{x\\to\\infty}(f(x)-(ax+b))=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "application",
        "C7.1-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000002552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C7.1-T: Enter the $x$-value of the vertical asymptote.",
      promptLatex: "f(x)=\\frac{x^2-4}{x+1}",
      validation: {
        kind: "numeric",
        expected: -1,
        tolerance: 0.001
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The denominator is zero at $x=-1$.",
      solutionLatex: "-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "application",
        "C7.1-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.1-T: Choose the safest first step for a Cartesian sketch.",
      promptLatex: "y=f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002553-a",
          label: "A",
          bodyMarkdown:
            "Find the domain before intercepts, asymptotes, or calculus features."
        },
        {
          id: "00000007-0000-4000-8000-000000002553-b",
          label: "B",
          bodyMarkdown: "Differentiate before checking where the formula is defined."
        },
        {
          id: "00000007-0000-4000-8000-000000002553-c",
          label: "C",
          bodyMarkdown: "Draw the curve first, then choose asymptotes to match it."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002553-a"]
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Domain restrictions control holes, endpoints, and vertical asymptotes.",
      solutionLatex: "\\text{find the domain first}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "application",
        "C7.1-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.1-T: Fill the oblique-asymptote calculation.",
      promptLatex: "\\frac{x^2-4}{x+1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000025691",
            promptMarkdown: "Rewritten expression.",
            acceptedLatex: ["x-1-\\frac{3}{x+1}"],
            hintMarkdown: "Divide $x^2-4$ by $x+1$."
          },
          {
            id: "00000012-0000-4000-8000-000000025692",
            promptMarkdown: "Limit of the remainder term.",
            acceptedLatex: ["0"],
            hintMarkdown: "Take the limit of $-3/(x+1)$ as $x\\to\\infty$."
          },
          {
            id: "00000012-0000-4000-8000-000000025693",
            promptMarkdown: "Oblique asymptote.",
            acceptedLatex: ["y=x-1"],
            hintMarkdown: "Use the quotient part as the asymptote."
          }
        ]
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The remainder tends to zero, so the line is asymptotic.",
      solutionLatex: "y=x-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "application",
        "C7.1-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.1-T: Type the symmetry condition for an odd function.",
      promptLatex: "\\text{odd function}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(-x)=-f(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Odd graphs have origin symmetry.",
      solutionLatex: "f(-x)=-f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "application",
        "C7.1-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.1-T: Type the definition condition for an oblique asymptote.",
      promptLatex: "y=ax+b",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim_{x\\to\\infty}(f(x)-(ax+b))=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The graph approaches the line when the vertical difference tends to zero.",
      solutionLatex: "\\lim_{x\\to\\infty}(f(x)-(ax+b))=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "definition",
        "C7.1-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000002562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C7.1-T: Enter the $x$-value of the vertical asymptote.",
      promptLatex: "f(x)=\\frac{x^2-4}{x+1}",
      validation: {
        kind: "numeric",
        expected: -1,
        tolerance: 0.001
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The denominator is zero at $x=-1$.",
      solutionLatex: "-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "definition",
        "C7.1-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.1-T: Choose the safest first step for a Cartesian sketch.",
      promptLatex: "y=f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002563-a",
          label: "A",
          bodyMarkdown:
            "Find the domain before intercepts, asymptotes, or calculus features."
        },
        {
          id: "00000007-0000-4000-8000-000000002563-b",
          label: "B",
          bodyMarkdown: "Differentiate before checking where the formula is defined."
        },
        {
          id: "00000007-0000-4000-8000-000000002563-c",
          label: "C",
          bodyMarkdown: "Draw the curve first, then choose asymptotes to match it."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002563-a"]
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Domain restrictions control holes, endpoints, and vertical asymptotes.",
      solutionLatex: "\\text{find the domain first}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "definition",
        "C7.1-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.1-T: Fill the oblique-asymptote calculation.",
      promptLatex: "\\frac{x^2-4}{x+1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000025791",
            promptMarkdown: "Rewritten expression.",
            acceptedLatex: ["x-1-\\frac{3}{x+1}"],
            hintMarkdown: "Divide $x^2-4$ by $x+1$."
          },
          {
            id: "00000012-0000-4000-8000-000000025792",
            promptMarkdown: "Limit of the remainder term.",
            acceptedLatex: ["0"],
            hintMarkdown: "Take the limit of $-3/(x+1)$ as $x\\to\\infty$."
          },
          {
            id: "00000012-0000-4000-8000-000000025793",
            promptMarkdown: "Oblique asymptote.",
            acceptedLatex: ["y=x-1"],
            hintMarkdown: "Use the quotient part as the asymptote."
          }
        ]
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The remainder tends to zero, so the line is asymptotic.",
      solutionLatex: "y=x-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "definition",
        "C7.1-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.1-T: Type the symmetry condition for an odd function.",
      promptLatex: "\\text{odd function}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(-x)=-f(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Odd graphs have origin symmetry.",
      solutionLatex: "f(-x)=-f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "definition",
        "C7.1-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.1-C: Type the definition condition for an oblique asymptote.",
      promptLatex: "y=ax+b",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim_{x\\to\\infty}(f(x)-(ax+b))=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The graph approaches the line when the vertical difference tends to zero.",
      solutionLatex: "\\lim_{x\\to\\infty}(f(x)-(ax+b))=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "computation",
        "C7.1-C",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000002572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C7.1-C: Enter the $x$-value of the vertical asymptote.",
      promptLatex: "f(x)=\\frac{x^2-4}{x+1}",
      validation: {
        kind: "numeric",
        expected: -1,
        tolerance: 0.001
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The denominator is zero at $x=-1$.",
      solutionLatex: "-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "computation",
        "C7.1-C",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.1-C: Choose the safest first step for a Cartesian sketch.",
      promptLatex: "y=f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002573-a",
          label: "A",
          bodyMarkdown:
            "Find the domain before intercepts, asymptotes, or calculus features."
        },
        {
          id: "00000007-0000-4000-8000-000000002573-b",
          label: "B",
          bodyMarkdown: "Differentiate before checking where the formula is defined."
        },
        {
          id: "00000007-0000-4000-8000-000000002573-c",
          label: "C",
          bodyMarkdown: "Draw the curve first, then choose asymptotes to match it."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002573-a"]
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Domain restrictions control holes, endpoints, and vertical asymptotes.",
      solutionLatex: "\\text{find the domain first}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "computation",
        "C7.1-C",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.1-C: Fill the oblique-asymptote calculation.",
      promptLatex: "\\frac{x^2-4}{x+1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000025891",
            promptMarkdown: "Rewritten expression.",
            acceptedLatex: ["x-1-\\frac{3}{x+1}"],
            hintMarkdown: "Divide $x^2-4$ by $x+1$."
          },
          {
            id: "00000012-0000-4000-8000-000000025892",
            promptMarkdown: "Limit of the remainder term.",
            acceptedLatex: ["0"],
            hintMarkdown: "Take the limit of $-3/(x+1)$ as $x\\to\\infty$."
          },
          {
            id: "00000012-0000-4000-8000-000000025893",
            promptMarkdown: "Oblique asymptote.",
            acceptedLatex: ["y=x-1"],
            hintMarkdown: "Use the quotient part as the asymptote."
          }
        ]
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The remainder tends to zero, so the line is asymptotic.",
      solutionLatex: "y=x-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "computation",
        "C7.1-C",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.1-C: Type the symmetry condition for an odd function.",
      promptLatex: "\\text{odd function}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(-x)=-f(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.1 Cartesian curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Odd graphs have origin symmetry.",
      solutionLatex: "f(-x)=-f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ],
      tags: [
        "C7",
        "C7.1",
        "computation",
        "C7.1-C",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.2-D: Type the parametric derivative formula.",
      promptLatex: "x=x(t),\\ y=y(t)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use this when $dx/dt\\ne0$.",
      solutionLatex: "\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "definition",
        "C7.2-D",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C7.2-D: Enter $y$ when $t=\\pi/2$ for $x=4\\cos t$, $y=5\\sin t$.",
      promptLatex: "x=4\\cos t,\\quad y=5\\sin t",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$y=5\\sin(\\pi/2)=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "definition",
        "C7.2-D",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.2-D: Choose the advantage of parametric form.",
      promptLatex: "(x(t),y(t))",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002583-a",
          label: "A",
          bodyMarkdown:
            "A parametrisation can record direction and timing, not just the geometric path."
        },
        {
          id: "00000007-0000-4000-8000-000000002583-b",
          label: "B",
          bodyMarkdown: "A parametrisation always hides the direction of motion."
        },
        {
          id: "00000007-0000-4000-8000-000000002583-c",
          label: "C",
          bodyMarkdown: "A Cartesian equation always gives the time at each point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002583-a"]
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The parameter often describes how the curve is traced.",
      solutionLatex: "\\text{path plus parameter information}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "definition",
        "C7.2-D",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002584",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.2-D: Fill the tangent calculation at $(0,3)$.",
      promptLatex: "x=t^2-1,\\quad y=t^3+2t",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000025991",
            promptMarkdown: "Parameter value.",
            acceptedLatex: ["1"],
            hintMarkdown: "Solve $t^2-1=0$ and $t^3+2t=3$ together."
          },
          {
            id: "00000012-0000-4000-8000-000000025992",
            promptMarkdown: "Formula for $dy/dx$.",
            acceptedLatex: ["\\frac{3t^2+2}{2t}"],
            hintMarkdown: "Divide $dy/dt$ by $dx/dt$."
          },
          {
            id: "00000012-0000-4000-8000-000000025993",
            promptMarkdown: "Slope at the point.",
            acceptedLatex: ["\\frac52", "5/2"],
            hintMarkdown: "Substitute $t=1$."
          }
        ]
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The tangent through $(0,3)$ has slope $5/2$.",
      solutionLatex: "y=\\frac52x+3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "definition",
        "C7.2-D",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002585",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.2-D: Type the standard cycloid parametrisation.",
      promptLatex: "\\text{cycloid}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x=r(t-\\sin t),\\ y=r(1-\\cos t)"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "This is the path of a point on a rolling circle of radius $r$.",
      solutionLatex: "x=r(t-\\sin t),\\ y=r(1-\\cos t)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "definition",
        "C7.2-D",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C7.2-T: Type the parametric derivative formula.",
      promptLatex: "x=x(t),\\ y=y(t)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use this when $dx/dt\\ne0$.",
      solutionLatex: "\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "definition",
        "C7.2-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C7.2-T: Enter $y$ when $t=\\pi/2$ for $x=4\\cos t$, $y=5\\sin t$.",
      promptLatex: "x=4\\cos t,\\quad y=5\\sin t",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$y=5\\sin(\\pi/2)=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "definition",
        "C7.2-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C7.2-T: Choose the advantage of parametric form.",
      promptLatex: "(x(t),y(t))",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002593-a",
          label: "A",
          bodyMarkdown:
            "A parametrisation can record direction and timing, not just the geometric path."
        },
        {
          id: "00000007-0000-4000-8000-000000002593-b",
          label: "B",
          bodyMarkdown: "A parametrisation always hides the direction of motion."
        },
        {
          id: "00000007-0000-4000-8000-000000002593-c",
          label: "C",
          bodyMarkdown: "A Cartesian equation always gives the time at each point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002593-a"]
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The parameter often describes how the curve is traced.",
      solutionLatex: "\\text{path plus parameter information}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "definition",
        "C7.2-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.2-T: Type the parametric derivative formula.",
      promptLatex: "x=x(t),\\ y=y(t)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use this when $dx/dt\\ne0$.",
      solutionLatex: "\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "application",
        "C7.2-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C7.2-T: Enter $y$ when $t=\\pi/2$ for $x=4\\cos t$, $y=5\\sin t$.",
      promptLatex: "x=4\\cos t,\\quad y=5\\sin t",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$y=5\\sin(\\pi/2)=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "application",
        "C7.2-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.2-T: Choose the advantage of parametric form.",
      promptLatex: "(x(t),y(t))",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002603-a",
          label: "A",
          bodyMarkdown:
            "A parametrisation can record direction and timing, not just the geometric path."
        },
        {
          id: "00000007-0000-4000-8000-000000002603-b",
          label: "B",
          bodyMarkdown: "A parametrisation always hides the direction of motion."
        },
        {
          id: "00000007-0000-4000-8000-000000002603-c",
          label: "C",
          bodyMarkdown: "A Cartesian equation always gives the time at each point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002603-a"]
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The parameter often describes how the curve is traced.",
      solutionLatex: "\\text{path plus parameter information}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "application",
        "C7.2-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002604",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.2-T: Fill the tangent calculation at $(0,3)$.",
      promptLatex: "x=t^2-1,\\quad y=t^3+2t",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000026191",
            promptMarkdown: "Parameter value.",
            acceptedLatex: ["1"],
            hintMarkdown: "Solve $t^2-1=0$ and $t^3+2t=3$ together."
          },
          {
            id: "00000012-0000-4000-8000-000000026192",
            promptMarkdown: "Formula for $dy/dx$.",
            acceptedLatex: ["\\frac{3t^2+2}{2t}"],
            hintMarkdown: "Divide $dy/dt$ by $dx/dt$."
          },
          {
            id: "00000012-0000-4000-8000-000000026193",
            promptMarkdown: "Slope at the point.",
            acceptedLatex: ["\\frac52", "5/2"],
            hintMarkdown: "Substitute $t=1$."
          }
        ]
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The tangent through $(0,3)$ has slope $5/2$.",
      solutionLatex: "y=\\frac52x+3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "application",
        "C7.2-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002605",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.2-T: Type the standard cycloid parametrisation.",
      promptLatex: "\\text{cycloid}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x=r(t-\\sin t),\\ y=r(1-\\cos t)"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "This is the path of a point on a rolling circle of radius $r$.",
      solutionLatex: "x=r(t-\\sin t),\\ y=r(1-\\cos t)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "application",
        "C7.2-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.2-H: Type the parametric derivative formula.",
      promptLatex: "x=x(t),\\ y=y(t)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use this when $dx/dt\\ne0$.",
      solutionLatex: "\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ],
      tags: ["C7", "C7.2", "theorem", "C7.2-H", "exam-style", "authored-c7-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C7.2-H: Enter $y$ when $t=\\pi/2$ for $x=4\\cos t$, $y=5\\sin t$.",
      promptLatex: "x=4\\cos t,\\quad y=5\\sin t",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$y=5\\sin(\\pi/2)=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ],
      tags: ["C7", "C7.2", "theorem", "C7.2-H", "exam-style", "authored-c7-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.2-H: Choose the advantage of parametric form.",
      promptLatex: "(x(t),y(t))",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002613-a",
          label: "A",
          bodyMarkdown:
            "A parametrisation can record direction and timing, not just the geometric path."
        },
        {
          id: "00000007-0000-4000-8000-000000002613-b",
          label: "B",
          bodyMarkdown: "A parametrisation always hides the direction of motion."
        },
        {
          id: "00000007-0000-4000-8000-000000002613-c",
          label: "C",
          bodyMarkdown: "A Cartesian equation always gives the time at each point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002613-a"]
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The parameter often describes how the curve is traced.",
      solutionLatex: "\\text{path plus parameter information}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ],
      tags: ["C7", "C7.2", "theorem", "C7.2-H", "exam-style", "authored-c7-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002614",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.2-H: Fill the tangent calculation at $(0,3)$.",
      promptLatex: "x=t^2-1,\\quad y=t^3+2t",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000026291",
            promptMarkdown: "Parameter value.",
            acceptedLatex: ["1"],
            hintMarkdown: "Solve $t^2-1=0$ and $t^3+2t=3$ together."
          },
          {
            id: "00000012-0000-4000-8000-000000026292",
            promptMarkdown: "Formula for $dy/dx$.",
            acceptedLatex: ["\\frac{3t^2+2}{2t}"],
            hintMarkdown: "Divide $dy/dt$ by $dx/dt$."
          },
          {
            id: "00000012-0000-4000-8000-000000026293",
            promptMarkdown: "Slope at the point.",
            acceptedLatex: ["\\frac52", "5/2"],
            hintMarkdown: "Substitute $t=1$."
          }
        ]
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The tangent through $(0,3)$ has slope $5/2$.",
      solutionLatex: "y=\\frac52x+3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ],
      tags: ["C7", "C7.2", "theorem", "C7.2-H", "exam-style", "authored-c7-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002615",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.2-H: Type the standard cycloid parametrisation.",
      promptLatex: "\\text{cycloid}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x=r(t-\\sin t),\\ y=r(1-\\cos t)"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "This is the path of a point on a rolling circle of radius $r$.",
      solutionLatex: "x=r(t-\\sin t),\\ y=r(1-\\cos t)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ],
      tags: ["C7", "C7.2", "theorem", "C7.2-H", "exam-style", "authored-c7-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.2-A: Type the parametric derivative formula.",
      promptLatex: "x=x(t),\\ y=y(t)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use this when $dx/dt\\ne0$.",
      solutionLatex: "\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "application",
        "C7.2-A",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C7.2-A: Enter $y$ when $t=\\pi/2$ for $x=4\\cos t$, $y=5\\sin t$.",
      promptLatex: "x=4\\cos t,\\quad y=5\\sin t",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$y=5\\sin(\\pi/2)=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "application",
        "C7.2-A",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.2-A: Choose the advantage of parametric form.",
      promptLatex: "(x(t),y(t))",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002623-a",
          label: "A",
          bodyMarkdown:
            "A parametrisation can record direction and timing, not just the geometric path."
        },
        {
          id: "00000007-0000-4000-8000-000000002623-b",
          label: "B",
          bodyMarkdown: "A parametrisation always hides the direction of motion."
        },
        {
          id: "00000007-0000-4000-8000-000000002623-c",
          label: "C",
          bodyMarkdown: "A Cartesian equation always gives the time at each point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002623-a"]
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The parameter often describes how the curve is traced.",
      solutionLatex: "\\text{path plus parameter information}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "application",
        "C7.2-A",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002624",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.2-A: Fill the tangent calculation at $(0,3)$.",
      promptLatex: "x=t^2-1,\\quad y=t^3+2t",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000026391",
            promptMarkdown: "Parameter value.",
            acceptedLatex: ["1"],
            hintMarkdown: "Solve $t^2-1=0$ and $t^3+2t=3$ together."
          },
          {
            id: "00000012-0000-4000-8000-000000026392",
            promptMarkdown: "Formula for $dy/dx$.",
            acceptedLatex: ["\\frac{3t^2+2}{2t}"],
            hintMarkdown: "Divide $dy/dt$ by $dx/dt$."
          },
          {
            id: "00000012-0000-4000-8000-000000026393",
            promptMarkdown: "Slope at the point.",
            acceptedLatex: ["\\frac52", "5/2"],
            hintMarkdown: "Substitute $t=1$."
          }
        ]
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The tangent through $(0,3)$ has slope $5/2$.",
      solutionLatex: "y=\\frac52x+3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "application",
        "C7.2-A",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002625",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.2-A: Type the standard cycloid parametrisation.",
      promptLatex: "\\text{cycloid}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x=r(t-\\sin t),\\ y=r(1-\\cos t)"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "This is the path of a point on a rolling circle of radius $r$.",
      solutionLatex: "x=r(t-\\sin t),\\ y=r(1-\\cos t)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "application",
        "C7.2-A",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.2-C: Type the parametric derivative formula.",
      promptLatex: "x=x(t),\\ y=y(t)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use this when $dx/dt\\ne0$.",
      solutionLatex: "\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "computation",
        "C7.2-C",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C7.2-C: Enter $y$ when $t=\\pi/2$ for $x=4\\cos t$, $y=5\\sin t$.",
      promptLatex: "x=4\\cos t,\\quad y=5\\sin t",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$y=5\\sin(\\pi/2)=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "computation",
        "C7.2-C",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.2-C: Choose the advantage of parametric form.",
      promptLatex: "(x(t),y(t))",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002633-a",
          label: "A",
          bodyMarkdown:
            "A parametrisation can record direction and timing, not just the geometric path."
        },
        {
          id: "00000007-0000-4000-8000-000000002633-b",
          label: "B",
          bodyMarkdown: "A parametrisation always hides the direction of motion."
        },
        {
          id: "00000007-0000-4000-8000-000000002633-c",
          label: "C",
          bodyMarkdown: "A Cartesian equation always gives the time at each point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002633-a"]
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The parameter often describes how the curve is traced.",
      solutionLatex: "\\text{path plus parameter information}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "computation",
        "C7.2-C",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002634",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.2-C: Fill the tangent calculation at $(0,3)$.",
      promptLatex: "x=t^2-1,\\quad y=t^3+2t",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000026491",
            promptMarkdown: "Parameter value.",
            acceptedLatex: ["1"],
            hintMarkdown: "Solve $t^2-1=0$ and $t^3+2t=3$ together."
          },
          {
            id: "00000012-0000-4000-8000-000000026492",
            promptMarkdown: "Formula for $dy/dx$.",
            acceptedLatex: ["\\frac{3t^2+2}{2t}"],
            hintMarkdown: "Divide $dy/dt$ by $dx/dt$."
          },
          {
            id: "00000012-0000-4000-8000-000000026493",
            promptMarkdown: "Slope at the point.",
            acceptedLatex: ["\\frac52", "5/2"],
            hintMarkdown: "Substitute $t=1$."
          }
        ]
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The tangent through $(0,3)$ has slope $5/2$.",
      solutionLatex: "y=\\frac52x+3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "computation",
        "C7.2-C",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002635",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.2-C: Type the standard cycloid parametrisation.",
      promptLatex: "\\text{cycloid}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x=r(t-\\sin t),\\ y=r(1-\\cos t)"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.2 Parametric curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "This is the path of a point on a rolling circle of radius $r$.",
      solutionLatex: "x=r(t-\\sin t),\\ y=r(1-\\cos t)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ],
      tags: [
        "C7",
        "C7.2",
        "computation",
        "C7.2-C",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.3-D: Type the polar-to-Cartesian conversion formulae.",
      promptLatex: "(r,\\theta)",
      validation: {
        kind: "latex",
        acceptedLatex: ["x=r\\cos\\theta,\\ y=r\\sin\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Use a diagram to choose the correct quadrant when converting back.",
      solutionLatex: "x=r\\cos\\theta,\\ y=r\\sin\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "definition",
        "C7.3-D",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C7.3-D: For the polar curve $r=3$, enter the radius of the circle.",
      promptLatex: "r=3",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "All points are distance $3$ from the origin.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "definition",
        "C7.3-D",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.3-D: Choose the Cartesian interpretation.",
      promptLatex: "r=2\\sin\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002643-a",
          label: "A",
          bodyMarkdown: "$r=2\\sin\\theta$ is the circle $x^2+(y-1)^2=1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002643-b",
          label: "B",
          bodyMarkdown: "$r=2\\sin\\theta$ is the vertical line $y=2$."
        },
        {
          id: "00000007-0000-4000-8000-000000002643-c",
          label: "C",
          bodyMarkdown: "$r=2\\sin\\theta$ is a circle centred at $(1,0)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002643-a"]
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Multiply by $r$ and use $r^2=x^2+y^2$, $r\\sin\\theta=y$.",
      solutionLatex: "x^2+(y-1)^2=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "definition",
        "C7.3-D",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002644",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C7.3-D: Fill the conversion of $r=2\\sin\\theta$ to Cartesian form.",
      promptLatex: "r=2\\sin\\theta",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000026591",
            promptMarkdown: "Equation after multiplying by $r$.",
            acceptedLatex: ["r^2=2r\\sin\\theta"],
            hintMarkdown: "Multiply both sides by $r$."
          },
          {
            id: "00000012-0000-4000-8000-000000026592",
            promptMarkdown: "Cartesian equation before completing the square.",
            acceptedLatex: ["x^2+y^2=2y"],
            hintMarkdown: "Use $r^2=x^2+y^2$ and $r\\sin\\theta=y$."
          },
          {
            id: "00000012-0000-4000-8000-000000026593",
            promptMarkdown: "Circle equation.",
            acceptedLatex: ["x^2+(y-1)^2=1"],
            hintMarkdown: "Complete the square in $y$."
          }
        ]
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The curve is a circle centred at $(0,1)$ with radius $1$.",
      solutionLatex: "x^2+(y-1)^2=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "definition",
        "C7.3-D",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002645",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.3-D: Type the polar slope formula.",
      promptLatex: "r=f(\\theta)",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "This follows by treating the polar curve as a parametric curve.",
      solutionLatex:
        "\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "definition",
        "C7.3-D",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.3-T: Type the polar-to-Cartesian conversion formulae.",
      promptLatex: "(r,\\theta)",
      validation: {
        kind: "latex",
        acceptedLatex: ["x=r\\cos\\theta,\\ y=r\\sin\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Use a diagram to choose the correct quadrant when converting back.",
      solutionLatex: "x=r\\cos\\theta,\\ y=r\\sin\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "application",
        "C7.3-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C7.3-T: For the polar curve $r=3$, enter the radius of the circle.",
      promptLatex: "r=3",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "All points are distance $3$ from the origin.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "application",
        "C7.3-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.3-T: Choose the Cartesian interpretation.",
      promptLatex: "r=2\\sin\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002653-a",
          label: "A",
          bodyMarkdown: "$r=2\\sin\\theta$ is the circle $x^2+(y-1)^2=1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002653-b",
          label: "B",
          bodyMarkdown: "$r=2\\sin\\theta$ is the vertical line $y=2$."
        },
        {
          id: "00000007-0000-4000-8000-000000002653-c",
          label: "C",
          bodyMarkdown: "$r=2\\sin\\theta$ is a circle centred at $(1,0)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002653-a"]
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Multiply by $r$ and use $r^2=x^2+y^2$, $r\\sin\\theta=y$.",
      solutionLatex: "x^2+(y-1)^2=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "application",
        "C7.3-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002654",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C7.3-T: Fill the conversion of $r=2\\sin\\theta$ to Cartesian form.",
      promptLatex: "r=2\\sin\\theta",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000026691",
            promptMarkdown: "Equation after multiplying by $r$.",
            acceptedLatex: ["r^2=2r\\sin\\theta"],
            hintMarkdown: "Multiply both sides by $r$."
          },
          {
            id: "00000012-0000-4000-8000-000000026692",
            promptMarkdown: "Cartesian equation before completing the square.",
            acceptedLatex: ["x^2+y^2=2y"],
            hintMarkdown: "Use $r^2=x^2+y^2$ and $r\\sin\\theta=y$."
          },
          {
            id: "00000012-0000-4000-8000-000000026693",
            promptMarkdown: "Circle equation.",
            acceptedLatex: ["x^2+(y-1)^2=1"],
            hintMarkdown: "Complete the square in $y$."
          }
        ]
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The curve is a circle centred at $(0,1)$ with radius $1$.",
      solutionLatex: "x^2+(y-1)^2=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "application",
        "C7.3-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002655",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.3-T: Type the polar slope formula.",
      promptLatex: "r=f(\\theta)",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "This follows by treating the polar curve as a parametric curve.",
      solutionLatex:
        "\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "application",
        "C7.3-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.3-T: Type the polar-to-Cartesian conversion formulae.",
      promptLatex: "(r,\\theta)",
      validation: {
        kind: "latex",
        acceptedLatex: ["x=r\\cos\\theta,\\ y=r\\sin\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Use a diagram to choose the correct quadrant when converting back.",
      solutionLatex: "x=r\\cos\\theta,\\ y=r\\sin\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "application",
        "C7.3-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C7.3-T: For the polar curve $r=3$, enter the radius of the circle.",
      promptLatex: "r=3",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "All points are distance $3$ from the origin.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "application",
        "C7.3-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.3-T: Choose the Cartesian interpretation.",
      promptLatex: "r=2\\sin\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002663-a",
          label: "A",
          bodyMarkdown: "$r=2\\sin\\theta$ is the circle $x^2+(y-1)^2=1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002663-b",
          label: "B",
          bodyMarkdown: "$r=2\\sin\\theta$ is the vertical line $y=2$."
        },
        {
          id: "00000007-0000-4000-8000-000000002663-c",
          label: "C",
          bodyMarkdown: "$r=2\\sin\\theta$ is a circle centred at $(1,0)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002663-a"]
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Multiply by $r$ and use $r^2=x^2+y^2$, $r\\sin\\theta=y$.",
      solutionLatex: "x^2+(y-1)^2=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "application",
        "C7.3-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002664",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C7.3-T: Fill the conversion of $r=2\\sin\\theta$ to Cartesian form.",
      promptLatex: "r=2\\sin\\theta",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000026791",
            promptMarkdown: "Equation after multiplying by $r$.",
            acceptedLatex: ["r^2=2r\\sin\\theta"],
            hintMarkdown: "Multiply both sides by $r$."
          },
          {
            id: "00000012-0000-4000-8000-000000026792",
            promptMarkdown: "Cartesian equation before completing the square.",
            acceptedLatex: ["x^2+y^2=2y"],
            hintMarkdown: "Use $r^2=x^2+y^2$ and $r\\sin\\theta=y$."
          },
          {
            id: "00000012-0000-4000-8000-000000026793",
            promptMarkdown: "Circle equation.",
            acceptedLatex: ["x^2+(y-1)^2=1"],
            hintMarkdown: "Complete the square in $y$."
          }
        ]
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The curve is a circle centred at $(0,1)$ with radius $1$.",
      solutionLatex: "x^2+(y-1)^2=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "application",
        "C7.3-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002665",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.3-T: Type the polar slope formula.",
      promptLatex: "r=f(\\theta)",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "This follows by treating the polar curve as a parametric curve.",
      solutionLatex:
        "\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "application",
        "C7.3-T",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002671",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.3-H: Type the polar-to-Cartesian conversion formulae.",
      promptLatex: "(r,\\theta)",
      validation: {
        kind: "latex",
        acceptedLatex: ["x=r\\cos\\theta,\\ y=r\\sin\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Use a diagram to choose the correct quadrant when converting back.",
      solutionLatex: "x=r\\cos\\theta,\\ y=r\\sin\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ],
      tags: ["C7", "C7.3", "theorem", "C7.3-H", "exam-style", "authored-c7-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002672",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C7.3-H: For the polar curve $r=3$, enter the radius of the circle.",
      promptLatex: "r=3",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "All points are distance $3$ from the origin.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ],
      tags: ["C7", "C7.3", "theorem", "C7.3-H", "exam-style", "authored-c7-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002673",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.3-H: Choose the Cartesian interpretation.",
      promptLatex: "r=2\\sin\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002673-a",
          label: "A",
          bodyMarkdown: "$r=2\\sin\\theta$ is the circle $x^2+(y-1)^2=1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002673-b",
          label: "B",
          bodyMarkdown: "$r=2\\sin\\theta$ is the vertical line $y=2$."
        },
        {
          id: "00000007-0000-4000-8000-000000002673-c",
          label: "C",
          bodyMarkdown: "$r=2\\sin\\theta$ is a circle centred at $(1,0)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002673-a"]
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Multiply by $r$ and use $r^2=x^2+y^2$, $r\\sin\\theta=y$.",
      solutionLatex: "x^2+(y-1)^2=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ],
      tags: ["C7", "C7.3", "theorem", "C7.3-H", "exam-style", "authored-c7-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002674",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C7.3-H: Fill the conversion of $r=2\\sin\\theta$ to Cartesian form.",
      promptLatex: "r=2\\sin\\theta",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000026891",
            promptMarkdown: "Equation after multiplying by $r$.",
            acceptedLatex: ["r^2=2r\\sin\\theta"],
            hintMarkdown: "Multiply both sides by $r$."
          },
          {
            id: "00000012-0000-4000-8000-000000026892",
            promptMarkdown: "Cartesian equation before completing the square.",
            acceptedLatex: ["x^2+y^2=2y"],
            hintMarkdown: "Use $r^2=x^2+y^2$ and $r\\sin\\theta=y$."
          },
          {
            id: "00000012-0000-4000-8000-000000026893",
            promptMarkdown: "Circle equation.",
            acceptedLatex: ["x^2+(y-1)^2=1"],
            hintMarkdown: "Complete the square in $y$."
          }
        ]
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The curve is a circle centred at $(0,1)$ with radius $1$.",
      solutionLatex: "x^2+(y-1)^2=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ],
      tags: ["C7", "C7.3", "theorem", "C7.3-H", "exam-style", "authored-c7-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002675",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.3-H: Type the polar slope formula.",
      promptLatex: "r=f(\\theta)",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "This follows by treating the polar curve as a parametric curve.",
      solutionLatex:
        "\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ],
      tags: ["C7", "C7.3", "theorem", "C7.3-H", "exam-style", "authored-c7-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002681",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.3-C: Type the polar-to-Cartesian conversion formulae.",
      promptLatex: "(r,\\theta)",
      validation: {
        kind: "latex",
        acceptedLatex: ["x=r\\cos\\theta,\\ y=r\\sin\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Use a diagram to choose the correct quadrant when converting back.",
      solutionLatex: "x=r\\cos\\theta,\\ y=r\\sin\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "computation",
        "C7.3-C",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002682",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C7.3-C: For the polar curve $r=3$, enter the radius of the circle.",
      promptLatex: "r=3",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "All points are distance $3$ from the origin.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "computation",
        "C7.3-C",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002683",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.3-C: Choose the Cartesian interpretation.",
      promptLatex: "r=2\\sin\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002683-a",
          label: "A",
          bodyMarkdown: "$r=2\\sin\\theta$ is the circle $x^2+(y-1)^2=1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002683-b",
          label: "B",
          bodyMarkdown: "$r=2\\sin\\theta$ is the vertical line $y=2$."
        },
        {
          id: "00000007-0000-4000-8000-000000002683-c",
          label: "C",
          bodyMarkdown: "$r=2\\sin\\theta$ is a circle centred at $(1,0)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002683-a"]
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Multiply by $r$ and use $r^2=x^2+y^2$, $r\\sin\\theta=y$.",
      solutionLatex: "x^2+(y-1)^2=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "computation",
        "C7.3-C",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002684",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C7.3-C: Fill the conversion of $r=2\\sin\\theta$ to Cartesian form.",
      promptLatex: "r=2\\sin\\theta",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000026991",
            promptMarkdown: "Equation after multiplying by $r$.",
            acceptedLatex: ["r^2=2r\\sin\\theta"],
            hintMarkdown: "Multiply both sides by $r$."
          },
          {
            id: "00000012-0000-4000-8000-000000026992",
            promptMarkdown: "Cartesian equation before completing the square.",
            acceptedLatex: ["x^2+y^2=2y"],
            hintMarkdown: "Use $r^2=x^2+y^2$ and $r\\sin\\theta=y$."
          },
          {
            id: "00000012-0000-4000-8000-000000026993",
            promptMarkdown: "Circle equation.",
            acceptedLatex: ["x^2+(y-1)^2=1"],
            hintMarkdown: "Complete the square in $y$."
          }
        ]
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The curve is a circle centred at $(0,1)$ with radius $1$.",
      solutionLatex: "x^2+(y-1)^2=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "computation",
        "C7.3-C",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002685",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C7.3-C: Type the polar slope formula.",
      promptLatex: "r=f(\\theta)",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.3 Polar curves, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "This follows by treating the polar curve as a parametric curve.",
      solutionLatex:
        "\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ],
      tags: [
        "C7",
        "C7.3",
        "computation",
        "C7.3-C",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002691",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C7.4-A: Type the Maple plot option for polar coordinates.",
      promptLatex: "\\text{Maple polar plot}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\texttt{coords=polar}"],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.4 Maple notes, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The notes use this option for polar plotting.",
      solutionLatex: "\\texttt{coords=polar}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ],
      tags: [
        "C7",
        "C7.4",
        "application",
        "C7.4-A",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002692",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C7.4-A: Enter $1$ if Maple allows negative $r$ in polar plots, and $0$ otherwise.",
      promptLatex: "r<0",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "In C7.4 Maple notes, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The notes explicitly warn that Maple allows $r<0$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ],
      tags: [
        "C7",
        "C7.4",
        "application",
        "C7.4-A",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002693",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C7.4-A: Choose the correct Maple parametric plotting habit.",
      promptLatex: "\\texttt{plot}([x(t),y(t),t=a..b])",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002693-a",
          label: "A",
          bodyMarkdown:
            "Use a list with $x(t)$, $y(t)$, and the parameter range for parametric plotting."
        },
        {
          id: "00000007-0000-4000-8000-000000002693-b",
          label: "B",
          bodyMarkdown: "Use `coords=polar` for every parametric curve."
        },
        {
          id: "00000007-0000-4000-8000-000000002693-c",
          label: "C",
          bodyMarkdown: "Omit the parameter range and let Maple infer it."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002693-a"]
      },
      hints: [
        "In C7.4 Maple notes, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Parametric plots need both coordinate functions and a parameter range.",
      solutionLatex: "\\texttt{plot}([x(t),y(t),t=a..b])",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ],
      tags: [
        "C7",
        "C7.4",
        "application",
        "C7.4-A",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002701",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C7.P-Q: Type the C7 curve-sketching checklist.",
      promptLatex: "C7\\text{ checklist}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\text{coordinate form}\\to\\text{features}\\to\\text{derivatives}\\to\\text{sketch}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "In C7.P Problems for Chapter 7, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Start from the representation, compute anchors, then refine with calculus.",
      solutionLatex:
        "\\text{coordinate form}\\to\\text{features}\\to\\text{derivatives}\\to\\text{sketch}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ],
      tags: [
        "C7",
        "C7.P",
        "computation",
        "C7.P-Q",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002702",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C7.P-Q: As a C7 review, enter $dy/dx$ at $t=1$ for $x=t^2-1$, $y=t^3+2t$.",
      promptLatex: "x=t^2-1,\\quad y=t^3+2t,\\quad t=1",
      validation: {
        kind: "numeric",
        expected: 2.5,
        tolerance: 0.001
      },
      hints: [
        "In C7.P Problems for Chapter 7, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$dy/dx=(3t^2+2)/(2t)$, so the value at $t=1$ is $5/2$.",
      solutionLatex: "\\frac52",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ],
      tags: [
        "C7",
        "C7.P",
        "computation",
        "C7.P-Q",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002703",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C7.P-Q: Choose the safest C7 exam habit.",
      promptLatex: "\\text{curve sketching}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002703-a",
          label: "A",
          bodyMarkdown:
            "Choose Cartesian, parametric, or polar tools based on how the curve is given."
        },
        {
          id: "00000007-0000-4000-8000-000000002703-b",
          label: "B",
          bodyMarkdown:
            "Convert every curve to Cartesian form before doing anything else."
        },
        {
          id: "00000007-0000-4000-8000-000000002703-c",
          label: "C",
          bodyMarkdown: "Use the polar slope formula for all C7 sketches."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002703-a"]
      },
      hints: [
        "In C7.P Problems for Chapter 7, identify the coordinate representation: an explicit y=f(x), a parametric pair, or a polar curve.",
        "Extract the sketch features in order - domain, intercepts, asymptotes, stationary points, then concavity.",
        "Assemble the features into the sketch or the requested feature value. Type asymptotes, derivatives, and conversions in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The representation determines whether asymptotes, parameter derivatives, or polar anchors come first.",
      solutionLatex: "\\text{match tools to representation}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ],
      tags: [
        "C7",
        "C7.P",
        "computation",
        "C7.P-Q",
        "exam-style",
        "authored-c7-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000012",
      title: "C7 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000002531",
        "00000007-0000-4000-8000-000000002532",
        "00000007-0000-4000-8000-000000002533",
        "00000007-0000-4000-8000-000000002541",
        "00000007-0000-4000-8000-000000002542",
        "00000007-0000-4000-8000-000000002543"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7",
          note: "C7"
        }
      ],
      tags: ["C7", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000012",
      widgetKey: "curve-sketching",
      title: "C7: Curve Sketching Lab",
      promptMarkdown:
        "Use the curve sketching lab to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7",
          note: "C7"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000012",
      widgetKey: "c7-cartesian",
      title: "C7: c7 cartesian",
      promptMarkdown:
        "Use the c7 cartesian to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7",
          note: "C7"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000012",
      widgetKey: "c7-parametric",
      title: "C7: c7 parametric",
      promptMarkdown:
        "Use the c7 parametric to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7",
          note: "C7"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000106",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000012",
      widgetKey: "c7-polar",
      title: "C7: c7 polar",
      promptMarkdown:
        "Use the c7 polar to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7",
          note: "C7"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000107",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000012",
      widgetKey: "maple-sandbox",
      title: "C7: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7",
          note: "C7"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000002531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002531",
      title: "C7.1-T C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002532",
      title: "C7.1-T C7 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002533",
      title: "C7.1-T C7 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002541",
      title: "C7.1-D C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002542",
      title: "C7.1-D C7 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002543",
      title: "C7.1-D C7 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002544",
      title: "C7.1-D C7 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002545",
      title: "C7.1-D C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002551",
      title: "C7.1-T C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002552",
      title: "C7.1-T C7 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002553",
      title: "C7.1-T C7 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002554",
      title: "C7.1-T C7 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002555",
      title: "C7.1-T C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002561",
      title: "C7.1-T C7 answer help",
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
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002562",
      title: "C7.1-T C7 answer help",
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
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002563",
      title: "C7.1-T C7 answer help",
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
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002564",
      title: "C7.1-T C7 answer help",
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
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002565",
      title: "C7.1-T C7 answer help",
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
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002571",
      title: "C7.1-C C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002572",
      title: "C7.1-C C7 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002573",
      title: "C7.1-C C7 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002574",
      title: "C7.1-C C7 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002575",
      title: "C7.1-C C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002581",
      title: "C7.2-D C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002582",
      title: "C7.2-D C7 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002583",
      title: "C7.2-D C7 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002584",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002584",
      title: "C7.2-D C7 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002585",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002585",
      title: "C7.2-D C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002591",
      title: "C7.2-T C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002592",
      title: "C7.2-T C7 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002593",
      title: "C7.2-T C7 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002601",
      title: "C7.2-T C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002602",
      title: "C7.2-T C7 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002603",
      title: "C7.2-T C7 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002604",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002604",
      title: "C7.2-T C7 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002605",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002605",
      title: "C7.2-T C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002611",
      title: "C7.2-H C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002612",
      title: "C7.2-H C7 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002613",
      title: "C7.2-H C7 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002614",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002614",
      title: "C7.2-H C7 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002615",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002615",
      title: "C7.2-H C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002621",
      title: "C7.2-A C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002622",
      title: "C7.2-A C7 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002623",
      title: "C7.2-A C7 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002624",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002624",
      title: "C7.2-A C7 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002625",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002625",
      title: "C7.2-A C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002631",
      title: "C7.2-C C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002632",
      title: "C7.2-C C7 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002633",
      title: "C7.2-C C7 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002634",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002634",
      title: "C7.2-C C7 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002635",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002635",
      title: "C7.2-C C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002641",
      title: "C7.3-D C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002642",
      title: "C7.3-D C7 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002643",
      title: "C7.3-D C7 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002644",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002644",
      title: "C7.3-D C7 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002645",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002645",
      title: "C7.3-D C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002651",
      title: "C7.3-T C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002652",
      title: "C7.3-T C7 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002653",
      title: "C7.3-T C7 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002654",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002654",
      title: "C7.3-T C7 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002655",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002655",
      title: "C7.3-T C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002661",
      title: "C7.3-T C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002662",
      title: "C7.3-T C7 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002663",
      title: "C7.3-T C7 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002664",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002664",
      title: "C7.3-T C7 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002665",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002665",
      title: "C7.3-T C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002671",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002671",
      title: "C7.3-H C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002672",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002672",
      title: "C7.3-H C7 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002673",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002673",
      title: "C7.3-H C7 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002674",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002674",
      title: "C7.3-H C7 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002675",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002675",
      title: "C7.3-H C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002681",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002681",
      title: "C7.3-C C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002682",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002682",
      title: "C7.3-C C7 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002683",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002683",
      title: "C7.3-C C7 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002684",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002684",
      title: "C7.3-C C7 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002685",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002685",
      title: "C7.3-C C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002691",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002691",
      title: "C7.4-A C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002692",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002692",
      title: "C7.4-A C7 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002693",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002693",
      title: "C7.4-A C7 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002701",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002701",
      title: "C7.P-Q C7 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002702",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002702",
      title: "C7.P-Q C7 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002703",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002703",
      title: "C7.P-Q C7 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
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
    id: "00000008-0000-4000-8000-000000000012",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c7-boss",
    title: "C7 Boss Fight: Curve Sketching",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000012",
    questionIds: [
      "00000007-0000-4000-8000-000000002531",
      "00000007-0000-4000-8000-000000002532",
      "00000007-0000-4000-8000-000000002533",
      "00000007-0000-4000-8000-000000002541",
      "00000007-0000-4000-8000-000000002542",
      "00000007-0000-4000-8000-000000002543",
      "00000007-0000-4000-8000-000000002545",
      "00000007-0000-4000-8000-000000002551",
      "00000007-0000-4000-8000-000000002552",
      "00000007-0000-4000-8000-000000002553"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000013"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C7",
        note: "C7"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C7.1-T#254",
      code: "C7.1-T",
      chapterCode: "C7",
      sectionCode: "C7.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002531",
        "00000007-0000-4000-8000-000000002532",
        "00000007-0000-4000-8000-000000002533"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "c7-cartesian",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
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
      leafKey: "C7.1-D#255",
      code: "C7.1-D",
      chapterCode: "C7",
      sectionCode: "C7.1",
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
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c7-cartesian",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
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
      leafKey: "C7.1-T#256",
      code: "C7.1-T",
      chapterCode: "C7",
      sectionCode: "C7.1",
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
      widgetKey: "c7-cartesian",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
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
      leafKey: "C7.1-T#257",
      code: "C7.1-T",
      chapterCode: "C7",
      sectionCode: "C7.1",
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
      widgetKey: "c7-cartesian",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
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
      leafKey: "C7.1-C#258",
      code: "C7.1-C",
      chapterCode: "C7",
      sectionCode: "C7.1",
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
      widgetKey: "c7-cartesian",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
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
      leafKey: "C7.2-D#259",
      code: "C7.2-D",
      chapterCode: "C7",
      sectionCode: "C7.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002581",
        "00000007-0000-4000-8000-000000002582",
        "00000007-0000-4000-8000-000000002583",
        "00000007-0000-4000-8000-000000002584",
        "00000007-0000-4000-8000-000000002585"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c7-parametric",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002581",
        "00000007-0000-4000-8000-000000002582",
        "00000007-0000-4000-8000-000000002583",
        "00000007-0000-4000-8000-000000002585"
      ]
    },
    {
      leafKey: "C7.2-T#260",
      code: "C7.2-T",
      chapterCode: "C7",
      sectionCode: "C7.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002591",
        "00000007-0000-4000-8000-000000002592",
        "00000007-0000-4000-8000-000000002593"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "c7-parametric",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002591",
        "00000007-0000-4000-8000-000000002592",
        "00000007-0000-4000-8000-000000002593"
      ]
    },
    {
      leafKey: "C7.2-T#261",
      code: "C7.2-T",
      chapterCode: "C7",
      sectionCode: "C7.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603",
        "00000007-0000-4000-8000-000000002604",
        "00000007-0000-4000-8000-000000002605"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c7-parametric",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603",
        "00000007-0000-4000-8000-000000002605"
      ]
    },
    {
      leafKey: "C7.2-H#262",
      code: "C7.2-H",
      chapterCode: "C7",
      sectionCode: "C7.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002611",
        "00000007-0000-4000-8000-000000002612",
        "00000007-0000-4000-8000-000000002613",
        "00000007-0000-4000-8000-000000002614",
        "00000007-0000-4000-8000-000000002615"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c7-parametric",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002611",
        "00000007-0000-4000-8000-000000002612",
        "00000007-0000-4000-8000-000000002613",
        "00000007-0000-4000-8000-000000002615"
      ]
    },
    {
      leafKey: "C7.2-A#263",
      code: "C7.2-A",
      chapterCode: "C7",
      sectionCode: "C7.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002621",
        "00000007-0000-4000-8000-000000002622",
        "00000007-0000-4000-8000-000000002623",
        "00000007-0000-4000-8000-000000002624",
        "00000007-0000-4000-8000-000000002625"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c7-parametric",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002621",
        "00000007-0000-4000-8000-000000002622",
        "00000007-0000-4000-8000-000000002623",
        "00000007-0000-4000-8000-000000002625"
      ]
    },
    {
      leafKey: "C7.2-C#264",
      code: "C7.2-C",
      chapterCode: "C7",
      sectionCode: "C7.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002631",
        "00000007-0000-4000-8000-000000002632",
        "00000007-0000-4000-8000-000000002633",
        "00000007-0000-4000-8000-000000002634",
        "00000007-0000-4000-8000-000000002635"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c7-parametric",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002631",
        "00000007-0000-4000-8000-000000002632",
        "00000007-0000-4000-8000-000000002633",
        "00000007-0000-4000-8000-000000002635"
      ]
    },
    {
      leafKey: "C7.3-D#265",
      code: "C7.3-D",
      chapterCode: "C7",
      sectionCode: "C7.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002641",
        "00000007-0000-4000-8000-000000002642",
        "00000007-0000-4000-8000-000000002643",
        "00000007-0000-4000-8000-000000002644",
        "00000007-0000-4000-8000-000000002645"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c7-polar",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002641",
        "00000007-0000-4000-8000-000000002642",
        "00000007-0000-4000-8000-000000002643",
        "00000007-0000-4000-8000-000000002645"
      ]
    },
    {
      leafKey: "C7.3-T#266",
      code: "C7.3-T",
      chapterCode: "C7",
      sectionCode: "C7.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002651",
        "00000007-0000-4000-8000-000000002652",
        "00000007-0000-4000-8000-000000002653",
        "00000007-0000-4000-8000-000000002654",
        "00000007-0000-4000-8000-000000002655"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c7-polar",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002651",
        "00000007-0000-4000-8000-000000002652",
        "00000007-0000-4000-8000-000000002653",
        "00000007-0000-4000-8000-000000002655"
      ]
    },
    {
      leafKey: "C7.3-T#267",
      code: "C7.3-T",
      chapterCode: "C7",
      sectionCode: "C7.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002661",
        "00000007-0000-4000-8000-000000002662",
        "00000007-0000-4000-8000-000000002663",
        "00000007-0000-4000-8000-000000002664",
        "00000007-0000-4000-8000-000000002665"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c7-polar",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002661",
        "00000007-0000-4000-8000-000000002662",
        "00000007-0000-4000-8000-000000002663",
        "00000007-0000-4000-8000-000000002665"
      ]
    },
    {
      leafKey: "C7.3-H#268",
      code: "C7.3-H",
      chapterCode: "C7",
      sectionCode: "C7.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002671",
        "00000007-0000-4000-8000-000000002672",
        "00000007-0000-4000-8000-000000002673",
        "00000007-0000-4000-8000-000000002674",
        "00000007-0000-4000-8000-000000002675"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c7-polar",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002671",
        "00000007-0000-4000-8000-000000002672",
        "00000007-0000-4000-8000-000000002673",
        "00000007-0000-4000-8000-000000002675"
      ]
    },
    {
      leafKey: "C7.3-C#269",
      code: "C7.3-C",
      chapterCode: "C7",
      sectionCode: "C7.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002681",
        "00000007-0000-4000-8000-000000002682",
        "00000007-0000-4000-8000-000000002683",
        "00000007-0000-4000-8000-000000002684",
        "00000007-0000-4000-8000-000000002685"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c7-polar",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002681",
        "00000007-0000-4000-8000-000000002682",
        "00000007-0000-4000-8000-000000002683",
        "00000007-0000-4000-8000-000000002685"
      ]
    },
    {
      leafKey: "C7.4-A#270",
      code: "C7.4-A",
      chapterCode: "C7",
      sectionCode: "C7.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002691",
        "00000007-0000-4000-8000-000000002692",
        "00000007-0000-4000-8000-000000002693"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002691",
        "00000007-0000-4000-8000-000000002692",
        "00000007-0000-4000-8000-000000002693"
      ]
    },
    {
      leafKey: "C7.P-Q#271",
      code: "C7.P-Q",
      chapterCode: "C7",
      sectionCode: "C7.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002701",
        "00000007-0000-4000-8000-000000002702",
        "00000007-0000-4000-8000-000000002703"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002701",
        "00000007-0000-4000-8000-000000002702",
        "00000007-0000-4000-8000-000000002703"
      ]
    }
  ]
};
