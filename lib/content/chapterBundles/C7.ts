import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000014",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C7",
    strand: "calculus",
    title: "Curve Sketching",
    order: 14,
    topicIds: ["00000002-0000-4000-8000-000000000014"],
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
    id: "00000002-0000-4000-8000-000000000014",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C7",
    strand: "calculus",
    course: "shared",
    title: "Curve Sketching",
    summary:
      "graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes. vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features. checklist for sketching curves from a ...",
    order: 14,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000013"],
    subTopicIds: [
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
      "00000003-0000-4000-8000-000000000271",
      "00000003-0000-4000-8000-000000000272",
      "00000003-0000-4000-8000-000000000273",
      "00000003-0000-4000-8000-000000000274",
      "00000003-0000-4000-8000-000000000275",
      "00000003-0000-4000-8000-000000000276",
      "00000003-0000-4000-8000-000000000277",
      "00000003-0000-4000-8000-000000000278"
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
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.1-T",
      title:
        "Topic: graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concav...",
      order: 261,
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
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603"
      ],
      lessonMarkdown:
        "What this means:\nFor a Cartesian curve $y=f(x)$, build the sketch from structural information before drawing. The notes' checklist is: domain, symmetry, intercepts, vertical asymptotes, behaviour as $x\\to\\pm\\infty$, and calculus features such as stationary points, monotonicity, concavity, and tangents. A good exam sketch labels the evidence used to place the curve.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.1-D",
      title: "Definitions: vertical/horizontal/oblique asymptote",
      order: 262,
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
        "00000007-0000-4000-8000-000000002611",
        "00000007-0000-4000-8000-000000002612",
        "00000007-0000-4000-8000-000000002613",
        "00000007-0000-4000-8000-000000002614",
        "00000007-0000-4000-8000-000000002615"
      ],
      lessonMarkdown:
        "What this means:\nA vertical asymptote occurs when the curve becomes unbounded near a vertical line $x=a$. A horizontal asymptote records a finite long-run value. An oblique asymptote is a non-horizontal line $y=ax+b$ with $a\\ne0$ such that\n\n$$\\lim_{x\\to\\infty}(f(x)-(ax+b))=0.$$\n\nTurning points come from derivative sign changes. Concavity features come from the sign of $f''$ or from geometric reasoning.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.1-T",
      title: "Subtopic: checklist for sketching curves from a Cartesian equation",
      order: 263,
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
        "00000007-0000-4000-8000-000000002621",
        "00000007-0000-4000-8000-000000002622",
        "00000007-0000-4000-8000-000000002623",
        "00000007-0000-4000-8000-000000002624",
        "00000007-0000-4000-8000-000000002625"
      ],
      lessonMarkdown:
        "What this means:\nThe Cartesian checklist becomes efficient when each feature has a purpose. Domain catches holes and vertical asymptotes. Symmetry reduces work: $f(-x)=f(x)$ gives even symmetry about the $y$-axis, while $f(-x)=-f(x)$ gives odd symmetry about the origin. Intercepts anchor the sketch. First and second derivatives refine turning points, monotonicity, and concavity.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.1-T",
      title: "Subtopic: oblique asymptotes and long-run linear behaviour",
      order: 264,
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
        "00000007-0000-4000-8000-000000002631",
        "00000007-0000-4000-8000-000000002632",
        "00000007-0000-4000-8000-000000002633",
        "00000007-0000-4000-8000-000000002634",
        "00000007-0000-4000-8000-000000002635"
      ],
      lessonMarkdown:
        "What this means:\nFor rational functions where the numerator degree is one more than the denominator degree, polynomial division often reveals an oblique asymptote. For\n\n$$f(x)=\\frac{x^2-4}{x+1},$$\n\nwe rewrite\n\n$$f(x)=x-1-\\frac{3}{x+1}.$$\n\nThe remainder term tends to $0$, so $y=x-1$ is the oblique asymptote, while $x=-1$ is a vertical asymptote.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.1-C",
      title: "Worked examples: sketch Cartesian curves from calculus data",
      order: 265,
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
        "00000007-0000-4000-8000-000000002641",
        "00000007-0000-4000-8000-000000002642",
        "00000007-0000-4000-8000-000000002643",
        "00000007-0000-4000-8000-000000002644",
        "00000007-0000-4000-8000-000000002645"
      ],
      lessonMarkdown:
        "What this means:\nA worked Cartesian sketch should combine algebraic anchors with derivative information. For $f(x)=xe^{-x^2}$, the function is odd and has intercept $(0,0)$. L'Hopital or dominance of $e^{x^2}$ gives $y=0$ as a horizontal asymptote. The derivative\n\n$$f'(x)=(1-2x^2)e^{-x^2}$$\n\nplaces stationary points at $x=\\pm1/\\sqrt2$.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000266",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.2-D",
      title: "Definitions: parametric curve",
      order: 266,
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
        "00000007-0000-4000-8000-000000002651",
        "00000007-0000-4000-8000-000000002652",
        "00000007-0000-4000-8000-000000002653",
        "00000007-0000-4000-8000-000000002654",
        "00000007-0000-4000-8000-000000002655"
      ],
      lessonMarkdown:
        "What this means:\nA parametric curve gives both coordinates as functions of a parameter:\n\n$$x=x(t),\\qquad y=y(t).$$\n\nThe parameter can represent time, angle, or another variable. Unlike a Cartesian equation alone, a parametrisation records direction of motion and where the point is at each parameter value.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000267",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.2-T",
      title: "Subtopic: parametrisation of conic sections",
      order: 267,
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
        "00000007-0000-4000-8000-000000002661",
        "00000007-0000-4000-8000-000000002662",
        "00000007-0000-4000-8000-000000002663"
      ],
      lessonMarkdown:
        "What this means:\nThe notes give standard parametrisations for conics. An ellipse\n\n$$\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$$\n\ncan be parametrised by\n\n$$x=a\\cos t,qquad y=b\\sin t,qquad 0\\le t\\le2\\pi.$$\n\nThis works because $\\cos^2t+\\sin^2t=1$.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000268",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.2-T",
      title: "Subtopic: calculus and parametric curves",
      order: 268,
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
        "00000007-0000-4000-8000-000000002671",
        "00000007-0000-4000-8000-000000002672",
        "00000007-0000-4000-8000-000000002673",
        "00000007-0000-4000-8000-000000002674",
        "00000007-0000-4000-8000-000000002675"
      ],
      lessonMarkdown:
        "What this means:\nFor a smooth parametric curve, the gradient can be found without eliminating the parameter. If $x'(t)\\ne0$, then\n\n$$\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}=\\frac{y'(t)}{x'(t)}.$$\n\nThis formula comes from the chain rule applied to $y=f(x(t))$.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000269",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.2-H",
      title:
        "Theorem/proposition family: dy/dx and higher derivative relationships for parametric curves",
      order: 269,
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
        "00000007-0000-4000-8000-000000002681",
        "00000007-0000-4000-8000-000000002682",
        "00000007-0000-4000-8000-000000002683",
        "00000007-0000-4000-8000-000000002684",
        "00000007-0000-4000-8000-000000002685"
      ],
      lessonMarkdown:
        "What this means:\nThe parametric derivative proposition states: if $x(t)$ and $y(t)$ are differentiable and $x'(t)\\ne0$, then\n\n$$\\frac{dy}{dx}=\\frac{y'(t)}{x'(t)}.$$\n\nFor higher derivatives, differentiate $dy/dx$ with respect to $t$ and divide by $dx/dt$ again. Always find the parameter value for the requested point before substituting.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000270",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.2-A",
      title: "Application: cycloid and curve of fastest descent context",
      order: 270,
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
        "00000007-0000-4000-8000-000000002691",
        "00000007-0000-4000-8000-000000002692",
        "00000007-0000-4000-8000-000000002693",
        "00000007-0000-4000-8000-000000002694",
        "00000007-0000-4000-8000-000000002695"
      ],
      lessonMarkdown:
        "What this means:\nThe cycloid is traced by a point on the rim of a circle rolling without slipping. For a circle of radius $r$ rolling along the $x$-axis, the locus is\n\n$$x=r(t-\\sin t),qquad y=r(1-\\cos t),qquad t\\ge0.$$\n\nThe notes connect the cycloid to the brachistochrone, the curve of fastest descent under gravity.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.2-C",
      title: "Worked examples: sketch parametric curves",
      order: 271,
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
        "00000007-0000-4000-8000-000000002701",
        "00000007-0000-4000-8000-000000002702",
        "00000007-0000-4000-8000-000000002703",
        "00000007-0000-4000-8000-000000002704",
        "00000007-0000-4000-8000-000000002705"
      ],
      lessonMarkdown:
        "What this means:\nParametric sketches can be built from known shapes, parameter tables, and derivative information. The spiral example\n\n$$x=t^2\\cos t,qquad y=t^2\\sin t$$\n\nhas angle $t$ and radius $t^2$, so the point rotates while moving farther from the origin. Tables at $t=0,\\pi/2,\\pi,3\\pi/2,\\ldots$ anchor the sketch.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.3-D",
      title: "Definitions: polar coordinates",
      order: 272,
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
        "00000007-0000-4000-8000-000000002711",
        "00000007-0000-4000-8000-000000002712",
        "00000007-0000-4000-8000-000000002713",
        "00000007-0000-4000-8000-000000002714",
        "00000007-0000-4000-8000-000000002715"
      ],
      lessonMarkdown:
        "What this means:\nPolar coordinates describe a point by distance from the origin and angle from the positive $x$-axis. The conversion formulae are\n\n$$x=r\\cos\\theta,qquad y=r\\sin\\theta,$$\n\n$$r=\\sqrt{x^2+y^2},qquad \\tan\\theta=\\frac{y}{x}$$\n\nwith quadrant care. Polar coordinates are not unique because adding $2\\pi$ to the angle gives the same point.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.3-T",
      title: "Subtopic: basic sketches of polar curves",
      order: 273,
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
        "00000007-0000-4000-8000-000000002721",
        "00000007-0000-4000-8000-000000002722",
        "00000007-0000-4000-8000-000000002723",
        "00000007-0000-4000-8000-000000002724",
        "00000007-0000-4000-8000-000000002725"
      ],
      lessonMarkdown:
        "What this means:\nA polar curve $r=f(\\theta)$ can often be sketched by first plotting $r$ against $\\theta$. Constant $r$ gives a circle centred at the origin. Constant $\\theta$ gives a ray from the origin. Symmetry checks help: if $f(-\\theta)=f(\\theta)$, the polar curve is symmetric about the $x$-axis.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.3-T",
      title: "Subtopic: sketching polar curves using calculus",
      order: 274,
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
        "00000007-0000-4000-8000-000000002731",
        "00000007-0000-4000-8000-000000002732",
        "00000007-0000-4000-8000-000000002733",
        "00000007-0000-4000-8000-000000002734",
        "00000007-0000-4000-8000-000000002735"
      ],
      lessonMarkdown:
        "What this means:\nA polar curve can be treated as a parametric curve with parameter $\\theta$:\n\n$$x=r\\cos\\theta,qquad y=r\\sin\\theta.$$\n\nDifferentiating gives\n\n$$\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}.$$\n\nUse this to locate horizontal and vertical tangents after a basic sketch is already understood.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.3-H",
      title:
        "Theorem/formula family: Cartesian-polar conversion and calculus features for polar curves",
      order: 275,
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
        "00000007-0000-4000-8000-000000002741",
        "00000007-0000-4000-8000-000000002742",
        "00000007-0000-4000-8000-000000002743",
        "00000007-0000-4000-8000-000000002744",
        "00000007-0000-4000-8000-000000002745"
      ],
      lessonMarkdown:
        "What this means:\nThe key polar formulae are the Cartesian conversions\n\n$$x=r\\cos\\theta,qquad y=r\\sin\\theta,qquad r^2=x^2+y^2,$$\n\nand the polar slope formula derived from parametric differentiation. Rather than memorising it alone, derive it from $x=r\\cos\\theta$ and $y=r\\sin\\theta$ so signs are correct.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000276",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.3-C",
      title: "Worked examples: sketch basic polar curves",
      order: 276,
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
        "00000007-0000-4000-8000-000000002751",
        "00000007-0000-4000-8000-000000002752",
        "00000007-0000-4000-8000-000000002753",
        "00000007-0000-4000-8000-000000002754",
        "00000007-0000-4000-8000-000000002755"
      ],
      lessonMarkdown:
        "What this means:\nFor a polar worked example, first understand the $r$-values, symmetry, and zeros. Then use calculus only if the sketch needs tangent accuracy. For $r=1-\\sin\\theta$, $r=0$ at $\\theta=\\pi/2$ and $r=2$ at $\\theta=3\\pi/2$, giving a cardioid with a cusp at the origin.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000277",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.4-A",
      title: "Application: Maple plotting for Cartesian, parametric, and polar curves",
      order: 277,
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
        "00000007-0000-4000-8000-000000002761",
        "00000007-0000-4000-8000-000000002762",
        "00000007-0000-4000-8000-000000002763"
      ],
      lessonMarkdown:
        "What this means:\nMaple can plot Cartesian, parametric, and polar curves. Parametric plots use a list such as\n\n$$\\texttt{plot}([3*\\texttt{sec}(t),2*\\texttt{tan}(t),t=-Pi/2..3*Pi/2]).$$\n\nPolar plots use the option\n\n$$\\texttt{coords=polar}.$$\n\nThe notes warn that Maple allows negative $r$, so polar plots may include features that need interpretation.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000278",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.P-Q",
      title:
        "Practice categories: Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordi...",
      order: 278,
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
        "00000007-0000-4000-8000-000000002771",
        "00000007-0000-4000-8000-000000002772",
        "00000007-0000-4000-8000-000000002773"
      ],
      lessonMarkdown:
        "What this means:\nC7 practice is about choosing the correct representation. Cartesian curves need domain, symmetry, intercepts, asymptotes, and derivative features. Parametric curves need parameter values, direction, and $dy/dx$. Polar curves need conversion formulae, $r$-value anchors, symmetry, and occasionally the polar slope formula. The final sketch must label the mathematical evidence.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      inventoryCode: "C7.1-T",
      kind: "application",
      title: "C7.1 Cartesian Curve-Sketching Overview",
      bodyMarkdown:
        "What this means:\nFor a Cartesian curve $y=f(x)$, build the sketch from structural information before drawing. The notes' checklist is: domain, symmetry, intercepts, vertical asymptotes, behaviour as $x\\to\\pm\\infty$, and calculus features such as stationary points, monotonicity, concavity, and tangents. A good exam sketch labels the evidence used to place the curve.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\text{domain}\\to\\text{symmetry}\\to\\text{intercepts}\\to\\text{asymptotes}\\to\\text{calculus features}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      inventoryCode: "C7.1-D",
      kind: "definition",
      title: "C7.1 Sketching Features and Asymptotes",
      bodyMarkdown:
        "What this means:\nA vertical asymptote occurs when the curve becomes unbounded near a vertical line $x=a$. A horizontal asymptote records a finite long-run value. An oblique asymptote is a non-horizontal line $y=ax+b$ with $a\\ne0$ such that\n\n$$\\lim_{x\\to\\infty}(f(x)-(ax+b))=0.$$\n\nTurning points come from derivative sign changes. Concavity features come from the sign of $f''$ or from geometric reasoning.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\lim_{x\\to\\infty}(f(x)-(ax+b))=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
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
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      inventoryCode: "C7.1-T",
      kind: "application",
      title: "C7.1 Cartesian Sketching Checklist",
      bodyMarkdown:
        "What this means:\nThe Cartesian checklist becomes efficient when each feature has a purpose. Domain catches holes and vertical asymptotes. Symmetry reduces work: $f(-x)=f(x)$ gives even symmetry about the $y$-axis, while $f(-x)=-f(x)$ gives odd symmetry about the origin. Intercepts anchor the sketch. First and second derivatives refine turning points, monotonicity, and concavity.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f(-x)=f(x),\\qquad f(-x)=-f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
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
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      inventoryCode: "C7.1-T",
      kind: "definition",
      title: "C7.1 Oblique Asymptotes",
      bodyMarkdown:
        "What this means:\nFor rational functions where the numerator degree is one more than the denominator degree, polynomial division often reveals an oblique asymptote. For\n\n$$f(x)=\\frac{x^2-4}{x+1},$$\n\nwe rewrite\n\n$$f(x)=x-1-\\frac{3}{x+1}.$$\n\nThe remainder term tends to $0$, so $y=x-1$ is the oblique asymptote, while $x=-1$ is a vertical asymptote.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{x^2-4}{x+1}=x-1-\\frac{3}{x+1}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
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
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      inventoryCode: "C7.1-C",
      kind: "computation",
      title: "C7.1 Cartesian Worked Sketches",
      bodyMarkdown:
        "What this means:\nA worked Cartesian sketch should combine algebraic anchors with derivative information. For $f(x)=xe^{-x^2}$, the function is odd and has intercept $(0,0)$. L'Hopital or dominance of $e^{x^2}$ gives $y=0$ as a horizontal asymptote. The derivative\n\n$$f'(x)=(1-2x^2)e^{-x^2}$$\n\nplaces stationary points at $x=\\pm1/\\sqrt2$.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f(x)=xe^{-x^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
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
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      inventoryCode: "C7.2-D",
      kind: "definition",
      title: "C7.2 Parametric Curves",
      bodyMarkdown:
        "What this means:\nA parametric curve gives both coordinates as functions of a parameter:\n\n$$x=x(t),\\qquad y=y(t).$$\n\nThe parameter can represent time, angle, or another variable. Unlike a Cartesian equation alone, a parametrisation records direction of motion and where the point is at each parameter value.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "(x(t),y(t))",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "parameter-gaussian-trainer",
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
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      inventoryCode: "C7.2-T",
      kind: "definition",
      title: "C7.2 Parametrising Conic Sections",
      bodyMarkdown:
        "What this means:\nThe notes give standard parametrisations for conics. An ellipse\n\n$$\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$$\n\ncan be parametrised by\n\n$$x=a\\cos t,qquad y=b\\sin t,qquad 0\\le t\\le2\\pi.$$\n\nThis works because $\\cos^2t+\\sin^2t=1$.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "x=a\\cos t,\\qquad y=b\\sin t",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002661",
        "00000007-0000-4000-8000-000000002662",
        "00000007-0000-4000-8000-000000002663"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000268",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      inventoryCode: "C7.2-T",
      kind: "application",
      title: "C7.2 Calculus with Parametric Curves",
      bodyMarkdown:
        "What this means:\nFor a smooth parametric curve, the gradient can be found without eliminating the parameter. If $x'(t)\\ne0$, then\n\n$$\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}=\\frac{y'(t)}{x'(t)}.$$\n\nThis formula comes from the chain rule applied to $y=f(x(t))$.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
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
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      inventoryCode: "C7.2-H",
      kind: "theorem",
      title: "C7.2 Parametric Derivative Formula",
      bodyMarkdown:
        "What this means:\nThe parametric derivative proposition states: if $x(t)$ and $y(t)$ are differentiable and $x'(t)\\ne0$, then\n\n$$\\frac{dy}{dx}=\\frac{y'(t)}{x'(t)}.$$\n\nFor higher derivatives, differentiate $dy/dx$ with respect to $t$ and divide by $dx/dt$ again. Always find the parameter value for the requested point before substituting.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{dy}{dx}=\\frac{y'(t)}{x'(t)}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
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
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      inventoryCode: "C7.2-A",
      kind: "application",
      title: "C7.2 Cycloid and Brachistochrone Context",
      bodyMarkdown:
        "What this means:\nThe cycloid is traced by a point on the rim of a circle rolling without slipping. For a circle of radius $r$ rolling along the $x$-axis, the locus is\n\n$$x=r(t-\\sin t),qquad y=r(1-\\cos t),qquad t\\ge0.$$\n\nThe notes connect the cycloid to the brachistochrone, the curve of fastest descent under gravity.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "x=r(t-\\sin t),\\qquad y=r(1-\\cos t)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002691",
        "00000007-0000-4000-8000-000000002692",
        "00000007-0000-4000-8000-000000002693",
        "00000007-0000-4000-8000-000000002694",
        "00000007-0000-4000-8000-000000002695"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      inventoryCode: "C7.2-C",
      kind: "computation",
      title: "C7.2 Parametric Worked Examples",
      bodyMarkdown:
        "What this means:\nParametric sketches can be built from known shapes, parameter tables, and derivative information. The spiral example\n\n$$x=t^2\\cos t,qquad y=t^2\\sin t$$\n\nhas angle $t$ and radius $t^2$, so the point rotates while moving farther from the origin. Tables at $t=0,\\pi/2,\\pi,3\\pi/2,\\ldots$ anchor the sketch.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "x=t^2\\cos t,\\qquad y=t^2\\sin t",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002701",
        "00000007-0000-4000-8000-000000002702",
        "00000007-0000-4000-8000-000000002703",
        "00000007-0000-4000-8000-000000002704",
        "00000007-0000-4000-8000-000000002705"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      inventoryCode: "C7.3-D",
      kind: "definition",
      title: "C7.3 Polar Coordinates",
      bodyMarkdown:
        "What this means:\nPolar coordinates describe a point by distance from the origin and angle from the positive $x$-axis. The conversion formulae are\n\n$$x=r\\cos\\theta,qquad y=r\\sin\\theta,$$\n\n$$r=\\sqrt{x^2+y^2},qquad \\tan\\theta=\\frac{y}{x}$$\n\nwith quadrant care. Polar coordinates are not unique because adding $2\\pi$ to the angle gives the same point.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "x=r\\cos\\theta,\\qquad y=r\\sin\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002711",
        "00000007-0000-4000-8000-000000002712",
        "00000007-0000-4000-8000-000000002713",
        "00000007-0000-4000-8000-000000002714",
        "00000007-0000-4000-8000-000000002715"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      inventoryCode: "C7.3-T",
      kind: "application",
      title: "C7.3 Basic Polar Sketches",
      bodyMarkdown:
        "What this means:\nA polar curve $r=f(\\theta)$ can often be sketched by first plotting $r$ against $\\theta$. Constant $r$ gives a circle centred at the origin. Constant $\\theta$ gives a ray from the origin. Symmetry checks help: if $f(-\\theta)=f(\\theta)$, the polar curve is symmetric about the $x$-axis.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "r=f(\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002721",
        "00000007-0000-4000-8000-000000002722",
        "00000007-0000-4000-8000-000000002723",
        "00000007-0000-4000-8000-000000002724",
        "00000007-0000-4000-8000-000000002725"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      inventoryCode: "C7.3-T",
      kind: "application",
      title: "C7.3 Polar Curves with Calculus",
      bodyMarkdown:
        "What this means:\nA polar curve can be treated as a parametric curve with parameter $\\theta$:\n\n$$x=r\\cos\\theta,qquad y=r\\sin\\theta.$$\n\nDifferentiating gives\n\n$$\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}.$$\n\nUse this to locate horizontal and vertical tangents after a basic sketch is already understood.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002731",
        "00000007-0000-4000-8000-000000002732",
        "00000007-0000-4000-8000-000000002733",
        "00000007-0000-4000-8000-000000002734",
        "00000007-0000-4000-8000-000000002735"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      inventoryCode: "C7.3-H",
      kind: "theorem",
      title: "C7.3 Polar Conversion and Slope Formulae",
      bodyMarkdown:
        "What this means:\nThe key polar formulae are the Cartesian conversions\n\n$$x=r\\cos\\theta,qquad y=r\\sin\\theta,qquad r^2=x^2+y^2,$$\n\nand the polar slope formula derived from parametric differentiation. Rather than memorising it alone, derive it from $x=r\\cos\\theta$ and $y=r\\sin\\theta$ so signs are correct.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "x=r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad r^2=x^2+y^2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002741",
        "00000007-0000-4000-8000-000000002742",
        "00000007-0000-4000-8000-000000002743",
        "00000007-0000-4000-8000-000000002744",
        "00000007-0000-4000-8000-000000002745"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000276",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      inventoryCode: "C7.3-C",
      kind: "computation",
      title: "C7.3 Polar Worked Sketches",
      bodyMarkdown:
        "What this means:\nFor a polar worked example, first understand the $r$-values, symmetry, and zeros. Then use calculus only if the sketch needs tangent accuracy. For $r=1-\\sin\\theta$, $r=0$ at $\\theta=\\pi/2$ and $r=2$ at $\\theta=3\\pi/2$, giving a cardioid with a cusp at the origin.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "r=1-\\sin\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002751",
        "00000007-0000-4000-8000-000000002752",
        "00000007-0000-4000-8000-000000002753",
        "00000007-0000-4000-8000-000000002754",
        "00000007-0000-4000-8000-000000002755"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000277",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000277",
      inventoryCode: "C7.4-A",
      kind: "application",
      title: "C7.4 Maple Plotting for Curves",
      bodyMarkdown:
        "What this means:\nMaple can plot Cartesian, parametric, and polar curves. Parametric plots use a list such as\n\n$$\\texttt{plot}([3*\\texttt{sec}(t),2*\\texttt{tan}(t),t=-Pi/2..3*Pi/2]).$$\n\nPolar plots use the option\n\n$$\\texttt{coords=polar}.$$\n\nThe notes warn that Maple allows negative $r$, so polar plots may include features that need interpretation.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\texttt{coords=polar}",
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
        "00000007-0000-4000-8000-000000002761",
        "00000007-0000-4000-8000-000000002762",
        "00000007-0000-4000-8000-000000002763"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000278",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      inventoryCode: "C7.P-Q",
      kind: "computation",
      title: "C7 Practice Strategy",
      bodyMarkdown:
        "What this means:\nC7 practice is about choosing the correct representation. Cartesian curves need domain, symmetry, intercepts, asymptotes, and derivative features. Parametric curves need parameter values, direction, and $dy/dx$. Polar curves need conversion formulae, $r$-value anchors, symmetry, and occasionally the polar slope formula. The final sketch must label the mathematical evidence.\n\nWhy this matters:\nCurve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.\n\nSmall example to anchor it:\nA useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.\n\nCommon trap:\nSketching from a graph shape without derivative evidence.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\text{coordinate form}\\to\\text{features}\\to\\text{derivatives}\\to\\text{labelled sketch}",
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
        "00000007-0000-4000-8000-000000002771",
        "00000007-0000-4000-8000-000000002772",
        "00000007-0000-4000-8000-000000002773"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      inventoryCode: "C7.1-T",
      title: "Plan a sketch before drawing",
      promptMarkdown:
        "Goal: List the first decisions for sketching a Cartesian curve. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes.",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Find the domain and excluded points.",
        "Check symmetry and intercepts.",
        "Find asymptotes before using derivatives for local shape.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000005-0000-4000-8000-000000000262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      inventoryCode: "C7.1-D",
      title: "Identify an oblique asymptote",
      promptMarkdown:
        "Goal: Show that $y=x+1$ is an oblique asymptote for $f(x)=x+1+\\frac{2}{x-2}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features.",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute the difference $f(x)-(x+1)=\\frac{2}{x-2}$.",
        "Take the limit as $x\\to\\infty$.",
        "The difference tends to $0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000005-0000-4000-8000-000000000263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      inventoryCode: "C7.1-T",
      title: "Use odd symmetry",
      promptMarkdown:
        "Goal: Explain why $f(x)=xe^{-x^2}$ is odd. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: checklist for sketching curves from a Cartesian equation.",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Substitute $-x$ into the formula.",
        "$f(-x)=(-x)e^{-(-x)^2}=-xe^{-x^2}$.",
        "Compare with $-f(x)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000005-0000-4000-8000-000000000264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      inventoryCode: "C7.1-T",
      title: "Find the oblique asymptote by division",
      promptMarkdown:
        "Goal: Find the oblique asymptote of $f(x)=\\frac{x^2-4}{x+1}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: oblique asymptotes and long-run linear behaviour.",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Divide $x^2-4$ by $x+1$.",
        "Get quotient $x-1$ and remainder $-3$.",
        "The remainder term $-3/(x+1)$ tends to $0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000005-0000-4000-8000-000000000265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      inventoryCode: "C7.1-C",
      title: "Sketch $xe^{-x^2}$",
      promptMarkdown:
        "Goal: Identify the main sketching features of $f(x)=xe^{-x^2}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: sketch Cartesian curves from calculus data.",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Domain is all real numbers and the function is odd.",
        "The only intercept is $(0,0)$.",
        "$f'(x)=0$ at $x=\\pm1/\\sqrt2$, and $y=0$ is a horizontal asymptote.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000005-0000-4000-8000-000000000266",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      inventoryCode: "C7.2-D",
      title: "Eliminate the parameter in projectile motion",
      promptMarkdown:
        "Goal: Given $x(t)=20t$ and $y(t)=50-5t^2$, find the Cartesian equation. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: parametric curve; parameter; parametrisation of conics.",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "From $x=20t$, get $t=x/20$.",
        "Substitute into $y=50-5t^2$.",
        "Simplify the square.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000005-0000-4000-8000-000000000267",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      inventoryCode: "C7.2-T",
      title: "Verify an ellipse parametrisation",
      promptMarkdown:
        "Goal: Show that $x=a\\cos t$, $y=b\\sin t$ lies on the ellipse. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: parametrisation of conic sections.",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute $x^2/a^2=\\cos^2t$.",
        "Compute $y^2/b^2=\\sin^2t$.",
        "Add the two expressions.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000005-0000-4000-8000-000000000268",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      inventoryCode: "C7.2-T",
      title: "Use a parameter to find a tangent slope",
      promptMarkdown:
        "Goal: For $x=t^2-1$, $y=t^3+2t$, find $dy/dx$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: calculus and parametric curves.",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Differentiate $x$ and $y$ with respect to $t$.",
        "$x'(t)=2t$ and $y'(t)=3t^2+2$.",
        "Divide $y'(t)$ by $x'(t)$ where $t\\ne0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000005-0000-4000-8000-000000000269",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      inventoryCode: "C7.2-H",
      title: "Find a tangent at a specified point",
      promptMarkdown:
        "Goal: Find the tangent to $x=t^2-1$, $y=t^3+2t$ at $(0,3)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: dy/dx and higher derivative relationships for parametric curves.",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The point $(0,3)$ occurs at $t=1$.",
        "$dy/dx=(3t^2+2)/(2t)$.",
        "At $t=1$, the slope is $5/2$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000005-0000-4000-8000-000000000270",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      inventoryCode: "C7.2-A",
      title: "Write the cycloid parametrisation",
      promptMarkdown:
        "Goal: State the cycloid parametrisation for a rolling circle of radius $r$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: cycloid and curve of fastest descent context.",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "A rolling distance of $rt$ moves the centre horizontally.",
        "The point on the rim contributes $-r\\sin t$ horizontally.",
        "The vertical displacement after shifting up is $r(1-\\cos t)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000005-0000-4000-8000-000000000271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      inventoryCode: "C7.2-C",
      title: "Recognise a spiral from polar-style parametrics",
      promptMarkdown:
        "Goal: Explain why $x=t^2\\cos t$, $y=t^2\\sin t$ gives a spiral. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids.",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compare with $x=r\\cos t$, $y=r\\sin t$.",
        "Here the radius is $r=t^2$.",
        "As $t$ increases, the angle turns and the radius grows.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000005-0000-4000-8000-000000000272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      inventoryCode: "C7.3-D",
      title: "Convert from polar to Cartesian",
      promptMarkdown:
        "Goal: Convert $(2,\\pi/4)$ to Cartesian coordinates. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: polar coordinates; polar curve r=f(theta).",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $x=2\\cos(\\pi/4)$.",
        "Use $y=2\\sin(\\pi/4)$.",
        "Simplify the square-root values.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000005-0000-4000-8000-000000000273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      inventoryCode: "C7.3-T",
      title: "Convert a simple polar circle",
      promptMarkdown:
        "Goal: Show that $r=2\\sin\\theta$ is a circle. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: basic sketches of polar curves.",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Multiply by $r$ to get $r^2=2r\\sin\\theta$.",
        "Use $r^2=x^2+y^2$ and $r\\sin\\theta=y$.",
        "Complete the square.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000005-0000-4000-8000-000000000274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      inventoryCode: "C7.3-T",
      title: "Set up the derivative for a cardioid",
      promptMarkdown:
        "Goal: For $r=1-\\sin\\theta$, write $x(\\theta)$ and $y(\\theta)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: sketching polar curves using calculus.",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $x=r\\cos\\theta$.",
        "Use $y=r\\sin\\theta$.",
        "Substitute $r=1-\\sin\\theta$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000005-0000-4000-8000-000000000275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      inventoryCode: "C7.3-H",
      title: "Derive the polar slope numerator and denominator",
      promptMarkdown:
        "Goal: Differentiate $x=r\\cos\\theta$ and $y=r\\sin\\theta$ with respect to $\\theta$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Cartesian-polar conversion and calculus features for polar curves.",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$dx/d\\theta=(dr/d\\theta)\\cos\\theta-r\\sin\\theta$.",
        "$dy/d\\theta=(dr/d\\theta)\\sin\\theta+r\\cos\\theta$.",
        "Divide $dy/d\\theta$ by $dx/d\\theta$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000005-0000-4000-8000-000000000276",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      inventoryCode: "C7.3-C",
      title: "Sketch a cardioid from values",
      promptMarkdown:
        "Goal: Find the key $r$-values for $r=1-\\sin\\theta$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: sketch basic polar curves; use calculus to analyze polar curves.",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "At $\\theta=0$, $r=1$.",
        "At $\\theta=\\pi/2$, $r=0$.",
        "At $\\theta=3\\pi/2$, $r=2$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000005-0000-4000-8000-000000000277",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000277",
      inventoryCode: "C7.4-A",
      title: "Select the polar plotting option",
      promptMarkdown:
        "Goal: What Maple option requests polar coordinates in a plot? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Maple plotting for Cartesian, parametric, and polar curves.",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Write the radial expression and angle range.",
        "Pass the coordinate system as a plot option.",
        "Remember that Maple may plot negative $r$ values.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000005-0000-4000-8000-000000000278",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      inventoryCode: "C7.P-Q",
      title: "Choose a sketching workflow",
      promptMarkdown:
        "Goal: Write a chapter-wide curve-sketching checklist. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordinates, polar calculus, Maple.",
        "Write the formal anchor before calculating: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Identify whether the curve is Cartesian, parametric, or polar.",
        "Find anchors: domain, intercepts, parameter values, or polar radii.",
        "Use derivatives to refine slope, turning points, and tangents.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Sketching from a graph shape without derivative evidence."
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
      id: "00000006-0000-4000-8000-000000000261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      inventoryCode: "C7.1-T",
      title: "Practice set: C7.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603"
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
      id: "00000006-0000-4000-8000-000000000262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      inventoryCode: "C7.1-D",
      title: "Practice set: C7.1-D",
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
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      inventoryCode: "C7.1-T",
      title: "Practice set: C7.1-T",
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
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      inventoryCode: "C7.1-T",
      title: "Practice set: C7.1-T",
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
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      inventoryCode: "C7.1-C",
      title: "Practice set: C7.1-C",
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
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000266",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      inventoryCode: "C7.2-D",
      title: "Practice set: C7.2-D",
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
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000267",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      inventoryCode: "C7.2-T",
      title: "Practice set: C7.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002661",
        "00000007-0000-4000-8000-000000002662",
        "00000007-0000-4000-8000-000000002663"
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
      id: "00000006-0000-4000-8000-000000000268",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      inventoryCode: "C7.2-T",
      title: "Practice set: C7.2-T",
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
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000269",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      inventoryCode: "C7.2-H",
      title: "Practice set: C7.2-H",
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
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000270",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      inventoryCode: "C7.2-A",
      title: "Practice set: C7.2-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002691",
        "00000007-0000-4000-8000-000000002692",
        "00000007-0000-4000-8000-000000002693",
        "00000007-0000-4000-8000-000000002694",
        "00000007-0000-4000-8000-000000002695"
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
      id: "00000006-0000-4000-8000-000000000271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      inventoryCode: "C7.2-C",
      title: "Practice set: C7.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002701",
        "00000007-0000-4000-8000-000000002702",
        "00000007-0000-4000-8000-000000002703",
        "00000007-0000-4000-8000-000000002704",
        "00000007-0000-4000-8000-000000002705"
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
      id: "00000006-0000-4000-8000-000000000272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      inventoryCode: "C7.3-D",
      title: "Practice set: C7.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002711",
        "00000007-0000-4000-8000-000000002712",
        "00000007-0000-4000-8000-000000002713",
        "00000007-0000-4000-8000-000000002714",
        "00000007-0000-4000-8000-000000002715"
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
      id: "00000006-0000-4000-8000-000000000273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      inventoryCode: "C7.3-T",
      title: "Practice set: C7.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002721",
        "00000007-0000-4000-8000-000000002722",
        "00000007-0000-4000-8000-000000002723",
        "00000007-0000-4000-8000-000000002724",
        "00000007-0000-4000-8000-000000002725"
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
      id: "00000006-0000-4000-8000-000000000274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      inventoryCode: "C7.3-T",
      title: "Practice set: C7.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002731",
        "00000007-0000-4000-8000-000000002732",
        "00000007-0000-4000-8000-000000002733",
        "00000007-0000-4000-8000-000000002734",
        "00000007-0000-4000-8000-000000002735"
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
      id: "00000006-0000-4000-8000-000000000275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      inventoryCode: "C7.3-H",
      title: "Practice set: C7.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002741",
        "00000007-0000-4000-8000-000000002742",
        "00000007-0000-4000-8000-000000002743",
        "00000007-0000-4000-8000-000000002744",
        "00000007-0000-4000-8000-000000002745"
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
      id: "00000006-0000-4000-8000-000000000276",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      inventoryCode: "C7.3-C",
      title: "Practice set: C7.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002751",
        "00000007-0000-4000-8000-000000002752",
        "00000007-0000-4000-8000-000000002753",
        "00000007-0000-4000-8000-000000002754",
        "00000007-0000-4000-8000-000000002755"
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
      id: "00000006-0000-4000-8000-000000000277",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000277",
      inventoryCode: "C7.4-A",
      title: "Practice set: C7.4-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002761",
        "00000007-0000-4000-8000-000000002762",
        "00000007-0000-4000-8000-000000002763"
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
      id: "00000006-0000-4000-8000-000000000278",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      inventoryCode: "C7.P-Q",
      title: "Practice set: C7.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000002771",
        "00000007-0000-4000-8000-000000002772",
        "00000007-0000-4000-8000-000000002773"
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
      id: "00000007-0000-4000-8000-000000002601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000261",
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
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000261",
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
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C7.1-T: Choose the safest first step for a Cartesian sketch.",
      promptLatex: "y=f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002603-a",
          label: "A",
          bodyMarkdown:
            "Find the domain before intercepts, asymptotes, or calculus features."
        },
        {
          id: "00000007-0000-4000-8000-000000002603-b",
          label: "B",
          bodyMarkdown: "Differentiate before checking where the formula is defined."
        },
        {
          id: "00000007-0000-4000-8000-000000002603-c",
          label: "C",
          bodyMarkdown: "Draw the curve first, then choose asymptotes to match it."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002603-a"]
      },
      hints: [
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000262",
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
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000262",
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
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.1-D: Choose the safest first step for a Cartesian sketch.",
      promptLatex: "y=f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002613-a",
          label: "A",
          bodyMarkdown:
            "Find the domain before intercepts, asymptotes, or calculus features."
        },
        {
          id: "00000007-0000-4000-8000-000000002613-b",
          label: "B",
          bodyMarkdown: "Differentiate before checking where the formula is defined."
        },
        {
          id: "00000007-0000-4000-8000-000000002613-c",
          label: "C",
          bodyMarkdown: "Draw the curve first, then choose asymptotes to match it."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002613-a"]
      },
      hints: [
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002614",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.1-D: Fill the oblique-asymptote calculation.",
      promptLatex: "\\frac{x^2-4}{x+1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000026291",
            promptMarkdown: "Rewritten expression.",
            acceptedLatex: ["x-1-\\frac{3}{x+1}"],
            hintMarkdown: "Divide $x^2-4$ by $x+1$."
          },
          {
            id: "00000012-0000-4000-8000-000000026292",
            promptMarkdown: "Limit of the remainder term.",
            acceptedLatex: ["0"],
            hintMarkdown: "Take the limit of $-3/(x+1)$ as $x\\to\\infty$."
          },
          {
            id: "00000012-0000-4000-8000-000000026293",
            promptMarkdown: "Oblique asymptote.",
            acceptedLatex: ["y=x-1"],
            hintMarkdown: "Use the quotient part as the asymptote."
          }
        ]
      },
      hints: [
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002615",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000262",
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
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000263",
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
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000263",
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
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.1-T: Choose the safest first step for a Cartesian sketch.",
      promptLatex: "y=f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002623-a",
          label: "A",
          bodyMarkdown:
            "Find the domain before intercepts, asymptotes, or calculus features."
        },
        {
          id: "00000007-0000-4000-8000-000000002623-b",
          label: "B",
          bodyMarkdown: "Differentiate before checking where the formula is defined."
        },
        {
          id: "00000007-0000-4000-8000-000000002623-c",
          label: "C",
          bodyMarkdown: "Draw the curve first, then choose asymptotes to match it."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002623-a"]
      },
      hints: [
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002624",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.1-T: Fill the oblique-asymptote calculation.",
      promptLatex: "\\frac{x^2-4}{x+1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000026391",
            promptMarkdown: "Rewritten expression.",
            acceptedLatex: ["x-1-\\frac{3}{x+1}"],
            hintMarkdown: "Divide $x^2-4$ by $x+1$."
          },
          {
            id: "00000012-0000-4000-8000-000000026392",
            promptMarkdown: "Limit of the remainder term.",
            acceptedLatex: ["0"],
            hintMarkdown: "Take the limit of $-3/(x+1)$ as $x\\to\\infty$."
          },
          {
            id: "00000012-0000-4000-8000-000000026393",
            promptMarkdown: "Oblique asymptote.",
            acceptedLatex: ["y=x-1"],
            hintMarkdown: "Use the quotient part as the asymptote."
          }
        ]
      },
      hints: [
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002625",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000263",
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
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000264",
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
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000264",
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
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.1-T: Choose the safest first step for a Cartesian sketch.",
      promptLatex: "y=f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002633-a",
          label: "A",
          bodyMarkdown:
            "Find the domain before intercepts, asymptotes, or calculus features."
        },
        {
          id: "00000007-0000-4000-8000-000000002633-b",
          label: "B",
          bodyMarkdown: "Differentiate before checking where the formula is defined."
        },
        {
          id: "00000007-0000-4000-8000-000000002633-c",
          label: "C",
          bodyMarkdown: "Draw the curve first, then choose asymptotes to match it."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002633-a"]
      },
      hints: [
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002634",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.1-T: Fill the oblique-asymptote calculation.",
      promptLatex: "\\frac{x^2-4}{x+1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000026491",
            promptMarkdown: "Rewritten expression.",
            acceptedLatex: ["x-1-\\frac{3}{x+1}"],
            hintMarkdown: "Divide $x^2-4$ by $x+1$."
          },
          {
            id: "00000012-0000-4000-8000-000000026492",
            promptMarkdown: "Limit of the remainder term.",
            acceptedLatex: ["0"],
            hintMarkdown: "Take the limit of $-3/(x+1)$ as $x\\to\\infty$."
          },
          {
            id: "00000012-0000-4000-8000-000000026493",
            promptMarkdown: "Oblique asymptote.",
            acceptedLatex: ["y=x-1"],
            hintMarkdown: "Use the quotient part as the asymptote."
          }
        ]
      },
      hints: [
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002635",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000264",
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
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000265",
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
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000265",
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
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.1-C: Choose the safest first step for a Cartesian sketch.",
      promptLatex: "y=f(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002643-a",
          label: "A",
          bodyMarkdown:
            "Find the domain before intercepts, asymptotes, or calculus features."
        },
        {
          id: "00000007-0000-4000-8000-000000002643-b",
          label: "B",
          bodyMarkdown: "Differentiate before checking where the formula is defined."
        },
        {
          id: "00000007-0000-4000-8000-000000002643-c",
          label: "C",
          bodyMarkdown: "Draw the curve first, then choose asymptotes to match it."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002643-a"]
      },
      hints: [
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002644",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.1-C: Fill the oblique-asymptote calculation.",
      promptLatex: "\\frac{x^2-4}{x+1}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000026591",
            promptMarkdown: "Rewritten expression.",
            acceptedLatex: ["x-1-\\frac{3}{x+1}"],
            hintMarkdown: "Divide $x^2-4$ by $x+1$."
          },
          {
            id: "00000012-0000-4000-8000-000000026592",
            promptMarkdown: "Limit of the remainder term.",
            acceptedLatex: ["0"],
            hintMarkdown: "Take the limit of $-3/(x+1)$ as $x\\to\\infty$."
          },
          {
            id: "00000012-0000-4000-8000-000000026593",
            promptMarkdown: "Oblique asymptote.",
            acceptedLatex: ["y=x-1"],
            hintMarkdown: "Use the quotient part as the asymptote."
          }
        ]
      },
      hints: [
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002645",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000265",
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
        "Use the C7 method from C7.1 Cartesian curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000266",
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
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000266",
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
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.2-D: Choose the advantage of parametric form.",
      promptLatex: "(x(t),y(t))",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002653-a",
          label: "A",
          bodyMarkdown:
            "A parametrisation can record direction and timing, not just the geometric path."
        },
        {
          id: "00000007-0000-4000-8000-000000002653-b",
          label: "B",
          bodyMarkdown: "A parametrisation always hides the direction of motion."
        },
        {
          id: "00000007-0000-4000-8000-000000002653-c",
          label: "C",
          bodyMarkdown: "A Cartesian equation always gives the time at each point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002653-a"]
      },
      hints: [
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002654",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.2-D: Fill the tangent calculation at $(0,3)$.",
      promptLatex: "x=t^2-1,\\quad y=t^3+2t",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000026691",
            promptMarkdown: "Parameter value.",
            acceptedLatex: ["1"],
            hintMarkdown: "Solve $t^2-1=0$ and $t^3+2t=3$ together."
          },
          {
            id: "00000012-0000-4000-8000-000000026692",
            promptMarkdown: "Formula for $dy/dx$.",
            acceptedLatex: ["\\frac{3t^2+2}{2t}"],
            hintMarkdown: "Divide $dy/dt$ by $dx/dt$."
          },
          {
            id: "00000012-0000-4000-8000-000000026693",
            promptMarkdown: "Slope at the point.",
            acceptedLatex: ["\\frac52", "5/2"],
            hintMarkdown: "Substitute $t=1$."
          }
        ]
      },
      hints: [
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002655",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000266",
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
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000267",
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
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000267",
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
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C7.2-T: Choose the advantage of parametric form.",
      promptLatex: "(x(t),y(t))",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002663-a",
          label: "A",
          bodyMarkdown:
            "A parametrisation can record direction and timing, not just the geometric path."
        },
        {
          id: "00000007-0000-4000-8000-000000002663-b",
          label: "B",
          bodyMarkdown: "A parametrisation always hides the direction of motion."
        },
        {
          id: "00000007-0000-4000-8000-000000002663-c",
          label: "C",
          bodyMarkdown: "A Cartesian equation always gives the time at each point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002663-a"]
      },
      hints: [
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002671",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000268",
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
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002672",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000268",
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
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002673",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.2-T: Choose the advantage of parametric form.",
      promptLatex: "(x(t),y(t))",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002673-a",
          label: "A",
          bodyMarkdown:
            "A parametrisation can record direction and timing, not just the geometric path."
        },
        {
          id: "00000007-0000-4000-8000-000000002673-b",
          label: "B",
          bodyMarkdown: "A parametrisation always hides the direction of motion."
        },
        {
          id: "00000007-0000-4000-8000-000000002673-c",
          label: "C",
          bodyMarkdown: "A Cartesian equation always gives the time at each point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002673-a"]
      },
      hints: [
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002674",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.2-T: Fill the tangent calculation at $(0,3)$.",
      promptLatex: "x=t^2-1,\\quad y=t^3+2t",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000026891",
            promptMarkdown: "Parameter value.",
            acceptedLatex: ["1"],
            hintMarkdown: "Solve $t^2-1=0$ and $t^3+2t=3$ together."
          },
          {
            id: "00000012-0000-4000-8000-000000026892",
            promptMarkdown: "Formula for $dy/dx$.",
            acceptedLatex: ["\\frac{3t^2+2}{2t}"],
            hintMarkdown: "Divide $dy/dt$ by $dx/dt$."
          },
          {
            id: "00000012-0000-4000-8000-000000026893",
            promptMarkdown: "Slope at the point.",
            acceptedLatex: ["\\frac52", "5/2"],
            hintMarkdown: "Substitute $t=1$."
          }
        ]
      },
      hints: [
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002675",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000268",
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
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002681",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000269",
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
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002682",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000269",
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
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002683",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.2-H: Choose the advantage of parametric form.",
      promptLatex: "(x(t),y(t))",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002683-a",
          label: "A",
          bodyMarkdown:
            "A parametrisation can record direction and timing, not just the geometric path."
        },
        {
          id: "00000007-0000-4000-8000-000000002683-b",
          label: "B",
          bodyMarkdown: "A parametrisation always hides the direction of motion."
        },
        {
          id: "00000007-0000-4000-8000-000000002683-c",
          label: "C",
          bodyMarkdown: "A Cartesian equation always gives the time at each point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002683-a"]
      },
      hints: [
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002684",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.2-H: Fill the tangent calculation at $(0,3)$.",
      promptLatex: "x=t^2-1,\\quad y=t^3+2t",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000026991",
            promptMarkdown: "Parameter value.",
            acceptedLatex: ["1"],
            hintMarkdown: "Solve $t^2-1=0$ and $t^3+2t=3$ together."
          },
          {
            id: "00000012-0000-4000-8000-000000026992",
            promptMarkdown: "Formula for $dy/dx$.",
            acceptedLatex: ["\\frac{3t^2+2}{2t}"],
            hintMarkdown: "Divide $dy/dt$ by $dx/dt$."
          },
          {
            id: "00000012-0000-4000-8000-000000026993",
            promptMarkdown: "Slope at the point.",
            acceptedLatex: ["\\frac52", "5/2"],
            hintMarkdown: "Substitute $t=1$."
          }
        ]
      },
      hints: [
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002685",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000269",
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
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002691",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000270",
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
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002692",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000270",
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
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002693",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.2-A: Choose the advantage of parametric form.",
      promptLatex: "(x(t),y(t))",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002693-a",
          label: "A",
          bodyMarkdown:
            "A parametrisation can record direction and timing, not just the geometric path."
        },
        {
          id: "00000007-0000-4000-8000-000000002693-b",
          label: "B",
          bodyMarkdown: "A parametrisation always hides the direction of motion."
        },
        {
          id: "00000007-0000-4000-8000-000000002693-c",
          label: "C",
          bodyMarkdown: "A Cartesian equation always gives the time at each point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002693-a"]
      },
      hints: [
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002694",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.2-A: Fill the tangent calculation at $(0,3)$.",
      promptLatex: "x=t^2-1,\\quad y=t^3+2t",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000027091",
            promptMarkdown: "Parameter value.",
            acceptedLatex: ["1"],
            hintMarkdown: "Solve $t^2-1=0$ and $t^3+2t=3$ together."
          },
          {
            id: "00000012-0000-4000-8000-000000027092",
            promptMarkdown: "Formula for $dy/dx$.",
            acceptedLatex: ["\\frac{3t^2+2}{2t}"],
            hintMarkdown: "Divide $dy/dt$ by $dx/dt$."
          },
          {
            id: "00000012-0000-4000-8000-000000027093",
            promptMarkdown: "Slope at the point.",
            acceptedLatex: ["\\frac52", "5/2"],
            hintMarkdown: "Substitute $t=1$."
          }
        ]
      },
      hints: [
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002695",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000270",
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
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002701",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000271",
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
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002702",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000271",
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
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002703",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.2-C: Choose the advantage of parametric form.",
      promptLatex: "(x(t),y(t))",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002703-a",
          label: "A",
          bodyMarkdown:
            "A parametrisation can record direction and timing, not just the geometric path."
        },
        {
          id: "00000007-0000-4000-8000-000000002703-b",
          label: "B",
          bodyMarkdown: "A parametrisation always hides the direction of motion."
        },
        {
          id: "00000007-0000-4000-8000-000000002703-c",
          label: "C",
          bodyMarkdown: "A Cartesian equation always gives the time at each point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002703-a"]
      },
      hints: [
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002704",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C7.2-C: Fill the tangent calculation at $(0,3)$.",
      promptLatex: "x=t^2-1,\\quad y=t^3+2t",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000027191",
            promptMarkdown: "Parameter value.",
            acceptedLatex: ["1"],
            hintMarkdown: "Solve $t^2-1=0$ and $t^3+2t=3$ together."
          },
          {
            id: "00000012-0000-4000-8000-000000027192",
            promptMarkdown: "Formula for $dy/dx$.",
            acceptedLatex: ["\\frac{3t^2+2}{2t}"],
            hintMarkdown: "Divide $dy/dt$ by $dx/dt$."
          },
          {
            id: "00000012-0000-4000-8000-000000027193",
            promptMarkdown: "Slope at the point.",
            acceptedLatex: ["\\frac52", "5/2"],
            hintMarkdown: "Substitute $t=1$."
          }
        ]
      },
      hints: [
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002705",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000271",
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
        "Use the C7 method from C7.2 Parametric curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002711",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000272",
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
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002712",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000272",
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
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002713",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.3-D: Choose the Cartesian interpretation.",
      promptLatex: "r=2\\sin\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002713-a",
          label: "A",
          bodyMarkdown: "$r=2\\sin\\theta$ is the circle $x^2+(y-1)^2=1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002713-b",
          label: "B",
          bodyMarkdown: "$r=2\\sin\\theta$ is the vertical line $y=2$."
        },
        {
          id: "00000007-0000-4000-8000-000000002713-c",
          label: "C",
          bodyMarkdown: "$r=2\\sin\\theta$ is a circle centred at $(1,0)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002713-a"]
      },
      hints: [
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002714",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C7.3-D: Fill the conversion of $r=2\\sin\\theta$ to Cartesian form.",
      promptLatex: "r=2\\sin\\theta",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000027291",
            promptMarkdown: "Equation after multiplying by $r$.",
            acceptedLatex: ["r^2=2r\\sin\\theta"],
            hintMarkdown: "Multiply both sides by $r$."
          },
          {
            id: "00000012-0000-4000-8000-000000027292",
            promptMarkdown: "Cartesian equation before completing the square.",
            acceptedLatex: ["x^2+y^2=2y"],
            hintMarkdown: "Use $r^2=x^2+y^2$ and $r\\sin\\theta=y$."
          },
          {
            id: "00000012-0000-4000-8000-000000027293",
            promptMarkdown: "Circle equation.",
            acceptedLatex: ["x^2+(y-1)^2=1"],
            hintMarkdown: "Complete the square in $y$."
          }
        ]
      },
      hints: [
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002715",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000272",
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
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002721",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000273",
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
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002722",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000273",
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
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002723",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.3-T: Choose the Cartesian interpretation.",
      promptLatex: "r=2\\sin\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002723-a",
          label: "A",
          bodyMarkdown: "$r=2\\sin\\theta$ is the circle $x^2+(y-1)^2=1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002723-b",
          label: "B",
          bodyMarkdown: "$r=2\\sin\\theta$ is the vertical line $y=2$."
        },
        {
          id: "00000007-0000-4000-8000-000000002723-c",
          label: "C",
          bodyMarkdown: "$r=2\\sin\\theta$ is a circle centred at $(1,0)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002723-a"]
      },
      hints: [
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002724",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C7.3-T: Fill the conversion of $r=2\\sin\\theta$ to Cartesian form.",
      promptLatex: "r=2\\sin\\theta",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000027391",
            promptMarkdown: "Equation after multiplying by $r$.",
            acceptedLatex: ["r^2=2r\\sin\\theta"],
            hintMarkdown: "Multiply both sides by $r$."
          },
          {
            id: "00000012-0000-4000-8000-000000027392",
            promptMarkdown: "Cartesian equation before completing the square.",
            acceptedLatex: ["x^2+y^2=2y"],
            hintMarkdown: "Use $r^2=x^2+y^2$ and $r\\sin\\theta=y$."
          },
          {
            id: "00000012-0000-4000-8000-000000027393",
            promptMarkdown: "Circle equation.",
            acceptedLatex: ["x^2+(y-1)^2=1"],
            hintMarkdown: "Complete the square in $y$."
          }
        ]
      },
      hints: [
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002725",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000273",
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
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002731",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000274",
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
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002732",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000274",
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
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002733",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.3-T: Choose the Cartesian interpretation.",
      promptLatex: "r=2\\sin\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002733-a",
          label: "A",
          bodyMarkdown: "$r=2\\sin\\theta$ is the circle $x^2+(y-1)^2=1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002733-b",
          label: "B",
          bodyMarkdown: "$r=2\\sin\\theta$ is the vertical line $y=2$."
        },
        {
          id: "00000007-0000-4000-8000-000000002733-c",
          label: "C",
          bodyMarkdown: "$r=2\\sin\\theta$ is a circle centred at $(1,0)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002733-a"]
      },
      hints: [
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002734",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C7.3-T: Fill the conversion of $r=2\\sin\\theta$ to Cartesian form.",
      promptLatex: "r=2\\sin\\theta",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000027491",
            promptMarkdown: "Equation after multiplying by $r$.",
            acceptedLatex: ["r^2=2r\\sin\\theta"],
            hintMarkdown: "Multiply both sides by $r$."
          },
          {
            id: "00000012-0000-4000-8000-000000027492",
            promptMarkdown: "Cartesian equation before completing the square.",
            acceptedLatex: ["x^2+y^2=2y"],
            hintMarkdown: "Use $r^2=x^2+y^2$ and $r\\sin\\theta=y$."
          },
          {
            id: "00000012-0000-4000-8000-000000027493",
            promptMarkdown: "Circle equation.",
            acceptedLatex: ["x^2+(y-1)^2=1"],
            hintMarkdown: "Complete the square in $y$."
          }
        ]
      },
      hints: [
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002735",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000274",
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
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002741",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000275",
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
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002742",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000275",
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
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002743",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.3-H: Choose the Cartesian interpretation.",
      promptLatex: "r=2\\sin\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002743-a",
          label: "A",
          bodyMarkdown: "$r=2\\sin\\theta$ is the circle $x^2+(y-1)^2=1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002743-b",
          label: "B",
          bodyMarkdown: "$r=2\\sin\\theta$ is the vertical line $y=2$."
        },
        {
          id: "00000007-0000-4000-8000-000000002743-c",
          label: "C",
          bodyMarkdown: "$r=2\\sin\\theta$ is a circle centred at $(1,0)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002743-a"]
      },
      hints: [
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002744",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C7.3-H: Fill the conversion of $r=2\\sin\\theta$ to Cartesian form.",
      promptLatex: "r=2\\sin\\theta",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000027591",
            promptMarkdown: "Equation after multiplying by $r$.",
            acceptedLatex: ["r^2=2r\\sin\\theta"],
            hintMarkdown: "Multiply both sides by $r$."
          },
          {
            id: "00000012-0000-4000-8000-000000027592",
            promptMarkdown: "Cartesian equation before completing the square.",
            acceptedLatex: ["x^2+y^2=2y"],
            hintMarkdown: "Use $r^2=x^2+y^2$ and $r\\sin\\theta=y$."
          },
          {
            id: "00000012-0000-4000-8000-000000027593",
            promptMarkdown: "Circle equation.",
            acceptedLatex: ["x^2+(y-1)^2=1"],
            hintMarkdown: "Complete the square in $y$."
          }
        ]
      },
      hints: [
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002745",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000275",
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
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002751",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000276",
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
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002752",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000276",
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
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002753",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C7.3-C: Choose the Cartesian interpretation.",
      promptLatex: "r=2\\sin\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002753-a",
          label: "A",
          bodyMarkdown: "$r=2\\sin\\theta$ is the circle $x^2+(y-1)^2=1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002753-b",
          label: "B",
          bodyMarkdown: "$r=2\\sin\\theta$ is the vertical line $y=2$."
        },
        {
          id: "00000007-0000-4000-8000-000000002753-c",
          label: "C",
          bodyMarkdown: "$r=2\\sin\\theta$ is a circle centred at $(1,0)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002753-a"]
      },
      hints: [
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002754",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C7.3-C: Fill the conversion of $r=2\\sin\\theta$ to Cartesian form.",
      promptLatex: "r=2\\sin\\theta",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000027691",
            promptMarkdown: "Equation after multiplying by $r$.",
            acceptedLatex: ["r^2=2r\\sin\\theta"],
            hintMarkdown: "Multiply both sides by $r$."
          },
          {
            id: "00000012-0000-4000-8000-000000027692",
            promptMarkdown: "Cartesian equation before completing the square.",
            acceptedLatex: ["x^2+y^2=2y"],
            hintMarkdown: "Use $r^2=x^2+y^2$ and $r\\sin\\theta=y$."
          },
          {
            id: "00000012-0000-4000-8000-000000027693",
            promptMarkdown: "Circle equation.",
            acceptedLatex: ["x^2+(y-1)^2=1"],
            hintMarkdown: "Complete the square in $y$."
          }
        ]
      },
      hints: [
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002755",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000276",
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
        "Use the C7 method from C7.3 Polar curves: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002761",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000277",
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
        "Use the C7 method from C7.4 Maple notes: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002762",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000277",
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
        "Use the C7 method from C7.4 Maple notes: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002763",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000277",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C7.4-A: Choose the correct Maple parametric plotting habit.",
      promptLatex: "\\texttt{plot}([x(t),y(t),t=a..b])",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002763-a",
          label: "A",
          bodyMarkdown:
            "Use a list with $x(t)$, $y(t)$, and the parameter range for parametric plotting."
        },
        {
          id: "00000007-0000-4000-8000-000000002763-b",
          label: "B",
          bodyMarkdown: "Use `coords=polar` for every parametric curve."
        },
        {
          id: "00000007-0000-4000-8000-000000002763-c",
          label: "C",
          bodyMarkdown: "Omit the parameter range and let Maple infer it."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002763-a"]
      },
      hints: [
        "Use the C7 method from C7.4 Maple notes: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002771",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000278",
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
        "Use the C7 method from C7.P Problems for Chapter 7: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002772",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000278",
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
        "Use the C7 method from C7.P Problems for Chapter 7: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002773",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C7.P-Q: Choose the safest C7 exam habit.",
      promptLatex: "\\text{curve sketching}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002773-a",
          label: "A",
          bodyMarkdown:
            "Choose Cartesian, parametric, or polar tools based on how the curve is given."
        },
        {
          id: "00000007-0000-4000-8000-000000002773-b",
          label: "B",
          bodyMarkdown:
            "Convert every curve to Cartesian form before doing anything else."
        },
        {
          id: "00000007-0000-4000-8000-000000002773-c",
          label: "C",
          bodyMarkdown: "Use the polar slope formula for all C7 sketches."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002773-a"]
      },
      hints: [
        "Use the C7 method from C7.P Problems for Chapter 7: identify the coordinate representation before choosing asymptote, parameter, or polar tools.",
        "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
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
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000014",
      title: "C7 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603",
        "00000007-0000-4000-8000-000000002611",
        "00000007-0000-4000-8000-000000002612",
        "00000007-0000-4000-8000-000000002613"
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
      id: "00000014-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000014",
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
      id: "00000014-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000014",
      widgetKey: "line-plane-explorer",
      title: "C7: Line and Plane Explorer",
      promptMarkdown:
        "Use the line and plane explorer to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000014",
      widgetKey: "parameter-gaussian-trainer",
      title: "C7: Parameter System and Gaussian Elimination Trainer",
      promptMarkdown:
        "Use the parameter system and gaussian elimination trainer to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000014",
      widgetKey: "secant-tangent",
      title: "C7: Secant to Tangent Explorer",
      promptMarkdown:
        "Use the secant to tangent explorer to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000056",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000014",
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
      id: "00000010-0000-4000-8000-000000002601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002601",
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
      id: "00000010-0000-4000-8000-000000002602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002602",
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
      id: "00000010-0000-4000-8000-000000002603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002603",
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
      id: "00000010-0000-4000-8000-000000002611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002611",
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
      id: "00000010-0000-4000-8000-000000002612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002612",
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
      id: "00000010-0000-4000-8000-000000002613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002613",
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
      id: "00000010-0000-4000-8000-000000002614",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002614",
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
      id: "00000010-0000-4000-8000-000000002615",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002615",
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
      id: "00000010-0000-4000-8000-000000002621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002621",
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
      id: "00000010-0000-4000-8000-000000002622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002622",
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
      id: "00000010-0000-4000-8000-000000002623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002623",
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
      id: "00000010-0000-4000-8000-000000002624",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002624",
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
      id: "00000010-0000-4000-8000-000000002625",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002625",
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
      id: "00000010-0000-4000-8000-000000002631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002631",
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
      id: "00000010-0000-4000-8000-000000002632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002632",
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
      id: "00000010-0000-4000-8000-000000002633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002633",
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
      id: "00000010-0000-4000-8000-000000002634",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002634",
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
      id: "00000010-0000-4000-8000-000000002635",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002635",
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
      id: "00000010-0000-4000-8000-000000002641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002641",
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
      id: "00000010-0000-4000-8000-000000002642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002642",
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
      id: "00000010-0000-4000-8000-000000002643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002643",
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
      id: "00000010-0000-4000-8000-000000002644",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002644",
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
      id: "00000010-0000-4000-8000-000000002645",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002645",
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
      id: "00000010-0000-4000-8000-000000002651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002651",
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
      id: "00000010-0000-4000-8000-000000002652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002652",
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
      id: "00000010-0000-4000-8000-000000002653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002653",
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
      id: "00000010-0000-4000-8000-000000002654",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002654",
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
      id: "00000010-0000-4000-8000-000000002655",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002655",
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
      id: "00000010-0000-4000-8000-000000002661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002661",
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
      id: "00000010-0000-4000-8000-000000002662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002662",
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
      id: "00000010-0000-4000-8000-000000002663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002663",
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
      id: "00000010-0000-4000-8000-000000002671",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002671",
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
      id: "00000010-0000-4000-8000-000000002672",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002672",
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
      id: "00000010-0000-4000-8000-000000002673",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002673",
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
      id: "00000010-0000-4000-8000-000000002674",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002674",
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
      id: "00000010-0000-4000-8000-000000002675",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002675",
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
      id: "00000010-0000-4000-8000-000000002681",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002681",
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
      id: "00000010-0000-4000-8000-000000002682",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002682",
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
      id: "00000010-0000-4000-8000-000000002683",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002683",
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
      id: "00000010-0000-4000-8000-000000002684",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002684",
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
      id: "00000010-0000-4000-8000-000000002685",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002685",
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
      id: "00000010-0000-4000-8000-000000002691",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002691",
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
      id: "00000010-0000-4000-8000-000000002692",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002692",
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
      id: "00000010-0000-4000-8000-000000002693",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002693",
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
      id: "00000010-0000-4000-8000-000000002694",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002694",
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
      id: "00000010-0000-4000-8000-000000002695",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002695",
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
      id: "00000010-0000-4000-8000-000000002701",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002701",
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
      id: "00000010-0000-4000-8000-000000002702",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002702",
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
      id: "00000010-0000-4000-8000-000000002703",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002703",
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
      id: "00000010-0000-4000-8000-000000002704",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002704",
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
      id: "00000010-0000-4000-8000-000000002705",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002705",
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
      id: "00000010-0000-4000-8000-000000002711",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002711",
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
      id: "00000010-0000-4000-8000-000000002712",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002712",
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
      id: "00000010-0000-4000-8000-000000002713",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002713",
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
      id: "00000010-0000-4000-8000-000000002714",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002714",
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
      id: "00000010-0000-4000-8000-000000002715",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002715",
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
      id: "00000010-0000-4000-8000-000000002721",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002721",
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
      id: "00000010-0000-4000-8000-000000002722",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002722",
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
      id: "00000010-0000-4000-8000-000000002723",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002723",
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
      id: "00000010-0000-4000-8000-000000002724",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002724",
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
      id: "00000010-0000-4000-8000-000000002725",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002725",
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
      id: "00000010-0000-4000-8000-000000002731",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002731",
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
      id: "00000010-0000-4000-8000-000000002732",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002732",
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
      id: "00000010-0000-4000-8000-000000002733",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002733",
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
      id: "00000010-0000-4000-8000-000000002734",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002734",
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
      id: "00000010-0000-4000-8000-000000002735",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002735",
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
      id: "00000010-0000-4000-8000-000000002741",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002741",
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
      id: "00000010-0000-4000-8000-000000002742",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002742",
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
      id: "00000010-0000-4000-8000-000000002743",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002743",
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
      id: "00000010-0000-4000-8000-000000002744",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002744",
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
      id: "00000010-0000-4000-8000-000000002745",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002745",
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
      id: "00000010-0000-4000-8000-000000002751",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002751",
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
      id: "00000010-0000-4000-8000-000000002752",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002752",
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
      id: "00000010-0000-4000-8000-000000002753",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002753",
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
      id: "00000010-0000-4000-8000-000000002754",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002754",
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
      id: "00000010-0000-4000-8000-000000002755",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002755",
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
      id: "00000010-0000-4000-8000-000000002761",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002761",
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
      id: "00000010-0000-4000-8000-000000002762",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002762",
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
      id: "00000010-0000-4000-8000-000000002763",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002763",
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
      id: "00000010-0000-4000-8000-000000002771",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002771",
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
      id: "00000010-0000-4000-8000-000000002772",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002772",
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
      id: "00000010-0000-4000-8000-000000002773",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002773",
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
    id: "00000008-0000-4000-8000-000000000014",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c7-boss",
    title: "C7 Boss Fight: Curve Sketching",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000014",
    questionIds: [
      "00000007-0000-4000-8000-000000002601",
      "00000007-0000-4000-8000-000000002602",
      "00000007-0000-4000-8000-000000002603",
      "00000007-0000-4000-8000-000000002611",
      "00000007-0000-4000-8000-000000002612",
      "00000007-0000-4000-8000-000000002613",
      "00000007-0000-4000-8000-000000002615",
      "00000007-0000-4000-8000-000000002621",
      "00000007-0000-4000-8000-000000002622",
      "00000007-0000-4000-8000-000000002623"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000015"],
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
      leafKey: "C7.1-T#261",
      code: "C7.1-T",
      chapterCode: "C7",
      sectionCode: "C7.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "curve-sketching",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603"
      ]
    },
    {
      leafKey: "C7.1-D#262",
      code: "C7.1-D",
      chapterCode: "C7",
      sectionCode: "C7.1",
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
      widgetKey: "curve-sketching",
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
      leafKey: "C7.1-T#263",
      code: "C7.1-T",
      chapterCode: "C7",
      sectionCode: "C7.1",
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
      widgetKey: "curve-sketching",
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
      leafKey: "C7.1-T#264",
      code: "C7.1-T",
      chapterCode: "C7",
      sectionCode: "C7.1",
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
      widgetKey: "line-plane-explorer",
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
      leafKey: "C7.1-C#265",
      code: "C7.1-C",
      chapterCode: "C7",
      sectionCode: "C7.1",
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
      widgetKey: "curve-sketching",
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
      leafKey: "C7.2-D#266",
      code: "C7.2-D",
      chapterCode: "C7",
      sectionCode: "C7.2",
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
      widgetKey: "parameter-gaussian-trainer",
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
      leafKey: "C7.2-T#267",
      code: "C7.2-T",
      chapterCode: "C7",
      sectionCode: "C7.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002661",
        "00000007-0000-4000-8000-000000002662",
        "00000007-0000-4000-8000-000000002663"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "curve-sketching",
      authoredOverlay: true,
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002661",
        "00000007-0000-4000-8000-000000002662",
        "00000007-0000-4000-8000-000000002663"
      ]
    },
    {
      leafKey: "C7.2-T#268",
      code: "C7.2-T",
      chapterCode: "C7",
      sectionCode: "C7.2",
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
      widgetKey: "curve-sketching",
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
      leafKey: "C7.2-H#269",
      code: "C7.2-H",
      chapterCode: "C7",
      sectionCode: "C7.2",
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
      widgetKey: "secant-tangent",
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
      leafKey: "C7.2-A#270",
      code: "C7.2-A",
      chapterCode: "C7",
      sectionCode: "C7.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002691",
        "00000007-0000-4000-8000-000000002692",
        "00000007-0000-4000-8000-000000002693",
        "00000007-0000-4000-8000-000000002694",
        "00000007-0000-4000-8000-000000002695"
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
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002691",
        "00000007-0000-4000-8000-000000002692",
        "00000007-0000-4000-8000-000000002693",
        "00000007-0000-4000-8000-000000002695"
      ]
    },
    {
      leafKey: "C7.2-C#271",
      code: "C7.2-C",
      chapterCode: "C7",
      sectionCode: "C7.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002701",
        "00000007-0000-4000-8000-000000002702",
        "00000007-0000-4000-8000-000000002703",
        "00000007-0000-4000-8000-000000002704",
        "00000007-0000-4000-8000-000000002705"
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
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002701",
        "00000007-0000-4000-8000-000000002702",
        "00000007-0000-4000-8000-000000002703",
        "00000007-0000-4000-8000-000000002705"
      ]
    },
    {
      leafKey: "C7.3-D#272",
      code: "C7.3-D",
      chapterCode: "C7",
      sectionCode: "C7.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002711",
        "00000007-0000-4000-8000-000000002712",
        "00000007-0000-4000-8000-000000002713",
        "00000007-0000-4000-8000-000000002714",
        "00000007-0000-4000-8000-000000002715"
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
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002711",
        "00000007-0000-4000-8000-000000002712",
        "00000007-0000-4000-8000-000000002713",
        "00000007-0000-4000-8000-000000002715"
      ]
    },
    {
      leafKey: "C7.3-T#273",
      code: "C7.3-T",
      chapterCode: "C7",
      sectionCode: "C7.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002721",
        "00000007-0000-4000-8000-000000002722",
        "00000007-0000-4000-8000-000000002723",
        "00000007-0000-4000-8000-000000002724",
        "00000007-0000-4000-8000-000000002725"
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
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002721",
        "00000007-0000-4000-8000-000000002722",
        "00000007-0000-4000-8000-000000002723",
        "00000007-0000-4000-8000-000000002725"
      ]
    },
    {
      leafKey: "C7.3-T#274",
      code: "C7.3-T",
      chapterCode: "C7",
      sectionCode: "C7.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002731",
        "00000007-0000-4000-8000-000000002732",
        "00000007-0000-4000-8000-000000002733",
        "00000007-0000-4000-8000-000000002734",
        "00000007-0000-4000-8000-000000002735"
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
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002731",
        "00000007-0000-4000-8000-000000002732",
        "00000007-0000-4000-8000-000000002733",
        "00000007-0000-4000-8000-000000002735"
      ]
    },
    {
      leafKey: "C7.3-H#275",
      code: "C7.3-H",
      chapterCode: "C7",
      sectionCode: "C7.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002741",
        "00000007-0000-4000-8000-000000002742",
        "00000007-0000-4000-8000-000000002743",
        "00000007-0000-4000-8000-000000002744",
        "00000007-0000-4000-8000-000000002745"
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
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002741",
        "00000007-0000-4000-8000-000000002742",
        "00000007-0000-4000-8000-000000002743",
        "00000007-0000-4000-8000-000000002745"
      ]
    },
    {
      leafKey: "C7.3-C#276",
      code: "C7.3-C",
      chapterCode: "C7",
      sectionCode: "C7.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002751",
        "00000007-0000-4000-8000-000000002752",
        "00000007-0000-4000-8000-000000002753",
        "00000007-0000-4000-8000-000000002754",
        "00000007-0000-4000-8000-000000002755"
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
      authoredReview: "C7 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002751",
        "00000007-0000-4000-8000-000000002752",
        "00000007-0000-4000-8000-000000002753",
        "00000007-0000-4000-8000-000000002755"
      ]
    },
    {
      leafKey: "C7.4-A#277",
      code: "C7.4-A",
      chapterCode: "C7",
      sectionCode: "C7.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002761",
        "00000007-0000-4000-8000-000000002762",
        "00000007-0000-4000-8000-000000002763"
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
        "00000007-0000-4000-8000-000000002761",
        "00000007-0000-4000-8000-000000002762",
        "00000007-0000-4000-8000-000000002763"
      ]
    },
    {
      leafKey: "C7.P-Q#278",
      code: "C7.P-Q",
      chapterCode: "C7",
      sectionCode: "C7.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002771",
        "00000007-0000-4000-8000-000000002772",
        "00000007-0000-4000-8000-000000002773"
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
        "00000007-0000-4000-8000-000000002771",
        "00000007-0000-4000-8000-000000002772",
        "00000007-0000-4000-8000-000000002773"
      ]
    }
  ]
};
