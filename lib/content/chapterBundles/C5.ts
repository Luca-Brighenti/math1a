import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000012",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C5",
    strand: "calculus",
    title: "Mean Value Theorem and Applications",
    order: 12,
    topicIds: ["00000002-0000-4000-8000-000000000012"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C5",
        note: "C5"
      }
    ],
    summary: "Full-course study track for Mean Value Theorem and Applications."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000012",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C5",
    strand: "calculus",
    course: "shared",
    title: "Mean Value Theorem and Applications",
    summary:
      "mean value theorem with continuity/differentiability hypotheses. verify hypotheses and find/interpret MVT points. Rolle-style auxiliary function proof.",
    order: 12,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000011"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000223",
      "00000003-0000-4000-8000-000000000224",
      "00000003-0000-4000-8000-000000000225",
      "00000003-0000-4000-8000-000000000226",
      "00000003-0000-4000-8000-000000000227",
      "00000003-0000-4000-8000-000000000228",
      "00000003-0000-4000-8000-000000000229",
      "00000003-0000-4000-8000-000000000230",
      "00000003-0000-4000-8000-000000000231",
      "00000003-0000-4000-8000-000000000232",
      "00000003-0000-4000-8000-000000000233",
      "00000003-0000-4000-8000-000000000234",
      "00000003-0000-4000-8000-000000000235",
      "00000003-0000-4000-8000-000000000236",
      "00000003-0000-4000-8000-000000000237",
      "00000003-0000-4000-8000-000000000238",
      "00000003-0000-4000-8000-000000000239",
      "00000003-0000-4000-8000-000000000240",
      "00000003-0000-4000-8000-000000000241",
      "00000003-0000-4000-8000-000000000242",
      "00000003-0000-4000-8000-000000000243",
      "00000003-0000-4000-8000-000000000244",
      "00000003-0000-4000-8000-000000000245",
      "00000003-0000-4000-8000-000000000246"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C5",
        note: "C5"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.1-H",
      title: "Theorem: mean value theorem with continuity/differentiability hypotheses",
      order: 223,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002221",
        "00000007-0000-4000-8000-000000002222",
        "00000007-0000-4000-8000-000000002223",
        "00000007-0000-4000-8000-000000002224",
        "00000007-0000-4000-8000-000000002225"
      ],
      lessonMarkdown:
        "What this means:\nThe mean value theorem links an average rate of change to an instantaneous rate of change. If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then there is at least one point $c\\in(a,b)$ such that\n\n$$f'(c)=\\frac{f(b)-f(a)}{b-a}.$$\n\nThe hypotheses are part of the theorem. The function must not have a break on the closed interval and must not have a corner, cusp, vertical tangent, or undefined derivative inside the open interval.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.1-C",
      title: "Worked examples: verify hypotheses and find/interpret MVT points",
      order: 224,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002231",
        "00000007-0000-4000-8000-000000002232",
        "00000007-0000-4000-8000-000000002233",
        "00000007-0000-4000-8000-000000002234",
        "00000007-0000-4000-8000-000000002235"
      ],
      lessonMarkdown:
        "What this means:\nTo find an MVT point, compute the secant slope first, then solve $f'(c)$ equal to that slope. The answer must lie inside the open interval. If the solved value is outside the interval, it does not satisfy the theorem for that interval.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.2-P",
      title: "Proof topic: Rolle-style auxiliary function proof",
      order: 225,
      contentType: "proof",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-P"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002241",
        "00000007-0000-4000-8000-000000002242",
        "00000007-0000-4000-8000-000000002243"
      ],
      lessonMarkdown:
        "What this means:\nThe proof subtracts the chord joining $(a,f(a))$ and $(b,f(b))$. Define\n\n$$g(x)=f(x)-\\left(\\frac{f(b)-f(a)}{b-a}(x-a)+f(a)\\right).$$\n\nThis new function is continuous on $[a,b]$, differentiable on $(a,b)$, and satisfies $g(a)=g(b)=0$. Rolle's theorem then gives $g'(c)=0$, which rearranges to the mean value theorem conclusion.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000226",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.2-H",
      title: "Theorem: Rolle's theorem as the proof engine where used",
      order: 226,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002251",
        "00000007-0000-4000-8000-000000002252",
        "00000007-0000-4000-8000-000000002253"
      ],
      lessonMarkdown:
        "What this means:\nRolle's theorem is the zero-slope version of the mean value theorem. If $g$ is continuous on $[a,b]$, differentiable on $(a,b)$, and $g(a)=g(b)$, then there exists $c\\in(a,b)$ such that\n\n$$g'(c)=0.$$\n\nIn the course proof, Rolle's theorem is applied to the chord-subtracted function.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000227",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.3-A",
      title: "Application: proving inequalities by bounding derivatives",
      order: 227,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002261",
        "00000007-0000-4000-8000-000000002262",
        "00000007-0000-4000-8000-000000002263"
      ],
      lessonMarkdown:
        "What this means:\nFor $x>a$, the mean value theorem gives\n\n$$f(x)-f(a)=f'(c)(x-a)$$\n\nfor some $c\\in(a,x)$. If $f'(t)<M$ on the interval, then\n\n$$f(x)<f(a)+M(x-a).$$\n\nIf $f'(t)>m$, the inequality reverses in the lower-bound direction. The exam skill is choosing a function whose derivative has a simple bound.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000228",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.3-C",
      title: "Worked examples: choose functions and intervals to prove inequalities",
      order: 228,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002271",
        "00000007-0000-4000-8000-000000002272",
        "00000007-0000-4000-8000-000000002273",
        "00000007-0000-4000-8000-000000002274",
        "00000007-0000-4000-8000-000000002275"
      ],
      lessonMarkdown:
        "What this means:\nFor inequalities, rewrite the target until it looks like a value of a function compared with a tangent-style line. For $x>0$, apply the MVT to $f(t)=\\ln t$ on $[1,1+x]$:\n\n$$\\frac{\\ln(1+x)-\\ln1}{x}=\\frac1c$$\n\nfor some $c\\in(1,1+x)$. Since $c>1$, $1/c<1$, so $\\ln(1+x)<x$.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000229",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.4-A",
      title: "Application: derivative-based approximation error bounds",
      order: 229,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002281",
        "00000007-0000-4000-8000-000000002282",
        "00000007-0000-4000-8000-000000002283"
      ],
      lessonMarkdown:
        "What this means:\nThe MVT gives a practical error estimate. If $|f'(t)|\\le M$ between $a$ and $x$, then\n\n$$|f(x)-f(a)|\\le M|x-a|.$$\n\nThis is why nearby easy values can be used safely: the derivative tells you how much error the input change can produce.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000230",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.4-C",
      title: "Worked examples: bound approximation errors",
      order: 230,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002291",
        "00000007-0000-4000-8000-000000002292",
        "00000007-0000-4000-8000-000000002293",
        "00000007-0000-4000-8000-000000002294",
        "00000007-0000-4000-8000-000000002295"
      ],
      lessonMarkdown:
        "What this means:\nFor $f(x)=\\sqrt{x}$, $f'(x)=\\frac1{2\\sqrt{x}}$. On $[16,17]$ the derivative is at most $\\frac18$. Therefore\n\n$$|\\sqrt{17}-4|\\le\\frac18|17-16|=\\frac18.$$\n\nThe notes use this same MVT logic for square roots, trigonometric approximations, and rational approximations.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.5-H",
      title: "Theorem/formula family: sign of a derivative",
      order: 231,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002301",
        "00000007-0000-4000-8000-000000002302",
        "00000007-0000-4000-8000-000000002303",
        "00000007-0000-4000-8000-000000002304",
        "00000007-0000-4000-8000-000000002305"
      ],
      lessonMarkdown:
        "What this means:\nThe sign of the derivative controls monotonicity on an interval. If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then\n\n$$f'(x)>0\\text{ on }(a,b)\\Rightarrow f\\text{ is increasing on }[a,b],$$\n\n$$f'(x)<0\\text{ on }(a,b)\\Rightarrow f\\text{ is decreasing on }[a,b],$$\n\nand $f'(x)=0$ on $(a,b)$ implies $f$ is constant on $[a,b]$.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.5-C",
      title: "Worked examples: determine monotonicity from f'",
      order: 232,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002311",
        "00000007-0000-4000-8000-000000002312",
        "00000007-0000-4000-8000-000000002313",
        "00000007-0000-4000-8000-000000002314",
        "00000007-0000-4000-8000-000000002315"
      ],
      lessonMarkdown:
        "What this means:\nTo classify stationary points by first derivatives, solve $f'(x)=0$ and inspect the sign of $f'$ on the intervals between roots. A sign change from positive to negative gives a local maximum; negative to positive gives a local minimum; no sign change gives neither.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.6-D",
      title: "Definitions: concavity and inflection behaviour where introduced",
      order: 233,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002321",
        "00000007-0000-4000-8000-000000002322",
        "00000007-0000-4000-8000-000000002323",
        "00000007-0000-4000-8000-000000002324",
        "00000007-0000-4000-8000-000000002325"
      ],
      lessonMarkdown:
        "What this means:\nThe second derivative measures how the first derivative is changing. On intervals where\n\n$$f''(x)>0,$$\n\nslopes increase and the graph is concave up. Where\n\n$$f''(x)<0,$$\n\nslopes decrease and the graph is concave down. A horizontal point of inflexion can occur when the tangent is horizontal and the concavity changes.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.6-H",
      title: "Theorem/lemma family: second derivative and applications",
      order: 234,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002331",
        "00000007-0000-4000-8000-000000002332",
        "00000007-0000-4000-8000-000000002333",
        "00000007-0000-4000-8000-000000002334",
        "00000007-0000-4000-8000-000000002335"
      ],
      lessonMarkdown:
        "What this means:\nThe second derivative test classifies many stationary points quickly. If $f'(c)=0$ and $f''(c)>0$, then $c$ is a local minimum. If $f'(c)=0$ and $f''(c)<0$, then $c$ is a local maximum. If $f''(c)=0$, the test is inconclusive and a first-derivative sign chart is safer.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.6-C",
      title: "Worked examples: classify stationary points",
      order: 235,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002341",
        "00000007-0000-4000-8000-000000002342",
        "00000007-0000-4000-8000-000000002343",
        "00000007-0000-4000-8000-000000002344",
        "00000007-0000-4000-8000-000000002345"
      ],
      lessonMarkdown:
        "What this means:\nA classification computation should show the derivative, the stationary points, and the classification test. For $f(x)=x^3-3x$,\n\n$$f'(x)=3x^2-3=3(x-1)(x+1),\\qquad f''(x)=6x.$$\n\nThus $x=-1$ gives $f''(-1)<0$ and $x=1$ gives $f''(1)>0$.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000236",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.7-D",
      title: "Definitions: global maximum/minimum",
      order: 236,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002351",
        "00000007-0000-4000-8000-000000002352",
        "00000007-0000-4000-8000-000000002353",
        "00000007-0000-4000-8000-000000002354",
        "00000007-0000-4000-8000-000000002355"
      ],
      lessonMarkdown:
        "What this means:\nFor a continuous function on $[a,b]$, critical points include the endpoints, interior points where $f'(x)=0$, and interior points where $f$ is not differentiable. Global maximum and minimum values on a closed interval must occur at critical points in this closed-interval sense.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000237",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.7-H",
      title:
        "Theorem: global extrema of continuous functions on closed intervals occur at critical poin...",
      order: 237,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002361",
        "00000007-0000-4000-8000-000000002362",
        "00000007-0000-4000-8000-000000002363",
        "00000007-0000-4000-8000-000000002364",
        "00000007-0000-4000-8000-000000002365"
      ],
      lessonMarkdown:
        "What this means:\nThe max-min theorem guarantees that a continuous function on $[a,b]$ attains a global maximum and a global minimum. C5.7 adds the practical location rule: these extrema occur at critical points. The exam algorithm is: list endpoints, solve $f'(x)=0$, add nondifferentiable interior points, evaluate $f$ at every candidate, then compare values.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000238",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.7-C",
      title: "Worked examples: optimization on closed intervals and open domains",
      order: 238,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002371",
        "00000007-0000-4000-8000-000000002372",
        "00000007-0000-4000-8000-000000002373",
        "00000007-0000-4000-8000-000000002374",
        "00000007-0000-4000-8000-000000002375"
      ],
      lessonMarkdown:
        "What this means:\nClosed-interval optimization is a table problem after the calculus is done. For $f(x)=x^2-4x+1$ on $[0,5]$,\n\n$$f'(x)=2x-4,$$\n\nso the interior critical point is $x=2$. Compare $f(0)=1$, $f(2)=-3$, and $f(5)=6$.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000239",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.8-A",
      title: "Application: use derivative/MVT reasoning to bound the number of roots",
      order: 239,
      contentType: "application",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002381",
        "00000007-0000-4000-8000-000000002382",
        "00000007-0000-4000-8000-000000002383"
      ],
      lessonMarkdown:
        "What this means:\nCounting zeros combines the intermediate value theorem with monotonicity. If $f$ is strictly increasing or strictly decreasing on an interval, then it has at most one zero there. If the function also changes sign over that interval, the IVT gives at least one zero, so together the result is exactly one zero.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000240",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.8-C",
      title: "Worked examples: prove functions have at most/exactly a number of zeros",
      order: 240,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002391",
        "00000007-0000-4000-8000-000000002392",
        "00000007-0000-4000-8000-000000002393",
        "00000007-0000-4000-8000-000000002394",
        "00000007-0000-4000-8000-000000002395"
      ],
      lessonMarkdown:
        "What this means:\nFor a polynomial zero-counting problem, differentiate and split the real line into monotone intervals. In the notes' model example,\n\n$$f'(x)=3(x-5)(x+1).$$\n\nThe function is increasing on $(-\\infty,-1]$ and $[5,\\infty)$, and decreasing on $[-1,5]$. Sign changes on each interval then locate exactly one root in each.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.9-D",
      title: "Definitions: antiderivative and family of primitives",
      order: 241,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002401",
        "00000007-0000-4000-8000-000000002402",
        "00000007-0000-4000-8000-000000002403",
        "00000007-0000-4000-8000-000000002404",
        "00000007-0000-4000-8000-000000002405"
      ],
      lessonMarkdown:
        "What this means:\nAn antiderivative, or primitive, reverses differentiation. If $f$ is continuous on an open interval $I$, then $F$ is an antiderivative of $f$ on $I$ when\n\n$$F'(x)=f(x)\\quad\\text{for all }x\\in I.$$\n\nAntiderivatives come in families because adding a constant does not change the derivative.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.9-H",
      title:
        "Theorem: any two antiderivatives of a continuous function on an interval differ by a constant",
      order: 242,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002411",
        "00000007-0000-4000-8000-000000002412",
        "00000007-0000-4000-8000-000000002413",
        "00000007-0000-4000-8000-000000002414",
        "00000007-0000-4000-8000-000000002415"
      ],
      lessonMarkdown:
        "What this means:\nIf $F$ and $G$ are antiderivatives of the same continuous function on an interval, then $H=G-F$ has derivative $0$ everywhere on that interval. By the derivative-sign theorem, $H$ is constant. Therefore\n\n$$G(x)=F(x)+C.$$\n\nThe interval condition matters: constants can differ on disconnected domains.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.9-C",
      title: "Worked examples: find basic antiderivatives before formal integration",
      order: 243,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002421",
        "00000007-0000-4000-8000-000000002422",
        "00000007-0000-4000-8000-000000002423",
        "00000007-0000-4000-8000-000000002424",
        "00000007-0000-4000-8000-000000002425"
      ],
      lessonMarkdown:
        "What this means:\nBefore formal integration, antidifferentiation is checked by differentiating your answer. For\n\n$$f(x)=3x^2+2\\cos x,$$\n\none antiderivative is\n\n$$F(x)=x^3+2\\sin x+C,$$\n\nbecause $F'(x)=3x^2+2\\cos x$.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.10-H",
      title:
        "Theorem: L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions",
      order: 244,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002431",
        "00000007-0000-4000-8000-000000002432",
        "00000007-0000-4000-8000-000000002433",
        "00000007-0000-4000-8000-000000002434",
        "00000007-0000-4000-8000-000000002435"
      ],
      lessonMarkdown:
        "What this means:\nL'Hopital's rule applies only after checking an indeterminate quotient form. If $f(x)$ and $g(x)$ both tend to $0$, or both tend to infinity, and the derivative quotient has a limit, then\n\n$$\\lim_{x\\to a}\\frac{f(x)}{g(x)}=\\lim_{x\\to a}\\frac{f'(x)}{g'(x)}.$$\n\nThe rule also has one-sided and infinite-limit versions. It is not a licence to differentiate any numerator and denominator.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.10-C",
      title:
        "Worked examples: evaluate limits using L'Hopital and identify invalid uses",
      order: 245,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002441",
        "00000007-0000-4000-8000-000000002442",
        "00000007-0000-4000-8000-000000002443",
        "00000007-0000-4000-8000-000000002444",
        "00000007-0000-4000-8000-000000002445"
      ],
      lessonMarkdown:
        "What this means:\nFor\n\n$$\\lim_{x\\to0}\\frac{e^x-1}{5x+x^2},$$\n\nboth numerator and denominator tend to $0$. Differentiate numerator and denominator to get\n\n$$\\lim_{x\\to0}\\frac{e^x}{5+2x}=\\frac15.$$\n\nFor invalid uses, first ask whether the quotient is actually indeterminate. If not, use ordinary limit algebra.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000246",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      code: "C5.P-Q",
      title:
        "Practice categories: MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimiza...",
      order: 246,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002451",
        "00000007-0000-4000-8000-000000002452",
        "00000007-0000-4000-8000-000000002453",
        "00000007-0000-4000-8000-000000002454",
        "00000007-0000-4000-8000-000000002455"
      ],
      lessonMarkdown:
        "What this means:\nC5 problems are theorem-selection problems. Start by checking hypotheses, then decide whether the derivative information gives an MVT point, an inequality, an error bound, monotonicity, extrema, root counts, antiderivatives, or a L'Hopital limit. The most common exam error is using the right theorem before proving its conditions.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000223",
      inventoryCode: "C5.1-H",
      kind: "theorem",
      title: "C5.1 Mean Value Theorem",
      bodyMarkdown:
        "What this means:\nThe mean value theorem links an average rate of change to an instantaneous rate of change. If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then there is at least one point $c\\in(a,b)$ such that\n\n$$f'(c)=\\frac{f(b)-f(a)}{b-a}.$$\n\nThe hypotheses are part of the theorem. The function must not have a break on the closed interval and must not have a corner, cusp, vertical tangent, or undefined derivative inside the open interval.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f'(c)=\\frac{f(b)-f(a)}{b-a}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "mvt-optimization",
      questionIds: [
        "00000007-0000-4000-8000-000000002221",
        "00000007-0000-4000-8000-000000002222",
        "00000007-0000-4000-8000-000000002223",
        "00000007-0000-4000-8000-000000002224",
        "00000007-0000-4000-8000-000000002225"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000224",
      inventoryCode: "C5.1-C",
      kind: "computation",
      title: "C5.1 Finding the MVT Point",
      bodyMarkdown:
        "What this means:\nTo find an MVT point, compute the secant slope first, then solve $f'(c)$ equal to that slope. The answer must lie inside the open interval. If the solved value is outside the interval, it does not satisfy the theorem for that interval.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{f(b)-f(a)}{b-a}=f'(c)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "mvt-optimization",
      questionIds: [
        "00000007-0000-4000-8000-000000002231",
        "00000007-0000-4000-8000-000000002232",
        "00000007-0000-4000-8000-000000002233",
        "00000007-0000-4000-8000-000000002234",
        "00000007-0000-4000-8000-000000002235"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000225",
      inventoryCode: "C5.2-P",
      kind: "proof",
      title: "C5.2 Proof of the Mean Value Theorem",
      bodyMarkdown:
        "What this means:\nThe proof subtracts the chord joining $(a,f(a))$ and $(b,f(b))$. Define\n\n$$g(x)=f(x)-\\left(\\frac{f(b)-f(a)}{b-a}(x-a)+f(a)\\right).$$\n\nThis new function is continuous on $[a,b]$, differentiable on $(a,b)$, and satisfies $g(a)=g(b)=0$. Rolle's theorem then gives $g'(c)=0$, which rearranges to the mean value theorem conclusion.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "g(x)=f(x)-\\left(\\frac{f(b)-f(a)}{b-a}(x-a)+f(a)\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-P"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002241",
        "00000007-0000-4000-8000-000000002242",
        "00000007-0000-4000-8000-000000002243"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000226",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000226",
      inventoryCode: "C5.2-H",
      kind: "theorem",
      title: "C5.2 Rolle's Theorem",
      bodyMarkdown:
        "What this means:\nRolle's theorem is the zero-slope version of the mean value theorem. If $g$ is continuous on $[a,b]$, differentiable on $(a,b)$, and $g(a)=g(b)$, then there exists $c\\in(a,b)$ such that\n\n$$g'(c)=0.$$\n\nIn the course proof, Rolle's theorem is applied to the chord-subtracted function.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "g(a)=g(b)\\Rightarrow \\exists c\\in(a,b):g'(c)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "mvt-optimization",
      questionIds: [
        "00000007-0000-4000-8000-000000002251",
        "00000007-0000-4000-8000-000000002252",
        "00000007-0000-4000-8000-000000002253"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000227",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000227",
      inventoryCode: "C5.3-A",
      kind: "application",
      title: "C5.3 Inequalities from Derivative Bounds",
      bodyMarkdown:
        "What this means:\nFor $x>a$, the mean value theorem gives\n\n$$f(x)-f(a)=f'(c)(x-a)$$\n\nfor some $c\\in(a,x)$. If $f'(t)<M$ on the interval, then\n\n$$f(x)<f(a)+M(x-a).$$\n\nIf $f'(t)>m$, the inequality reverses in the lower-bound direction. The exam skill is choosing a function whose derivative has a simple bound.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f(x)-f(a)=f'(c)(x-a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002261",
        "00000007-0000-4000-8000-000000002262",
        "00000007-0000-4000-8000-000000002263"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000228",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000228",
      inventoryCode: "C5.3-C",
      kind: "computation",
      title: "C5.3 Choosing the Function and Interval",
      bodyMarkdown:
        "What this means:\nFor inequalities, rewrite the target until it looks like a value of a function compared with a tangent-style line. For $x>0$, apply the MVT to $f(t)=\\ln t$ on $[1,1+x]$:\n\n$$\\frac{\\ln(1+x)-\\ln1}{x}=\\frac1c$$\n\nfor some $c\\in(1,1+x)$. Since $c>1$, $1/c<1$, so $\\ln(1+x)<x$.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\ln(1+x)<x\\quad(x>0)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002271",
        "00000007-0000-4000-8000-000000002272",
        "00000007-0000-4000-8000-000000002273",
        "00000007-0000-4000-8000-000000002274",
        "00000007-0000-4000-8000-000000002275"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000229",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000229",
      inventoryCode: "C5.4-A",
      kind: "application",
      title: "C5.4 Error Bounds from the MVT",
      bodyMarkdown:
        "What this means:\nThe MVT gives a practical error estimate. If $|f'(t)|\\le M$ between $a$ and $x$, then\n\n$$|f(x)-f(a)|\\le M|x-a|.$$\n\nThis is why nearby easy values can be used safely: the derivative tells you how much error the input change can produce.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "|f(x)-f(a)|\\le M|x-a|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002281",
        "00000007-0000-4000-8000-000000002282",
        "00000007-0000-4000-8000-000000002283"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000230",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000230",
      inventoryCode: "C5.4-C",
      kind: "computation",
      title: "C5.4 Bounding Approximation Errors",
      bodyMarkdown:
        "What this means:\nFor $f(x)=\\sqrt{x}$, $f'(x)=\\frac1{2\\sqrt{x}}$. On $[16,17]$ the derivative is at most $\\frac18$. Therefore\n\n$$|\\sqrt{17}-4|\\le\\frac18|17-16|=\\frac18.$$\n\nThe notes use this same MVT logic for square roots, trigonometric approximations, and rational approximations.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\sqrt{17}\\approx\\sqrt{16}=4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "mvt-optimization",
      questionIds: [
        "00000007-0000-4000-8000-000000002291",
        "00000007-0000-4000-8000-000000002292",
        "00000007-0000-4000-8000-000000002293",
        "00000007-0000-4000-8000-000000002294",
        "00000007-0000-4000-8000-000000002295"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000231",
      inventoryCode: "C5.5-H",
      kind: "theorem",
      title: "C5.5 The Sign of a Derivative",
      bodyMarkdown:
        "What this means:\nThe sign of the derivative controls monotonicity on an interval. If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then\n\n$$f'(x)>0\\text{ on }(a,b)\\Rightarrow f\\text{ is increasing on }[a,b],$$\n\n$$f'(x)<0\\text{ on }(a,b)\\Rightarrow f\\text{ is decreasing on }[a,b],$$\n\nand $f'(x)=0$ on $(a,b)$ implies $f$ is constant on $[a,b]$.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "f'(x)>0\\Rightarrow f\\text{ increasing},\\quad f'(x)<0\\Rightarrow f\\text{ decreasing}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002301",
        "00000007-0000-4000-8000-000000002302",
        "00000007-0000-4000-8000-000000002303",
        "00000007-0000-4000-8000-000000002304",
        "00000007-0000-4000-8000-000000002305"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000232",
      inventoryCode: "C5.5-C",
      kind: "computation",
      title: "C5.5 Monotonicity from a Sign Chart",
      bodyMarkdown:
        "What this means:\nTo classify stationary points by first derivatives, solve $f'(x)=0$ and inspect the sign of $f'$ on the intervals between roots. A sign change from positive to negative gives a local maximum; negative to positive gives a local minimum; no sign change gives neither.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f'(x)=(x-4)(x-1)(x+5)^2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002311",
        "00000007-0000-4000-8000-000000002312",
        "00000007-0000-4000-8000-000000002313",
        "00000007-0000-4000-8000-000000002314",
        "00000007-0000-4000-8000-000000002315"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000233",
      inventoryCode: "C5.6-D",
      kind: "definition",
      title: "C5.6 Concavity and Inflection Behaviour",
      bodyMarkdown:
        "What this means:\nThe second derivative measures how the first derivative is changing. On intervals where\n\n$$f''(x)>0,$$\n\nslopes increase and the graph is concave up. Where\n\n$$f''(x)<0,$$\n\nslopes decrease and the graph is concave down. A horizontal point of inflexion can occur when the tangent is horizontal and the concavity changes.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "f''(x)>0\\Rightarrow\\text{concave up},\\quad f''(x)<0\\Rightarrow\\text{concave down}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002321",
        "00000007-0000-4000-8000-000000002322",
        "00000007-0000-4000-8000-000000002323",
        "00000007-0000-4000-8000-000000002324",
        "00000007-0000-4000-8000-000000002325"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000234",
      inventoryCode: "C5.6-H",
      kind: "theorem",
      title: "C5.6 Second Derivative Test",
      bodyMarkdown:
        "What this means:\nThe second derivative test classifies many stationary points quickly. If $f'(c)=0$ and $f''(c)>0$, then $c$ is a local minimum. If $f'(c)=0$ and $f''(c)<0$, then $c$ is a local maximum. If $f''(c)=0$, the test is inconclusive and a first-derivative sign chart is safer.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "f'(c)=0,\\ f''(c)>0\\Rightarrow\\text{local min};\\quad f''(c)<0\\Rightarrow\\text{local max}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002331",
        "00000007-0000-4000-8000-000000002332",
        "00000007-0000-4000-8000-000000002333",
        "00000007-0000-4000-8000-000000002334",
        "00000007-0000-4000-8000-000000002335"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000235",
      inventoryCode: "C5.6-C",
      kind: "computation",
      title: "C5.6 Classifying Stationary Points",
      bodyMarkdown:
        "What this means:\nA classification computation should show the derivative, the stationary points, and the classification test. For $f(x)=x^3-3x$,\n\n$$f'(x)=3x^2-3=3(x-1)(x+1),\\qquad f''(x)=6x.$$\n\nThus $x=-1$ gives $f''(-1)<0$ and $x=1$ gives $f''(1)>0$.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f(x)=x^3-3x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002341",
        "00000007-0000-4000-8000-000000002342",
        "00000007-0000-4000-8000-000000002343",
        "00000007-0000-4000-8000-000000002344",
        "00000007-0000-4000-8000-000000002345"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000236",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000236",
      inventoryCode: "C5.7-D",
      kind: "definition",
      title: "C5.7 Critical Points and Extrema",
      bodyMarkdown:
        "What this means:\nFor a continuous function on $[a,b]$, critical points include the endpoints, interior points where $f'(x)=0$, and interior points where $f$ is not differentiable. Global maximum and minimum values on a closed interval must occur at critical points in this closed-interval sense.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\text{critical points}=\\text{endpoints}\\cup\\{f'=0\\}\\cup\\{f'\\text{ undefined}\\}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "mvt-optimization",
      questionIds: [
        "00000007-0000-4000-8000-000000002351",
        "00000007-0000-4000-8000-000000002352",
        "00000007-0000-4000-8000-000000002353",
        "00000007-0000-4000-8000-000000002354",
        "00000007-0000-4000-8000-000000002355"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000237",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000237",
      inventoryCode: "C5.7-H",
      kind: "theorem",
      title: "C5.7 Closed-Interval Extrema Theorem",
      bodyMarkdown:
        "What this means:\nThe max-min theorem guarantees that a continuous function on $[a,b]$ attains a global maximum and a global minimum. C5.7 adds the practical location rule: these extrema occur at critical points. The exam algorithm is: list endpoints, solve $f'(x)=0$, add nondifferentiable interior points, evaluate $f$ at every candidate, then compare values.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "f\\text{ continuous on }[a,b]\\Rightarrow\\max\\text{ and }\\min\\text{ occur at critical points}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002361",
        "00000007-0000-4000-8000-000000002362",
        "00000007-0000-4000-8000-000000002363",
        "00000007-0000-4000-8000-000000002364",
        "00000007-0000-4000-8000-000000002365"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000238",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000238",
      inventoryCode: "C5.7-C",
      kind: "computation",
      title: "C5.7 Optimization Computations",
      bodyMarkdown:
        "What this means:\nClosed-interval optimization is a table problem after the calculus is done. For $f(x)=x^2-4x+1$ on $[0,5]$,\n\n$$f'(x)=2x-4,$$\n\nso the interior critical point is $x=2$. Compare $f(0)=1$, $f(2)=-3$, and $f(5)=6$.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f(x)=x^2-4x+1\\quad 0\\le x\\le5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "mvt-optimization",
      questionIds: [
        "00000007-0000-4000-8000-000000002371",
        "00000007-0000-4000-8000-000000002372",
        "00000007-0000-4000-8000-000000002373",
        "00000007-0000-4000-8000-000000002374",
        "00000007-0000-4000-8000-000000002375"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000239",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000239",
      inventoryCode: "C5.8-A",
      kind: "application",
      title: "C5.8 Counting Zeros",
      bodyMarkdown:
        "What this means:\nCounting zeros combines the intermediate value theorem with monotonicity. If $f$ is strictly increasing or strictly decreasing on an interval, then it has at most one zero there. If the function also changes sign over that interval, the IVT gives at least one zero, so together the result is exactly one zero.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "f'\\text{ fixed sign}\\Rightarrow\\text{at most one zero on the interval}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002381",
        "00000007-0000-4000-8000-000000002382",
        "00000007-0000-4000-8000-000000002383"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000240",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000240",
      inventoryCode: "C5.8-C",
      kind: "computation",
      title: "C5.8 Zero-Counting Examples",
      bodyMarkdown:
        "What this means:\nFor a polynomial zero-counting problem, differentiate and split the real line into monotone intervals. In the notes' model example,\n\n$$f'(x)=3(x-5)(x+1).$$\n\nThe function is increasing on $(-\\infty,-1]$ and $[5,\\infty)$, and decreasing on $[-1,5]$. Sign changes on each interval then locate exactly one root in each.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "f(x)=x^3-6x^2-15x+8",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002391",
        "00000007-0000-4000-8000-000000002392",
        "00000007-0000-4000-8000-000000002393",
        "00000007-0000-4000-8000-000000002394",
        "00000007-0000-4000-8000-000000002395"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000241",
      inventoryCode: "C5.9-D",
      kind: "definition",
      title: "C5.9 Antiderivatives and Primitives",
      bodyMarkdown:
        "What this means:\nAn antiderivative, or primitive, reverses differentiation. If $f$ is continuous on an open interval $I$, then $F$ is an antiderivative of $f$ on $I$ when\n\n$$F'(x)=f(x)\\quad\\text{for all }x\\in I.$$\n\nAntiderivatives come in families because adding a constant does not change the derivative.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "F'(x)=f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002401",
        "00000007-0000-4000-8000-000000002402",
        "00000007-0000-4000-8000-000000002403",
        "00000007-0000-4000-8000-000000002404",
        "00000007-0000-4000-8000-000000002405"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000242",
      inventoryCode: "C5.9-H",
      kind: "theorem",
      title: "C5.9 Antiderivatives Differ by a Constant",
      bodyMarkdown:
        "What this means:\nIf $F$ and $G$ are antiderivatives of the same continuous function on an interval, then $H=G-F$ has derivative $0$ everywhere on that interval. By the derivative-sign theorem, $H$ is constant. Therefore\n\n$$G(x)=F(x)+C.$$\n\nThe interval condition matters: constants can differ on disconnected domains.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "G'(x)=F'(x)=f(x)\\Rightarrow G(x)=F(x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002411",
        "00000007-0000-4000-8000-000000002412",
        "00000007-0000-4000-8000-000000002413",
        "00000007-0000-4000-8000-000000002414",
        "00000007-0000-4000-8000-000000002415"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000243",
      inventoryCode: "C5.9-C",
      kind: "computation",
      title: "C5.9 Basic Antidifferentiation",
      bodyMarkdown:
        "What this means:\nBefore formal integration, antidifferentiation is checked by differentiating your answer. For\n\n$$f(x)=3x^2+2\\cos x,$$\n\none antiderivative is\n\n$$F(x)=x^3+2\\sin x+C,$$\n\nbecause $F'(x)=3x^2+2\\cos x$.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "3x^2+2\\cos x\\mapsto x^3+2\\sin x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002421",
        "00000007-0000-4000-8000-000000002422",
        "00000007-0000-4000-8000-000000002423",
        "00000007-0000-4000-8000-000000002424",
        "00000007-0000-4000-8000-000000002425"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000244",
      inventoryCode: "C5.10-H",
      kind: "theorem",
      title: "C5.10 L'Hopital's Rule",
      bodyMarkdown:
        "What this means:\nL'Hopital's rule applies only after checking an indeterminate quotient form. If $f(x)$ and $g(x)$ both tend to $0$, or both tend to infinity, and the derivative quotient has a limit, then\n\n$$\\lim_{x\\to a}\\frac{f(x)}{g(x)}=\\lim_{x\\to a}\\frac{f'(x)}{g'(x)}.$$\n\nThe rule also has one-sided and infinite-limit versions. It is not a licence to differentiate any numerator and denominator.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\lim\\frac{f(x)}{g(x)}=\\lim\\frac{f'(x)}{g'(x)}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "mvt-optimization",
      questionIds: [
        "00000007-0000-4000-8000-000000002431",
        "00000007-0000-4000-8000-000000002432",
        "00000007-0000-4000-8000-000000002433",
        "00000007-0000-4000-8000-000000002434",
        "00000007-0000-4000-8000-000000002435"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000245",
      inventoryCode: "C5.10-C",
      kind: "computation",
      title: "C5.10 Evaluating L'Hopital Limits",
      bodyMarkdown:
        "What this means:\nFor\n\n$$\\lim_{x\\to0}\\frac{e^x-1}{5x+x^2},$$\n\nboth numerator and denominator tend to $0$. Differentiate numerator and denominator to get\n\n$$\\lim_{x\\to0}\\frac{e^x}{5+2x}=\\frac15.$$\n\nFor invalid uses, first ask whether the quotient is actually indeterminate. If not, use ordinary limit algebra.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\lim_{x\\to0}\\frac{e^x-1}{5x+x^2}=\\frac15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002441",
        "00000007-0000-4000-8000-000000002442",
        "00000007-0000-4000-8000-000000002443",
        "00000007-0000-4000-8000-000000002444",
        "00000007-0000-4000-8000-000000002445"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000246",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000246",
      inventoryCode: "C5.P-Q",
      kind: "computation",
      title: "C5 Practice Strategy",
      bodyMarkdown:
        "What this means:\nC5 problems are theorem-selection problems. Start by checking hypotheses, then decide whether the derivative information gives an MVT point, an inequality, an error bound, monotonicity, extrema, root counts, antiderivatives, or a L'Hopital limit. The most common exam error is using the right theorem before proving its conditions.\n\nWhy this matters:\nThe mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.\n\nSmall example to anchor it:\nOn a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.\n\nCommon trap:\nUsing Rolle or MVT when differentiability fails.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $f'(c)=\\frac{f(b)-f(a)}{b-a}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\text{hypotheses}\\to\\text{derivative information}\\to\\text{conclusion}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002451",
        "00000007-0000-4000-8000-000000002452",
        "00000007-0000-4000-8000-000000002453",
        "00000007-0000-4000-8000-000000002454",
        "00000007-0000-4000-8000-000000002455"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000223",
      inventoryCode: "C5.1-H",
      title: "State the MVT conclusion with hypotheses",
      promptMarkdown:
        "Goal: State the conclusion of the mean value theorem for a function satisfying the required hypotheses on $[a,b]$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: mean value theorem with continuity/differentiability hypotheses.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Check continuity on the closed interval $[a,b]$.",
        "Check differentiability on the open interval $(a,b)$.",
        "Equate the tangent gradient at some interior point to the secant gradient.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown:
        "There exists $c\\in(a,b)$ such that $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000224",
      inventoryCode: "C5.1-C",
      title: "Find the MVT point for a polynomial",
      promptMarkdown:
        "Goal: Find $c$ for $f(x)=x^2$ on $[1,3]$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: verify hypotheses and find/interpret MVT points.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The hypotheses hold because $x^2$ is continuous and differentiable everywhere.",
        "The secant slope is $\\frac{f(3)-f(1)}{3-1}=\\frac{9-1}{2}=4$.",
        "Solve $f'(c)=2c=4$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown: "The required point is $c=2$, and $2\\in(1,3)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000225",
      inventoryCode: "C5.2-P",
      title: "Use the auxiliary function",
      promptMarkdown:
        "Goal: Explain why subtracting the chord helps prove the MVT. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Rolle-style auxiliary function proof.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The chord has slope $\\frac{f(b)-f(a)}{b-a}$.",
        "Subtracting the chord produces a function with equal endpoint values.",
        "Rolle's theorem supplies a horizontal tangent for the adjusted function.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown: "From $g'(c)=0$, we obtain $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-P"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000226",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000226",
      inventoryCode: "C5.2-H",
      title: "Apply Rolle's theorem directly",
      promptMarkdown:
        "Goal: Find the Rolle point for $g(x)=(x-2)^2$ on $[1,3]$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Rolle's theorem as the proof engine where used.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The endpoint values match: $g(1)=g(3)=1$.",
        "Compute $g'(x)=2(x-2)$.",
        "Solve $g'(c)=0$ inside $(1,3)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown: "The Rolle point is $c=2$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000227",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000227",
      inventoryCode: "C5.3-A",
      title: "Turn a derivative bound into an inequality",
      promptMarkdown:
        "Goal: Use the MVT form to explain why derivative bounds control function values. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: proving inequalities by bounding derivatives.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Apply MVT on $[a,x]$.",
        "Replace $f'(c)$ by the upper or lower derivative bound.",
        "Rearrange to the requested inequality.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown:
        "Derivative bounds become value bounds because $x-a$ has a known sign.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000228",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000228",
      inventoryCode: "C5.3-C",
      title: "Prove a logarithm inequality",
      promptMarkdown:
        "Goal: Prove $\\ln(1+x)<x$ for $x>0$ using the MVT. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: choose functions and intervals to prove inequalities.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $f(t)=\\ln t$ on $[1,1+x]$.",
        "MVT gives $\\frac{\\ln(1+x)}{x}=\\frac1c$ for some $c>1$.",
        "Since $1/c<1$, multiply by $x>0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown: "Therefore $\\ln(1+x)<x$ for $x>0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000229",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000229",
      inventoryCode: "C5.4-A",
      title: "Set up an approximation bound",
      promptMarkdown:
        "Goal: State the error bound when $|f'(t)|\\le M$ on the interval between $a$ and $x$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: derivative-based approximation error bounds.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Apply the MVT between $a$ and $x$.",
        "Take absolute values.",
        "Replace $|f'(c)|$ by its upper bound $M$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown: "The error is bounded by $M|x-a|$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000230",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000230",
      inventoryCode: "C5.4-C",
      title: "Bound the error in a square-root estimate",
      promptMarkdown:
        "Goal: Bound the error when $\\sqrt{17}$ is approximated by $4$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: bound approximation errors.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $f(x)=\\sqrt{x}$ on $[16,17]$.",
        "On this interval, $|f'(x)|=\\frac1{2\\sqrt{x}}\\le\\frac18$.",
        "Multiply the derivative bound by the input distance $1$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown: "The absolute error is at most $\\frac18$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000231",
      inventoryCode: "C5.5-H",
      title: "Use derivative sign to prove increasing",
      promptMarkdown:
        "Goal: Explain why $f'(x)>0$ on an interval implies $f$ is increasing there. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Take $x_1<x_2$ in the interval.",
        "Apply the MVT on $[x_1,x_2]$.",
        "The quotient $\\frac{f(x_2)-f(x_1)}{x_2-x_1}$ equals a positive derivative value.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown: "Since $x_2-x_1>0$, we get $f(x_2)>f(x_1)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000232",
      inventoryCode: "C5.5-C",
      title: "Classify stationary points from $f'$",
      promptMarkdown:
        "Goal: Classify the stationary points when $f'(x)=(x-4)(x-1)(x+5)^2$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: determine monotonicity from f'.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The stationary points are $x=-5,1,4$.",
        "The squared factor $(x+5)^2$ does not change sign at $-5$.",
        "The sign changes from positive to negative at $1$, and from negative to positive at $4$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown:
        "$x=1$ is a local maximum, $x=4$ is a local minimum, and $x=-5$ is neither.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000233",
      inventoryCode: "C5.6-D",
      title: "Read concavity from the second derivative",
      promptMarkdown:
        "Goal: Determine concavity for $f''(x)=6x$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: concavity and inflection behaviour where introduced.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "For $x<0$, $f''(x)<0$.",
        "For $x>0$, $f''(x)>0$.",
        "The sign of $f''$ changes at $0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown:
        "The graph is concave down for $x<0$, concave up for $x>0$, and has inflection behaviour at $0$ if the original function is sufficiently smooth.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000234",
      inventoryCode: "C5.6-H",
      title: "Apply the second derivative test",
      promptMarkdown:
        "Goal: Classify the stationary points of $f(x)=x^3-6x^2+9x-5$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: second derivative and applications; second derivative test; derivative-sign lemma used in the proof.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$f'(x)=3(x-1)(x-3)$, so the stationary points are $1$ and $3$.",
        "$f''(x)=6x-12$.",
        "$f''(1)<0$ and $f''(3)>0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown: "$x=1$ is a local maximum and $x=3$ is a local minimum.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000235",
      inventoryCode: "C5.6-C",
      title: "Classify with $f''$",
      promptMarkdown:
        "Goal: Classify the stationary points of $f(x)=x^3-3x$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: classify stationary points; use concavity.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Solve $3x^2-3=0$ to get $x=-1$ and $x=1$.",
        "Use $f''(x)=6x$.",
        "Evaluate the sign of $f''$ at each stationary point.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown: "$x=-1$ is a local maximum and $x=1$ is a local minimum.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000236",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000236",
      inventoryCode: "C5.7-D",
      title: "List critical points",
      promptMarkdown:
        "Goal: Find the critical points of $f(x)=3(x-1)^{2/3}$ on $[0,2]$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: global maximum/minimum; local extrema; critical point.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The endpoints $0$ and $2$ are critical points.",
        "$f$ is not differentiable at $x=1$.",
        "The derivative is never zero away from $1$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown: "The critical points on $[0,2]$ are $0,1,2$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000237",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000237",
      inventoryCode: "C5.7-H",
      title: "Use the closed-interval algorithm",
      promptMarkdown:
        "Goal: Describe the candidate set for finding global extrema on a closed interval. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Include both endpoints.",
        "Include interior points where $f'(x)=0$.",
        "Include interior points where $f$ is not differentiable.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown: "Evaluate $f$ at all candidates and compare.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000238",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000238",
      inventoryCode: "C5.7-C",
      title: "Find global extrema on $[0,5]$",
      promptMarkdown:
        "Goal: Find the global minimum and maximum values of $x^2-4x+1$ on $[0,5]$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: optimization on closed intervals and open domains.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "List candidates $x=0,2,5$.",
        "Evaluate: $f(0)=1$, $f(2)=-3$, $f(5)=6$.",
        "Compare the values, not just the $x$-coordinates.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown:
        "The global minimum value is $-3$ and the maximum value is $6$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000239",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000239",
      inventoryCode: "C5.8-A",
      title: "Use monotonicity plus IVT",
      promptMarkdown:
        "Goal: Explain the two ingredients needed to prove exactly one zero on an interval. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: use derivative/MVT reasoning to bound the number of roots.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use derivative sign to prove monotonicity, giving at most one zero.",
        "Find two input values with opposite signs.",
        "Apply the IVT to prove at least one zero.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown: "At most one plus at least one means exactly one zero.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000240",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000240",
      inventoryCode: "C5.8-C",
      title: "Count roots of a cubic",
      promptMarkdown:
        "Goal: Explain why $x^3-6x^2-15x+8=0$ has exactly three real roots. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: prove functions have at most/exactly a number of zeros.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $f'(x)=3(x-5)(x+1)$ to get three monotone intervals.",
        "Check signs: $f(-5)<0<f(-1)$, $f(-1)>0>f(5)$, and $f(5)<0<f(10)$.",
        "Each interval has one sign change and is monotone.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown:
        "There is exactly one root in each interval, so the cubic has exactly three real roots.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000241",
      inventoryCode: "C5.9-D",
      title: "Recognise an antiderivative",
      promptMarkdown:
        "Goal: Give a family of antiderivatives for $f(x)=x^3$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: antiderivative and family of primitives.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Increase the power by one.",
        "Divide by the new power.",
        "Add the arbitrary constant.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown: "A family is $F(x)=\\frac{x^4}{4}+C$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000242",
      inventoryCode: "C5.9-H",
      title: "Prove the constant difference theorem",
      promptMarkdown:
        "Goal: Prove that two antiderivatives differ by a constant. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: any two antiderivatives of a continuous function on an interval differ by a constant.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Let $H(x)=G(x)-F(x)$.",
        "Differentiate to get $H'(x)=G'(x)-F'(x)=0$.",
        "Use the theorem that zero derivative on an interval implies constant.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown: "Thus $G(x)=F(x)+C$ on the interval.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000243",
      inventoryCode: "C5.9-C",
      title: "Find and check a primitive",
      promptMarkdown:
        "Goal: Find an antiderivative of $3x^2+2\\cos x$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: find basic antiderivatives before formal integration.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "An antiderivative of $3x^2$ is $x^3$.",
        "An antiderivative of $2\\cos x$ is $2\\sin x$.",
        "Add the constant $C$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown: "The family is $x^3+2\\sin x+C$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000244",
      inventoryCode: "C5.10-H",
      title: "Check the conditions before applying the rule",
      promptMarkdown:
        "Goal: State the valid setup for L'Hopital's rule. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Check the quotient is $0/0$ or infinity/infinity.",
        "Differentiate numerator and denominator separately.",
        "Use the derivative quotient only if its limit exists.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown:
        "Under those hypotheses, the original quotient limit equals the derivative quotient limit.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000245",
      inventoryCode: "C5.10-C",
      title: "Apply L'Hopital once",
      promptMarkdown:
        "Goal: Evaluate $\\lim_{x\\to0}\\frac{e^x-1}{5x+x^2}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: evaluate limits using L'Hopital and identify invalid uses.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Check the form is $0/0$.",
        "Differentiate numerator and denominator separately.",
        "Evaluate the simpler derivative quotient.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown: "The limit is $\\frac15$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000246",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000246",
      inventoryCode: "C5.P-Q",
      title: "Choose the correct C5 method",
      promptMarkdown:
        "Goal: Build a checklist for C5 exam questions. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital.",
        "Write the formal anchor before calculating: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Identify the theorem or application family.",
        "Check continuity, differentiability, interval, and indeterminate-form conditions as relevant.",
        "Carry out the derivative computation and state the conclusion in words.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using Rolle or MVT when differentiability fails."
      ],
      conclusionMarkdown:
        "A reliable C5 answer reads as: hypotheses checked, derivative work shown, theorem conclusion stated.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000223",
      inventoryCode: "C5.1-H",
      title: "Practice set: C5.1-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002221",
        "00000007-0000-4000-8000-000000002222",
        "00000007-0000-4000-8000-000000002223",
        "00000007-0000-4000-8000-000000002224",
        "00000007-0000-4000-8000-000000002225"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000224",
      inventoryCode: "C5.1-C",
      title: "Practice set: C5.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002231",
        "00000007-0000-4000-8000-000000002232",
        "00000007-0000-4000-8000-000000002233",
        "00000007-0000-4000-8000-000000002234",
        "00000007-0000-4000-8000-000000002235"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000225",
      inventoryCode: "C5.2-P",
      title: "Practice set: C5.2-P",
      questionIds: [
        "00000007-0000-4000-8000-000000002241",
        "00000007-0000-4000-8000-000000002242",
        "00000007-0000-4000-8000-000000002243"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-P"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000226",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000226",
      inventoryCode: "C5.2-H",
      title: "Practice set: C5.2-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002251",
        "00000007-0000-4000-8000-000000002252",
        "00000007-0000-4000-8000-000000002253"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000227",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000227",
      inventoryCode: "C5.3-A",
      title: "Practice set: C5.3-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002261",
        "00000007-0000-4000-8000-000000002262",
        "00000007-0000-4000-8000-000000002263"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000228",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000228",
      inventoryCode: "C5.3-C",
      title: "Practice set: C5.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002271",
        "00000007-0000-4000-8000-000000002272",
        "00000007-0000-4000-8000-000000002273",
        "00000007-0000-4000-8000-000000002274",
        "00000007-0000-4000-8000-000000002275"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000229",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000229",
      inventoryCode: "C5.4-A",
      title: "Practice set: C5.4-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002281",
        "00000007-0000-4000-8000-000000002282",
        "00000007-0000-4000-8000-000000002283"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000230",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000230",
      inventoryCode: "C5.4-C",
      title: "Practice set: C5.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002291",
        "00000007-0000-4000-8000-000000002292",
        "00000007-0000-4000-8000-000000002293",
        "00000007-0000-4000-8000-000000002294",
        "00000007-0000-4000-8000-000000002295"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000231",
      inventoryCode: "C5.5-H",
      title: "Practice set: C5.5-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002301",
        "00000007-0000-4000-8000-000000002302",
        "00000007-0000-4000-8000-000000002303",
        "00000007-0000-4000-8000-000000002304",
        "00000007-0000-4000-8000-000000002305"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000232",
      inventoryCode: "C5.5-C",
      title: "Practice set: C5.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002311",
        "00000007-0000-4000-8000-000000002312",
        "00000007-0000-4000-8000-000000002313",
        "00000007-0000-4000-8000-000000002314",
        "00000007-0000-4000-8000-000000002315"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000233",
      inventoryCode: "C5.6-D",
      title: "Practice set: C5.6-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002321",
        "00000007-0000-4000-8000-000000002322",
        "00000007-0000-4000-8000-000000002323",
        "00000007-0000-4000-8000-000000002324",
        "00000007-0000-4000-8000-000000002325"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000234",
      inventoryCode: "C5.6-H",
      title: "Practice set: C5.6-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002331",
        "00000007-0000-4000-8000-000000002332",
        "00000007-0000-4000-8000-000000002333",
        "00000007-0000-4000-8000-000000002334",
        "00000007-0000-4000-8000-000000002335"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000235",
      inventoryCode: "C5.6-C",
      title: "Practice set: C5.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002341",
        "00000007-0000-4000-8000-000000002342",
        "00000007-0000-4000-8000-000000002343",
        "00000007-0000-4000-8000-000000002344",
        "00000007-0000-4000-8000-000000002345"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000236",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000236",
      inventoryCode: "C5.7-D",
      title: "Practice set: C5.7-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002351",
        "00000007-0000-4000-8000-000000002352",
        "00000007-0000-4000-8000-000000002353",
        "00000007-0000-4000-8000-000000002354",
        "00000007-0000-4000-8000-000000002355"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000237",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000237",
      inventoryCode: "C5.7-H",
      title: "Practice set: C5.7-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002361",
        "00000007-0000-4000-8000-000000002362",
        "00000007-0000-4000-8000-000000002363",
        "00000007-0000-4000-8000-000000002364",
        "00000007-0000-4000-8000-000000002365"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000238",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000238",
      inventoryCode: "C5.7-C",
      title: "Practice set: C5.7-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002371",
        "00000007-0000-4000-8000-000000002372",
        "00000007-0000-4000-8000-000000002373",
        "00000007-0000-4000-8000-000000002374",
        "00000007-0000-4000-8000-000000002375"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000239",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000239",
      inventoryCode: "C5.8-A",
      title: "Practice set: C5.8-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002381",
        "00000007-0000-4000-8000-000000002382",
        "00000007-0000-4000-8000-000000002383"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000240",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000240",
      inventoryCode: "C5.8-C",
      title: "Practice set: C5.8-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002391",
        "00000007-0000-4000-8000-000000002392",
        "00000007-0000-4000-8000-000000002393",
        "00000007-0000-4000-8000-000000002394",
        "00000007-0000-4000-8000-000000002395"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000241",
      inventoryCode: "C5.9-D",
      title: "Practice set: C5.9-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002401",
        "00000007-0000-4000-8000-000000002402",
        "00000007-0000-4000-8000-000000002403",
        "00000007-0000-4000-8000-000000002404",
        "00000007-0000-4000-8000-000000002405"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000242",
      inventoryCode: "C5.9-H",
      title: "Practice set: C5.9-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002411",
        "00000007-0000-4000-8000-000000002412",
        "00000007-0000-4000-8000-000000002413",
        "00000007-0000-4000-8000-000000002414",
        "00000007-0000-4000-8000-000000002415"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000243",
      inventoryCode: "C5.9-C",
      title: "Practice set: C5.9-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002421",
        "00000007-0000-4000-8000-000000002422",
        "00000007-0000-4000-8000-000000002423",
        "00000007-0000-4000-8000-000000002424",
        "00000007-0000-4000-8000-000000002425"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000244",
      inventoryCode: "C5.10-H",
      title: "Practice set: C5.10-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002431",
        "00000007-0000-4000-8000-000000002432",
        "00000007-0000-4000-8000-000000002433",
        "00000007-0000-4000-8000-000000002434",
        "00000007-0000-4000-8000-000000002435"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000245",
      inventoryCode: "C5.10-C",
      title: "Practice set: C5.10-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002441",
        "00000007-0000-4000-8000-000000002442",
        "00000007-0000-4000-8000-000000002443",
        "00000007-0000-4000-8000-000000002444",
        "00000007-0000-4000-8000-000000002445"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000246",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000012",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000246",
      inventoryCode: "C5.P-Q",
      title: "Practice set: C5.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000002451",
        "00000007-0000-4000-8000-000000002452",
        "00000007-0000-4000-8000-000000002453",
        "00000007-0000-4000-8000-000000002454",
        "00000007-0000-4000-8000-000000002455"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000002221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000223",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C5.1-H: Type the mean value theorem conclusion for $f$ on $[a,b]$.",
      promptLatex: "\\text{MVT conclusion}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f'(c)=\\frac{f(b)-f(a)}{b-a}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.1 Mean value theorem: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "After checking continuity on $[a,b]$ and differentiability on $(a,b)$, the tangent slope equals the secant slope at some $c\\in(a,b)$.",
      solutionLatex: "f'(c)=\\frac{f(b)-f(a)}{b-a}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ],
      tags: ["C5", "C5.1", "theorem", "C5.1-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000223",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C5.1-H: For $f(x)=x^2$ on $[1,3]$, enter the MVT point $c$.",
      promptLatex: "f(x)=x^2,\\quad [1,3]",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.1 Mean value theorem: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The secant slope is $4$, and $f'(c)=2c$, so $c=2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ],
      tags: ["C5", "C5.1", "theorem", "C5.1-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000223",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.1-H: Choose the required hypotheses for the MVT.",
      promptLatex: "[a,b],\\ (a,b)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002223-a",
          label: "A",
          bodyMarkdown:
            "The function is continuous on the closed interval and differentiable on the open interval."
        },
        {
          id: "00000007-0000-4000-8000-000000002223-b",
          label: "B",
          bodyMarkdown: "The function only needs to be defined at the endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000002223-c",
          label: "C",
          bodyMarkdown: "The derivative must be positive everywhere on the interval."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002223-a"]
      },
      hints: [
        "Use the C5 method from C5.1 Mean value theorem: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The endpoint condition is continuity; differentiability is only required inside.",
      solutionLatex: "\\text{continuous on }[a,b],\\ \\text{differentiable on }(a,b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ],
      tags: ["C5", "C5.1", "theorem", "C5.1-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000223",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C5.1-H: Fill the MVT computation for $f(x)=x^2$ on $[1,3]$.",
      promptLatex: "f(x)=x^2,\\quad [1,3]",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000022391",
            promptMarkdown: "Secant slope.",
            acceptedLatex: ["4"],
            hintMarkdown: "Compute $\\frac{f(3)-f(1)}{3-1}$."
          },
          {
            id: "00000012-0000-4000-8000-000000022392",
            promptMarkdown: "Expression for $f'(c)$.",
            acceptedLatex: ["2c"],
            hintMarkdown: "Differentiate $f(x)=x^2$ and substitute $x=c$."
          },
          {
            id: "00000012-0000-4000-8000-000000022393",
            promptMarkdown: "MVT point $c$.",
            acceptedLatex: ["2"],
            hintMarkdown: "Solve $2c=4$."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.1 Mean value theorem: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The required point is inside $(1,3)$.",
      solutionLatex: "c=2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ],
      tags: ["C5", "C5.1", "theorem", "C5.1-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000223",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.1-H: Type the interval where the MVT point $c$ must lie.",
      promptLatex: "c",
      validation: {
        kind: "latex",
        acceptedLatex: ["c\\in(a,b)", "c\\in (a,b)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.1 Mean value theorem: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The tangent point is strictly inside the interval.",
      solutionLatex: "c\\in(a,b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ],
      tags: ["C5", "C5.1", "theorem", "C5.1-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000224",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C5.1-C: Type the mean value theorem conclusion for $f$ on $[a,b]$.",
      promptLatex: "\\text{MVT conclusion}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f'(c)=\\frac{f(b)-f(a)}{b-a}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.1 Mean value theorem: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "After checking continuity on $[a,b]$ and differentiability on $(a,b)$, the tangent slope equals the secant slope at some $c\\in(a,b)$.",
      solutionLatex: "f'(c)=\\frac{f(b)-f(a)}{b-a}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ],
      tags: [
        "C5",
        "C5.1",
        "computation",
        "C5.1-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000224",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C5.1-C: For $f(x)=x^2$ on $[1,3]$, enter the MVT point $c$.",
      promptLatex: "f(x)=x^2,\\quad [1,3]",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.1 Mean value theorem: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The secant slope is $4$, and $f'(c)=2c$, so $c=2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ],
      tags: [
        "C5",
        "C5.1",
        "computation",
        "C5.1-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000224",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.1-C: Choose the required hypotheses for the MVT.",
      promptLatex: "[a,b],\\ (a,b)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002233-a",
          label: "A",
          bodyMarkdown:
            "The function is continuous on the closed interval and differentiable on the open interval."
        },
        {
          id: "00000007-0000-4000-8000-000000002233-b",
          label: "B",
          bodyMarkdown: "The function only needs to be defined at the endpoints."
        },
        {
          id: "00000007-0000-4000-8000-000000002233-c",
          label: "C",
          bodyMarkdown: "The derivative must be positive everywhere on the interval."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002233-a"]
      },
      hints: [
        "Use the C5 method from C5.1 Mean value theorem: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The endpoint condition is continuity; differentiability is only required inside.",
      solutionLatex: "\\text{continuous on }[a,b],\\ \\text{differentiable on }(a,b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ],
      tags: [
        "C5",
        "C5.1",
        "computation",
        "C5.1-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000224",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C5.1-C: Fill the MVT computation for $f(x)=x^2$ on $[1,3]$.",
      promptLatex: "f(x)=x^2,\\quad [1,3]",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000022491",
            promptMarkdown: "Secant slope.",
            acceptedLatex: ["4"],
            hintMarkdown: "Compute $\\frac{f(3)-f(1)}{3-1}$."
          },
          {
            id: "00000012-0000-4000-8000-000000022492",
            promptMarkdown: "Expression for $f'(c)$.",
            acceptedLatex: ["2c"],
            hintMarkdown: "Differentiate $f(x)=x^2$ and substitute $x=c$."
          },
          {
            id: "00000012-0000-4000-8000-000000022493",
            promptMarkdown: "MVT point $c$.",
            acceptedLatex: ["2"],
            hintMarkdown: "Solve $2c=4$."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.1 Mean value theorem: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The required point is inside $(1,3)$.",
      solutionLatex: "c=2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ],
      tags: [
        "C5",
        "C5.1",
        "computation",
        "C5.1-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000224",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.1-C: Type the interval where the MVT point $c$ must lie.",
      promptLatex: "c",
      validation: {
        kind: "latex",
        acceptedLatex: ["c\\in(a,b)", "c\\in (a,b)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.1 Mean value theorem: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The tangent point is strictly inside the interval.",
      solutionLatex: "c\\in(a,b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ],
      tags: [
        "C5",
        "C5.1",
        "computation",
        "C5.1-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000225",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C5.2-P: Type Rolle's theorem conclusion.",
      promptLatex: "\\text{Rolle conclusion}",
      validation: {
        kind: "latex",
        acceptedLatex: ["g'(c)=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.2 Proof of the mean value theorem: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Equal endpoint values force a horizontal tangent somewhere inside.",
      solutionLatex: "g'(c)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-P"
        }
      ],
      tags: ["C5", "C5.2", "proof", "C5.2-P", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000225",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C5.2-P: For $g(x)=(x-2)^2$ on $[1,3]$, enter the Rolle point $c$.",
      promptLatex: "g(x)=(x-2)^2,\\quad [1,3]",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.2 Proof of the mean value theorem: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "$g'(x)=2(x-2)$, so $g'(c)=0$ gives $c=2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-P"
        }
      ],
      tags: ["C5", "C5.2", "proof", "C5.2-P", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000225",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "C5.2-P: Choose the proof move that turns the MVT into Rolle's theorem.",
      promptLatex: "g(x)=f(x)-\\ell(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002243-a",
          label: "A",
          bodyMarkdown:
            "Subtract the chord so the adjusted function has equal endpoint values."
        },
        {
          id: "00000007-0000-4000-8000-000000002243-b",
          label: "B",
          bodyMarkdown: "Square the function so every value becomes non-negative."
        },
        {
          id: "00000007-0000-4000-8000-000000002243-c",
          label: "C",
          bodyMarkdown: "Differentiate first and then choose endpoints."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002243-a"]
      },
      hints: [
        "Use the C5 method from C5.2 Proof of the mean value theorem: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The chord-subtracted function satisfies the hypotheses of Rolle's theorem.",
      solutionLatex: "g(x)=f(x)-\\ell(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-P"
        }
      ],
      tags: ["C5", "C5.2", "proof", "C5.2-P", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000226",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C5.2-H: Type Rolle's theorem conclusion.",
      promptLatex: "\\text{Rolle conclusion}",
      validation: {
        kind: "latex",
        acceptedLatex: ["g'(c)=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.2 Proof of the mean value theorem: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Equal endpoint values force a horizontal tangent somewhere inside.",
      solutionLatex: "g'(c)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-H"
        }
      ],
      tags: ["C5", "C5.2", "theorem", "C5.2-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000226",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C5.2-H: For $g(x)=(x-2)^2$ on $[1,3]$, enter the Rolle point $c$.",
      promptLatex: "g(x)=(x-2)^2,\\quad [1,3]",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.2 Proof of the mean value theorem: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "$g'(x)=2(x-2)$, so $g'(c)=0$ gives $c=2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-H"
        }
      ],
      tags: ["C5", "C5.2", "theorem", "C5.2-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000226",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "C5.2-H: Choose the proof move that turns the MVT into Rolle's theorem.",
      promptLatex: "g(x)=f(x)-\\ell(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002253-a",
          label: "A",
          bodyMarkdown:
            "Subtract the chord so the adjusted function has equal endpoint values."
        },
        {
          id: "00000007-0000-4000-8000-000000002253-b",
          label: "B",
          bodyMarkdown: "Square the function so every value becomes non-negative."
        },
        {
          id: "00000007-0000-4000-8000-000000002253-c",
          label: "C",
          bodyMarkdown: "Differentiate first and then choose endpoints."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002253-a"]
      },
      hints: [
        "Use the C5 method from C5.2 Proof of the mean value theorem: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The chord-subtracted function satisfies the hypotheses of Rolle's theorem.",
      solutionLatex: "g(x)=f(x)-\\ell(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-H"
        }
      ],
      tags: ["C5", "C5.2", "theorem", "C5.2-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000227",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C5.3-A: Type the MVT inequality that follows from $|f'(x)|\\le M$ on $[a,b]$.",
      promptLatex: "|f'(x)|\\le M",
      validation: {
        kind: "latex",
        acceptedLatex: ["|f(b)-f(a)|\\le M|b-a|"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.3 Inequalities using MVT: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Apply the MVT, take absolute values, then use the derivative bound.",
      solutionLatex: "|f(b)-f(a)|\\le M|b-a|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-A"
        }
      ],
      tags: [
        "C5",
        "C5.3",
        "application",
        "C5.3-A",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000227",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C5.3-A: If $0<f'(x)<1$ on an interval of length $3$, enter the largest simple MVT upper bound for $f(b)-f(a)$.",
      promptLatex: "0<f'(x)<1,\\quad b-a=3",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.3 Inequalities using MVT: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The increase is less than $1\\cdot3=3$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-A"
        }
      ],
      tags: [
        "C5",
        "C5.3",
        "application",
        "C5.3-A",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000227",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C5.3-A: Choose the right MVT setup for proving $\\ln(1+x)<x$.",
      promptLatex: "\\ln(1+x)<x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002263-a",
          label: "A",
          bodyMarkdown: "Apply the MVT to $f(t)=\\ln t$ on $[1,1+x]$ and use $1/c<1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002263-b",
          label: "B",
          bodyMarkdown: "Apply the MVT to $f(t)=t^2$ on $[0,x]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002263-c",
          label: "C",
          bodyMarkdown: "Assume $\\ln(1+x)=x$ for small $x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002263-a"]
      },
      hints: [
        "Use the C5 method from C5.3 Inequalities using MVT: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The derivative $1/t$ is less than $1$ after the left endpoint.",
      solutionLatex: "f(t)=\\ln t\\text{ on }[1,1+x]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-A"
        }
      ],
      tags: [
        "C5",
        "C5.3",
        "application",
        "C5.3-A",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000228",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C5.3-C: Type the MVT inequality that follows from $|f'(x)|\\le M$ on $[a,b]$.",
      promptLatex: "|f'(x)|\\le M",
      validation: {
        kind: "latex",
        acceptedLatex: ["|f(b)-f(a)|\\le M|b-a|"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.3 Inequalities using MVT: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Apply the MVT, take absolute values, then use the derivative bound.",
      solutionLatex: "|f(b)-f(a)|\\le M|b-a|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ],
      tags: [
        "C5",
        "C5.3",
        "computation",
        "C5.3-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000228",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.3-C: If $0<f'(x)<1$ on an interval of length $3$, enter the largest simple MVT upper bound for $f(b)-f(a)$.",
      promptLatex: "0<f'(x)<1,\\quad b-a=3",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.3 Inequalities using MVT: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The increase is less than $1\\cdot3=3$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ],
      tags: [
        "C5",
        "C5.3",
        "computation",
        "C5.3-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000228",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.3-C: Choose the right MVT setup for proving $\\ln(1+x)<x$.",
      promptLatex: "\\ln(1+x)<x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002273-a",
          label: "A",
          bodyMarkdown: "Apply the MVT to $f(t)=\\ln t$ on $[1,1+x]$ and use $1/c<1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002273-b",
          label: "B",
          bodyMarkdown: "Apply the MVT to $f(t)=t^2$ on $[0,x]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002273-c",
          label: "C",
          bodyMarkdown: "Assume $\\ln(1+x)=x$ for small $x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002273-a"]
      },
      hints: [
        "Use the C5 method from C5.3 Inequalities using MVT: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The derivative $1/t$ is less than $1$ after the left endpoint.",
      solutionLatex: "f(t)=\\ln t\\text{ on }[1,1+x]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ],
      tags: [
        "C5",
        "C5.3",
        "computation",
        "C5.3-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000228",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C5.3-C: Fill the MVT proof of $\\ln(1+x)<x$ for $x>0$.",
      promptLatex: "\\ln(1+x)<x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000022891",
            promptMarkdown: "Function to use.",
            acceptedLatex: ["f(t)=\\ln t"],
            hintMarkdown: "Choose a function whose value difference is $\\ln(1+x)$."
          },
          {
            id: "00000012-0000-4000-8000-000000022892",
            promptMarkdown: "Interval.",
            acceptedLatex: ["[1,1+x]"],
            hintMarkdown: "The endpoints should give $\\ln1$ and $\\ln(1+x)$."
          },
          {
            id: "00000012-0000-4000-8000-000000022893",
            promptMarkdown: "Derivative bound.",
            acceptedLatex: ["\\frac{1}{c}<1", "1/c<1"],
            hintMarkdown: "The MVT point satisfies $c>1$."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.3 Inequalities using MVT: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "Multiplying by $x>0$ preserves the inequality.",
      solutionLatex: "\\ln(1+x)<x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ],
      tags: [
        "C5",
        "C5.3",
        "computation",
        "C5.3-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000228",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C5.3-C: Type the standard exponential inequality proved by MVT for $x>0$.",
      promptLatex: "x>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["1+x<e^x"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.3 Inequalities using MVT: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Apply the MVT to $e^t$ on $[0,x]$; the derivative value is greater than $1$.",
      solutionLatex: "1+x<e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ],
      tags: [
        "C5",
        "C5.3",
        "computation",
        "C5.3-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000229",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C5.4-A: Type the derivative-based error bound.",
      promptLatex: "|f'(t)|\\le M",
      validation: {
        kind: "latex",
        acceptedLatex: ["|f(x)-f(a)|\\le M|x-a|"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.4 Error bounds: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The derivative bound multiplied by the input error bounds the output error.",
      solutionLatex: "|f(x)-f(a)|\\le M|x-a|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-A"
        }
      ],
      tags: [
        "C5",
        "C5.4",
        "application",
        "C5.4-A",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000229",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C5.4-A: Enter the MVT upper bound for the error in approximating $\\sqrt{17}$ by $4$.",
      promptLatex: "\\sqrt{17}\\approx4",
      validation: {
        kind: "numeric",
        expected: 0.125,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.4 Error bounds: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "On $[16,17]$, $|f'(x)|=1/(2\\sqrt{x})\\le1/8$, so the bound is $1/8=0.125$.",
      solutionLatex: "\\frac18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-A"
        }
      ],
      tags: [
        "C5",
        "C5.4",
        "application",
        "C5.4-A",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000229",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C5.4-A: Choose the safe error-bound setup.",
      promptLatex: "|f(x)-f(a)|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002283-a",
          label: "A",
          bodyMarkdown:
            "Bound the derivative on the whole interval between the exact input and the convenient input."
        },
        {
          id: "00000007-0000-4000-8000-000000002283-b",
          label: "B",
          bodyMarkdown:
            "Use only the derivative at the endpoint where the function is harder to evaluate."
        },
        {
          id: "00000007-0000-4000-8000-000000002283-c",
          label: "C",
          bodyMarkdown: "Ignore the distance between the two input values."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002283-a"]
      },
      hints: [
        "Use the C5 method from C5.4 Error bounds: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The MVT point is unknown, so use a bound over the interval.",
      solutionLatex: "\\max |f'|\\cdot |x-a|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-A"
        }
      ],
      tags: [
        "C5",
        "C5.4",
        "application",
        "C5.4-A",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000230",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.4-C: Type the derivative-based error bound.",
      promptLatex: "|f'(t)|\\le M",
      validation: {
        kind: "latex",
        acceptedLatex: ["|f(x)-f(a)|\\le M|x-a|"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.4 Error bounds: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The derivative bound multiplied by the input error bounds the output error.",
      solutionLatex: "|f(x)-f(a)|\\le M|x-a|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ],
      tags: [
        "C5",
        "C5.4",
        "computation",
        "C5.4-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000230",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.4-C: Enter the MVT upper bound for the error in approximating $\\sqrt{17}$ by $4$.",
      promptLatex: "\\sqrt{17}\\approx4",
      validation: {
        kind: "numeric",
        expected: 0.125,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.4 Error bounds: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "On $[16,17]$, $|f'(x)|=1/(2\\sqrt{x})\\le1/8$, so the bound is $1/8=0.125$.",
      solutionLatex: "\\frac18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ],
      tags: [
        "C5",
        "C5.4",
        "computation",
        "C5.4-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000230",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.4-C: Choose the safe error-bound setup.",
      promptLatex: "|f(x)-f(a)|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002293-a",
          label: "A",
          bodyMarkdown:
            "Bound the derivative on the whole interval between the exact input and the convenient input."
        },
        {
          id: "00000007-0000-4000-8000-000000002293-b",
          label: "B",
          bodyMarkdown:
            "Use only the derivative at the endpoint where the function is harder to evaluate."
        },
        {
          id: "00000007-0000-4000-8000-000000002293-c",
          label: "C",
          bodyMarkdown: "Ignore the distance between the two input values."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002293-a"]
      },
      hints: [
        "Use the C5 method from C5.4 Error bounds: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The MVT point is unknown, so use a bound over the interval.",
      solutionLatex: "\\max |f'|\\cdot |x-a|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ],
      tags: [
        "C5",
        "C5.4",
        "computation",
        "C5.4-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000230",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C5.4-C: Fill the error-bound calculation for $\\sqrt{17}\\approx4$.",
      promptLatex: "\\sqrt{17}\\approx4",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000023091",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac{1}{2\\sqrt{x}}"],
            hintMarkdown: "Differentiate $f(x)=\\sqrt{x}$."
          },
          {
            id: "00000012-0000-4000-8000-000000023092",
            promptMarkdown: "Derivative bound.",
            acceptedLatex: ["\\frac18", "1/8"],
            hintMarkdown: "The derivative is largest at $x=16$ on $[16,17]$."
          },
          {
            id: "00000012-0000-4000-8000-000000023093",
            promptMarkdown: "Error bound.",
            acceptedLatex: ["\\frac18", "1/8"],
            hintMarkdown: "Multiply the derivative bound by $17-16$."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.4 Error bounds: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The approximation is within $0.125$.",
      solutionLatex: "|\\sqrt{17}-4|\\le\\frac18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ],
      tags: [
        "C5",
        "C5.4",
        "computation",
        "C5.4-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000230",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C5.4-C: Type the error bound when $|f'(x)|\\le0.02$ and $|x-a|\\le5$.",
      promptLatex: "|f'(x)|\\le0.02,\\quad |x-a|\\le5",
      validation: {
        kind: "latex",
        acceptedLatex: ["0.1", "\\frac{1}{10}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.4 Error bounds: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "Multiply $0.02$ by $5$.",
      solutionLatex: "0.1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ],
      tags: [
        "C5",
        "C5.4",
        "computation",
        "C5.4-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000231",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C5.5-H: Type the derivative-sign implication for an increasing function.",
      promptLatex: "f'(x)>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["f'(x)>0\\Rightarrow f\\text{ increasing}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.5 Sign of a derivative: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "A positive derivative on an interval makes every secant slope positive.",
      solutionLatex: "f'(x)>0\\Rightarrow f\\text{ increasing}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ],
      tags: ["C5", "C5.5", "theorem", "C5.5-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000231",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.5-H: Enter $1$ for increasing and $-1$ for decreasing when $f'(x)=-2$ on an interval.",
      promptLatex: "f'(x)=-2",
      validation: {
        kind: "numeric",
        expected: -1,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.5 Sign of a derivative: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "A negative derivative means the function is decreasing.",
      solutionLatex: "-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ],
      tags: ["C5", "C5.5", "theorem", "C5.5-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000231",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.5-H: Choose the correct zero-derivative theorem.",
      promptLatex: "f'(x)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002303-a",
          label: "A",
          bodyMarkdown:
            "If $f'(x)=0$ throughout an interval, then $f$ is constant on that interval."
        },
        {
          id: "00000007-0000-4000-8000-000000002303-b",
          label: "B",
          bodyMarkdown: "If $f'(x)=0$ at one point, then $f$ is constant everywhere."
        },
        {
          id: "00000007-0000-4000-8000-000000002303-c",
          label: "C",
          bodyMarkdown:
            "If $f'(x)=0$ throughout an interval, then $f$ must be undefined there."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002303-a"]
      },
      hints: [
        "Use the C5 method from C5.5 Sign of a derivative: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The condition must hold throughout the interval, not just at one point.",
      solutionLatex: "f\\text{ constant on the interval}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ],
      tags: ["C5", "C5.5", "theorem", "C5.5-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000231",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C5.5-H: Fill the sign chart conclusions for $f'(x)=(x-1)(x+2)$.",
      promptLatex: "f'(x)=(x-1)(x+2)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000023191",
            promptMarkdown: "Zeros of $f'$.",
            acceptedLatex: ["x=-2,1", "-2,1"],
            hintMarkdown: "Stationary points come from zeros of $f'$."
          },
          {
            id: "00000012-0000-4000-8000-000000023192",
            promptMarkdown: "Sign of $f'$ on $(-\\infty,-2)$.",
            acceptedLatex: ["\\text{positive}", "+", ">0"],
            hintMarkdown: "Test $x=-3$."
          },
          {
            id: "00000012-0000-4000-8000-000000023193",
            promptMarkdown: "Sign of $f'$ on $(-2,1)$.",
            acceptedLatex: ["\\text{negative}", "-", "<0"],
            hintMarkdown: "Test $x=0$."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.5 Sign of a derivative: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The function increases on $(-\\infty,-2)$, decreases on $(-2,1)$, and increases on $(1,\\infty)$.",
      solutionLatex: "\\text{increasing, decreasing, increasing}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ],
      tags: ["C5", "C5.5", "theorem", "C5.5-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000231",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C5.5-H: If $x_1<x_2$ and $f'>0$ on the interval, type the resulting inequality between function values.",
      promptLatex: "x_1<x_2,\\quad f'>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(x_1)<f(x_2)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.5 Sign of a derivative: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "This is the definition of increasing applied after the MVT.",
      solutionLatex: "f(x_1)<f(x_2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ],
      tags: ["C5", "C5.5", "theorem", "C5.5-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000232",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C5.5-C: Type the derivative-sign implication for an increasing function.",
      promptLatex: "f'(x)>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["f'(x)>0\\Rightarrow f\\text{ increasing}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.5 Sign of a derivative: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "A positive derivative on an interval makes every secant slope positive.",
      solutionLatex: "f'(x)>0\\Rightarrow f\\text{ increasing}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ],
      tags: [
        "C5",
        "C5.5",
        "computation",
        "C5.5-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000232",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.5-C: Enter $1$ for increasing and $-1$ for decreasing when $f'(x)=-2$ on an interval.",
      promptLatex: "f'(x)=-2",
      validation: {
        kind: "numeric",
        expected: -1,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.5 Sign of a derivative: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "A negative derivative means the function is decreasing.",
      solutionLatex: "-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ],
      tags: [
        "C5",
        "C5.5",
        "computation",
        "C5.5-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000232",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.5-C: Choose the correct zero-derivative theorem.",
      promptLatex: "f'(x)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002313-a",
          label: "A",
          bodyMarkdown:
            "If $f'(x)=0$ throughout an interval, then $f$ is constant on that interval."
        },
        {
          id: "00000007-0000-4000-8000-000000002313-b",
          label: "B",
          bodyMarkdown: "If $f'(x)=0$ at one point, then $f$ is constant everywhere."
        },
        {
          id: "00000007-0000-4000-8000-000000002313-c",
          label: "C",
          bodyMarkdown:
            "If $f'(x)=0$ throughout an interval, then $f$ must be undefined there."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002313-a"]
      },
      hints: [
        "Use the C5 method from C5.5 Sign of a derivative: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The condition must hold throughout the interval, not just at one point.",
      solutionLatex: "f\\text{ constant on the interval}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ],
      tags: [
        "C5",
        "C5.5",
        "computation",
        "C5.5-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000232",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C5.5-C: Fill the sign chart conclusions for $f'(x)=(x-1)(x+2)$.",
      promptLatex: "f'(x)=(x-1)(x+2)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000023291",
            promptMarkdown: "Zeros of $f'$.",
            acceptedLatex: ["x=-2,1", "-2,1"],
            hintMarkdown: "Stationary points come from zeros of $f'$."
          },
          {
            id: "00000012-0000-4000-8000-000000023292",
            promptMarkdown: "Sign of $f'$ on $(-\\infty,-2)$.",
            acceptedLatex: ["\\text{positive}", "+", ">0"],
            hintMarkdown: "Test $x=-3$."
          },
          {
            id: "00000012-0000-4000-8000-000000023293",
            promptMarkdown: "Sign of $f'$ on $(-2,1)$.",
            acceptedLatex: ["\\text{negative}", "-", "<0"],
            hintMarkdown: "Test $x=0$."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.5 Sign of a derivative: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The function increases on $(-\\infty,-2)$, decreases on $(-2,1)$, and increases on $(1,\\infty)$.",
      solutionLatex: "\\text{increasing, decreasing, increasing}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ],
      tags: [
        "C5",
        "C5.5",
        "computation",
        "C5.5-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000232",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C5.5-C: If $x_1<x_2$ and $f'>0$ on the interval, type the resulting inequality between function values.",
      promptLatex: "x_1<x_2,\\quad f'>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(x_1)<f(x_2)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.5 Sign of a derivative: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "This is the definition of increasing applied after the MVT.",
      solutionLatex: "f(x_1)<f(x_2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ],
      tags: [
        "C5",
        "C5.5",
        "computation",
        "C5.5-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000233",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.6-D: Type the classification when $f'(c)=0$ and $f''(c)>0$.",
      promptLatex: "f'(c)=0,\\quad f''(c)>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{local minimum}", "\\text{local min}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.6 Second derivative and applications: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Positive second derivative means the slope is increasing through zero.",
      solutionLatex: "\\text{local minimum}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ],
      tags: [
        "C5",
        "C5.6",
        "definition",
        "C5.6-D",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000233",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.6-D: Enter $1$ if $x=1$ is a local minimum for $f(x)=x^3-3x$, and $0$ otherwise.",
      promptLatex: "f(x)=x^3-3x,\\quad c=1",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.6 Second derivative and applications: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "$f''(x)=6x$, so $f''(1)>0$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ],
      tags: [
        "C5",
        "C5.6",
        "definition",
        "C5.6-D",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000233",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.6-D: Choose the correct second-derivative-test warning.",
      promptLatex: "f'(c)=0,\\ f''(c)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002323-a",
          label: "A",
          bodyMarkdown:
            "If $f'(c)=0$ and $f''(c)=0$, the second derivative test is inconclusive."
        },
        {
          id: "00000007-0000-4000-8000-000000002323-b",
          label: "B",
          bodyMarkdown: "If $f''(c)=0$, then $c$ is always a local maximum."
        },
        {
          id: "00000007-0000-4000-8000-000000002323-c",
          label: "C",
          bodyMarkdown: "If $f''(c)=0$, then $c$ is always a local minimum."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002323-a"]
      },
      hints: [
        "Use the C5 method from C5.6 Second derivative and applications: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Use a first-derivative sign chart or other analysis when $f''(c)=0$.",
      solutionLatex: "\\text{inconclusive}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ],
      tags: [
        "C5",
        "C5.6",
        "definition",
        "C5.6-D",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000233",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C5.6-D: Fill the classification of $f(x)=x^3-3x$.",
      promptLatex: "f(x)=x^3-3x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000023391",
            promptMarkdown: "First derivative.",
            acceptedLatex: ["3x^2-3", "3(x^2-1)"],
            hintMarkdown: "Differentiate $x^3-3x$."
          },
          {
            id: "00000012-0000-4000-8000-000000023392",
            promptMarkdown: "Stationary $x$-values.",
            acceptedLatex: ["-1,1", "1,-1"],
            hintMarkdown: "Solve $3x^2-3=0$."
          },
          {
            id: "00000012-0000-4000-8000-000000023393",
            promptMarkdown: "Classification.",
            acceptedLatex: ["x=-1\\text{ max},\\ x=1\\text{ min}"],
            hintMarkdown: "Use $f''(x)=6x$."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.6 Second derivative and applications: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The second derivative is negative at $-1$ and positive at $1$.",
      solutionLatex: "x=-1\\text{ local max},\\quad x=1\\text{ local min}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ],
      tags: [
        "C5",
        "C5.6",
        "definition",
        "C5.6-D",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000233",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.6-D: Type the second-derivative condition for concave up.",
      promptLatex: "\\text{concave up}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f''(x)>0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.6 Second derivative and applications: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "Positive second derivative means increasing slopes.",
      solutionLatex: "f''(x)>0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ],
      tags: [
        "C5",
        "C5.6",
        "definition",
        "C5.6-D",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000234",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.6-H: Type the classification when $f'(c)=0$ and $f''(c)>0$.",
      promptLatex: "f'(c)=0,\\quad f''(c)>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{local minimum}", "\\text{local min}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.6 Second derivative and applications: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Positive second derivative means the slope is increasing through zero.",
      solutionLatex: "\\text{local minimum}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ],
      tags: ["C5", "C5.6", "theorem", "C5.6-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000234",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.6-H: Enter $1$ if $x=1$ is a local minimum for $f(x)=x^3-3x$, and $0$ otherwise.",
      promptLatex: "f(x)=x^3-3x,\\quad c=1",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.6 Second derivative and applications: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "$f''(x)=6x$, so $f''(1)>0$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ],
      tags: ["C5", "C5.6", "theorem", "C5.6-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000234",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.6-H: Choose the correct second-derivative-test warning.",
      promptLatex: "f'(c)=0,\\ f''(c)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002333-a",
          label: "A",
          bodyMarkdown:
            "If $f'(c)=0$ and $f''(c)=0$, the second derivative test is inconclusive."
        },
        {
          id: "00000007-0000-4000-8000-000000002333-b",
          label: "B",
          bodyMarkdown: "If $f''(c)=0$, then $c$ is always a local maximum."
        },
        {
          id: "00000007-0000-4000-8000-000000002333-c",
          label: "C",
          bodyMarkdown: "If $f''(c)=0$, then $c$ is always a local minimum."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002333-a"]
      },
      hints: [
        "Use the C5 method from C5.6 Second derivative and applications: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Use a first-derivative sign chart or other analysis when $f''(c)=0$.",
      solutionLatex: "\\text{inconclusive}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ],
      tags: ["C5", "C5.6", "theorem", "C5.6-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000234",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C5.6-H: Fill the classification of $f(x)=x^3-3x$.",
      promptLatex: "f(x)=x^3-3x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000023491",
            promptMarkdown: "First derivative.",
            acceptedLatex: ["3x^2-3", "3(x^2-1)"],
            hintMarkdown: "Differentiate $x^3-3x$."
          },
          {
            id: "00000012-0000-4000-8000-000000023492",
            promptMarkdown: "Stationary $x$-values.",
            acceptedLatex: ["-1,1", "1,-1"],
            hintMarkdown: "Solve $3x^2-3=0$."
          },
          {
            id: "00000012-0000-4000-8000-000000023493",
            promptMarkdown: "Classification.",
            acceptedLatex: ["x=-1\\text{ max},\\ x=1\\text{ min}"],
            hintMarkdown: "Use $f''(x)=6x$."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.6 Second derivative and applications: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The second derivative is negative at $-1$ and positive at $1$.",
      solutionLatex: "x=-1\\text{ local max},\\quad x=1\\text{ local min}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ],
      tags: ["C5", "C5.6", "theorem", "C5.6-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000234",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.6-H: Type the second-derivative condition for concave up.",
      promptLatex: "\\text{concave up}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f''(x)>0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.6 Second derivative and applications: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "Positive second derivative means increasing slopes.",
      solutionLatex: "f''(x)>0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ],
      tags: ["C5", "C5.6", "theorem", "C5.6-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000235",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.6-C: Type the classification when $f'(c)=0$ and $f''(c)>0$.",
      promptLatex: "f'(c)=0,\\quad f''(c)>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{local minimum}", "\\text{local min}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.6 Second derivative and applications: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Positive second derivative means the slope is increasing through zero.",
      solutionLatex: "\\text{local minimum}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ],
      tags: [
        "C5",
        "C5.6",
        "computation",
        "C5.6-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000235",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.6-C: Enter $1$ if $x=1$ is a local minimum for $f(x)=x^3-3x$, and $0$ otherwise.",
      promptLatex: "f(x)=x^3-3x,\\quad c=1",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.6 Second derivative and applications: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "$f''(x)=6x$, so $f''(1)>0$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ],
      tags: [
        "C5",
        "C5.6",
        "computation",
        "C5.6-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000235",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.6-C: Choose the correct second-derivative-test warning.",
      promptLatex: "f'(c)=0,\\ f''(c)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002343-a",
          label: "A",
          bodyMarkdown:
            "If $f'(c)=0$ and $f''(c)=0$, the second derivative test is inconclusive."
        },
        {
          id: "00000007-0000-4000-8000-000000002343-b",
          label: "B",
          bodyMarkdown: "If $f''(c)=0$, then $c$ is always a local maximum."
        },
        {
          id: "00000007-0000-4000-8000-000000002343-c",
          label: "C",
          bodyMarkdown: "If $f''(c)=0$, then $c$ is always a local minimum."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002343-a"]
      },
      hints: [
        "Use the C5 method from C5.6 Second derivative and applications: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Use a first-derivative sign chart or other analysis when $f''(c)=0$.",
      solutionLatex: "\\text{inconclusive}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ],
      tags: [
        "C5",
        "C5.6",
        "computation",
        "C5.6-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000235",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C5.6-C: Fill the classification of $f(x)=x^3-3x$.",
      promptLatex: "f(x)=x^3-3x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000023591",
            promptMarkdown: "First derivative.",
            acceptedLatex: ["3x^2-3", "3(x^2-1)"],
            hintMarkdown: "Differentiate $x^3-3x$."
          },
          {
            id: "00000012-0000-4000-8000-000000023592",
            promptMarkdown: "Stationary $x$-values.",
            acceptedLatex: ["-1,1", "1,-1"],
            hintMarkdown: "Solve $3x^2-3=0$."
          },
          {
            id: "00000012-0000-4000-8000-000000023593",
            promptMarkdown: "Classification.",
            acceptedLatex: ["x=-1\\text{ max},\\ x=1\\text{ min}"],
            hintMarkdown: "Use $f''(x)=6x$."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.6 Second derivative and applications: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The second derivative is negative at $-1$ and positive at $1$.",
      solutionLatex: "x=-1\\text{ local max},\\quad x=1\\text{ local min}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ],
      tags: [
        "C5",
        "C5.6",
        "computation",
        "C5.6-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000235",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.6-C: Type the second-derivative condition for concave up.",
      promptLatex: "\\text{concave up}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f''(x)>0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.6 Second derivative and applications: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "Positive second derivative means increasing slopes.",
      solutionLatex: "f''(x)>0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ],
      tags: [
        "C5",
        "C5.6",
        "computation",
        "C5.6-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000236",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C5.7-D: Type the candidate set for global extrema on a closed interval.",
      promptLatex: "\\max,\\min\\text{ on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\text{endpoints and critical points}",
          "\\text{critical points and endpoints}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.7 Critical points, maxima and minima: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Closed-interval candidates include endpoints, stationary points, and nondifferentiable points.",
      solutionLatex: "\\text{endpoints and critical points}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ],
      tags: [
        "C5",
        "C5.7",
        "definition",
        "C5.7-D",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000236",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.7-D: Enter the global minimum value of $f(x)=x^2-4x+1$ on $[0,5]$.",
      promptLatex: "f(x)=x^2-4x+1,\\quad [0,5]",
      validation: {
        kind: "numeric",
        expected: -3,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.7 Critical points, maxima and minima: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The candidates $0,2,5$ give values $1,-3,6$.",
      solutionLatex: "-3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ],
      tags: [
        "C5",
        "C5.7",
        "definition",
        "C5.7-D",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000236",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.7-D: Choose the closed-interval optimization checklist.",
      promptLatex: "[a,b]",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002353-a",
          label: "A",
          bodyMarkdown:
            "Evaluate endpoints, points where $f'=0$, and points where $f$ is not differentiable."
        },
        {
          id: "00000007-0000-4000-8000-000000002353-b",
          label: "B",
          bodyMarkdown: "Evaluate only points where $f'=0$."
        },
        {
          id: "00000007-0000-4000-8000-000000002353-c",
          label: "C",
          bodyMarkdown: "Evaluate only the endpoints."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002353-a"]
      },
      hints: [
        "Use the C5 method from C5.7 Critical points, maxima and minima: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The theorem says global extrema on a closed interval occur at critical points.",
      solutionLatex: "\\text{endpoints, }f'=0,\\text{ and nondifferentiable points}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ],
      tags: [
        "C5",
        "C5.7",
        "definition",
        "C5.7-D",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000236",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C5.7-D: Fill the closed-interval optimization table.",
      promptLatex: "f(x)=x^2-4x+1,\\quad [0,5]",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000023691",
            promptMarkdown: "Interior critical point.",
            acceptedLatex: ["2"],
            hintMarkdown: "Solve $2x-4=0$."
          },
          {
            id: "00000012-0000-4000-8000-000000023692",
            promptMarkdown: "Candidate values.",
            acceptedLatex: ["1,-3,6", "1, -3, 6"],
            hintMarkdown: "Evaluate $f(0)$, $f(2)$, and $f(5)$."
          },
          {
            id: "00000012-0000-4000-8000-000000023693",
            promptMarkdown: "Maximum value.",
            acceptedLatex: ["6"],
            hintMarkdown: "Take the largest candidate value."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.7 Critical points, maxima and minima: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The minimum occurs at $x=2$ and the maximum occurs at $x=5$.",
      solutionLatex: "\\min=-3,\\quad \\max=6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ],
      tags: [
        "C5",
        "C5.7",
        "definition",
        "C5.7-D",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000236",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.7-D: Enter the global maximum value of $f(x)=x^2-4x+1$ on $[0,5]$.",
      promptLatex: "f(x)=x^2-4x+1,\\quad [0,5]",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.7 Critical points, maxima and minima: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The largest candidate value is $f(5)=6$.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ],
      tags: [
        "C5",
        "C5.7",
        "definition",
        "C5.7-D",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002361",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000237",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C5.7-H: Type the candidate set for global extrema on a closed interval.",
      promptLatex: "\\max,\\min\\text{ on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\text{endpoints and critical points}",
          "\\text{critical points and endpoints}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.7 Critical points, maxima and minima: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Closed-interval candidates include endpoints, stationary points, and nondifferentiable points.",
      solutionLatex: "\\text{endpoints and critical points}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ],
      tags: ["C5", "C5.7", "theorem", "C5.7-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002362",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000237",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.7-H: Enter the global minimum value of $f(x)=x^2-4x+1$ on $[0,5]$.",
      promptLatex: "f(x)=x^2-4x+1,\\quad [0,5]",
      validation: {
        kind: "numeric",
        expected: -3,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.7 Critical points, maxima and minima: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The candidates $0,2,5$ give values $1,-3,6$.",
      solutionLatex: "-3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ],
      tags: ["C5", "C5.7", "theorem", "C5.7-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002363",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000237",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.7-H: Choose the closed-interval optimization checklist.",
      promptLatex: "[a,b]",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002363-a",
          label: "A",
          bodyMarkdown:
            "Evaluate endpoints, points where $f'=0$, and points where $f$ is not differentiable."
        },
        {
          id: "00000007-0000-4000-8000-000000002363-b",
          label: "B",
          bodyMarkdown: "Evaluate only points where $f'=0$."
        },
        {
          id: "00000007-0000-4000-8000-000000002363-c",
          label: "C",
          bodyMarkdown: "Evaluate only the endpoints."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002363-a"]
      },
      hints: [
        "Use the C5 method from C5.7 Critical points, maxima and minima: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The theorem says global extrema on a closed interval occur at critical points.",
      solutionLatex: "\\text{endpoints, }f'=0,\\text{ and nondifferentiable points}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ],
      tags: ["C5", "C5.7", "theorem", "C5.7-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002364",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000237",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C5.7-H: Fill the closed-interval optimization table.",
      promptLatex: "f(x)=x^2-4x+1,\\quad [0,5]",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000023791",
            promptMarkdown: "Interior critical point.",
            acceptedLatex: ["2"],
            hintMarkdown: "Solve $2x-4=0$."
          },
          {
            id: "00000012-0000-4000-8000-000000023792",
            promptMarkdown: "Candidate values.",
            acceptedLatex: ["1,-3,6", "1, -3, 6"],
            hintMarkdown: "Evaluate $f(0)$, $f(2)$, and $f(5)$."
          },
          {
            id: "00000012-0000-4000-8000-000000023793",
            promptMarkdown: "Maximum value.",
            acceptedLatex: ["6"],
            hintMarkdown: "Take the largest candidate value."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.7 Critical points, maxima and minima: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The minimum occurs at $x=2$ and the maximum occurs at $x=5$.",
      solutionLatex: "\\min=-3,\\quad \\max=6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ],
      tags: ["C5", "C5.7", "theorem", "C5.7-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000237",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.7-H: Enter the global maximum value of $f(x)=x^2-4x+1$ on $[0,5]$.",
      promptLatex: "f(x)=x^2-4x+1,\\quad [0,5]",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.7 Critical points, maxima and minima: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The largest candidate value is $f(5)=6$.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ],
      tags: ["C5", "C5.7", "theorem", "C5.7-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000238",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C5.7-C: Type the candidate set for global extrema on a closed interval.",
      promptLatex: "\\max,\\min\\text{ on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\text{endpoints and critical points}",
          "\\text{critical points and endpoints}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.7 Critical points, maxima and minima: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Closed-interval candidates include endpoints, stationary points, and nondifferentiable points.",
      solutionLatex: "\\text{endpoints and critical points}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ],
      tags: [
        "C5",
        "C5.7",
        "computation",
        "C5.7-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002372",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000238",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.7-C: Enter the global minimum value of $f(x)=x^2-4x+1$ on $[0,5]$.",
      promptLatex: "f(x)=x^2-4x+1,\\quad [0,5]",
      validation: {
        kind: "numeric",
        expected: -3,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.7 Critical points, maxima and minima: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The candidates $0,2,5$ give values $1,-3,6$.",
      solutionLatex: "-3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ],
      tags: [
        "C5",
        "C5.7",
        "computation",
        "C5.7-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002373",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000238",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.7-C: Choose the closed-interval optimization checklist.",
      promptLatex: "[a,b]",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002373-a",
          label: "A",
          bodyMarkdown:
            "Evaluate endpoints, points where $f'=0$, and points where $f$ is not differentiable."
        },
        {
          id: "00000007-0000-4000-8000-000000002373-b",
          label: "B",
          bodyMarkdown: "Evaluate only points where $f'=0$."
        },
        {
          id: "00000007-0000-4000-8000-000000002373-c",
          label: "C",
          bodyMarkdown: "Evaluate only the endpoints."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002373-a"]
      },
      hints: [
        "Use the C5 method from C5.7 Critical points, maxima and minima: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The theorem says global extrema on a closed interval occur at critical points.",
      solutionLatex: "\\text{endpoints, }f'=0,\\text{ and nondifferentiable points}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ],
      tags: [
        "C5",
        "C5.7",
        "computation",
        "C5.7-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000238",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C5.7-C: Fill the closed-interval optimization table.",
      promptLatex: "f(x)=x^2-4x+1,\\quad [0,5]",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000023891",
            promptMarkdown: "Interior critical point.",
            acceptedLatex: ["2"],
            hintMarkdown: "Solve $2x-4=0$."
          },
          {
            id: "00000012-0000-4000-8000-000000023892",
            promptMarkdown: "Candidate values.",
            acceptedLatex: ["1,-3,6", "1, -3, 6"],
            hintMarkdown: "Evaluate $f(0)$, $f(2)$, and $f(5)$."
          },
          {
            id: "00000012-0000-4000-8000-000000023893",
            promptMarkdown: "Maximum value.",
            acceptedLatex: ["6"],
            hintMarkdown: "Take the largest candidate value."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.7 Critical points, maxima and minima: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The minimum occurs at $x=2$ and the maximum occurs at $x=5$.",
      solutionLatex: "\\min=-3,\\quad \\max=6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ],
      tags: [
        "C5",
        "C5.7",
        "computation",
        "C5.7-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002375",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000238",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.7-C: Enter the global maximum value of $f(x)=x^2-4x+1$ on $[0,5]$.",
      promptLatex: "f(x)=x^2-4x+1,\\quad [0,5]",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.7 Critical points, maxima and minima: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The largest candidate value is $f(5)=6$.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ],
      tags: [
        "C5",
        "C5.7",
        "computation",
        "C5.7-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002381",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000239",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C5.8-A: If $f$ is strictly monotone on an interval, type what this implies about zeros on that interval.",
      promptLatex: "f'\\text{ has fixed sign}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{at most one zero}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.8 Counting zeros: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "A strictly monotone function cannot cross the axis twice on the same interval.",
      solutionLatex: "\\text{at most one zero}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-A"
        }
      ],
      tags: [
        "C5",
        "C5.8",
        "application",
        "C5.8-A",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002382",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000239",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C5.8-A: Enter the maximum number of zeros a strictly increasing function can have on one interval.",
      promptLatex: "f\\text{ strictly increasing}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.8 Counting zeros: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "Strict monotonicity allows at most one crossing.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-A"
        }
      ],
      tags: [
        "C5",
        "C5.8",
        "application",
        "C5.8-A",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002383",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000239",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C5.8-A: Choose the correct zero-counting strategy.",
      promptLatex: "f(x)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002383-a",
          label: "A",
          bodyMarkdown:
            "Use monotonicity for uniqueness and IVT sign changes for existence."
        },
        {
          id: "00000007-0000-4000-8000-000000002383-b",
          label: "B",
          bodyMarkdown: "Use IVT alone to prove uniqueness."
        },
        {
          id: "00000007-0000-4000-8000-000000002383-c",
          label: "C",
          bodyMarkdown: "Use derivative sign alone to prove existence."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002383-a"]
      },
      hints: [
        "Use the C5 method from C5.8 Counting zeros: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "IVT gives at least one root; monotonicity gives at most one root.",
      solutionLatex: "\\text{IVT plus monotonicity}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-A"
        }
      ],
      tags: [
        "C5",
        "C5.8",
        "application",
        "C5.8-A",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000240",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C5.8-C: If $f$ is strictly monotone on an interval, type what this implies about zeros on that interval.",
      promptLatex: "f'\\text{ has fixed sign}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{at most one zero}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.8 Counting zeros: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "A strictly monotone function cannot cross the axis twice on the same interval.",
      solutionLatex: "\\text{at most one zero}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ],
      tags: [
        "C5",
        "C5.8",
        "computation",
        "C5.8-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000240",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.8-C: Enter the maximum number of zeros a strictly increasing function can have on one interval.",
      promptLatex: "f\\text{ strictly increasing}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.8 Counting zeros: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "Strict monotonicity allows at most one crossing.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ],
      tags: [
        "C5",
        "C5.8",
        "computation",
        "C5.8-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000240",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.8-C: Choose the correct zero-counting strategy.",
      promptLatex: "f(x)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002393-a",
          label: "A",
          bodyMarkdown:
            "Use monotonicity for uniqueness and IVT sign changes for existence."
        },
        {
          id: "00000007-0000-4000-8000-000000002393-b",
          label: "B",
          bodyMarkdown: "Use IVT alone to prove uniqueness."
        },
        {
          id: "00000007-0000-4000-8000-000000002393-c",
          label: "C",
          bodyMarkdown: "Use derivative sign alone to prove existence."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002393-a"]
      },
      hints: [
        "Use the C5 method from C5.8 Counting zeros: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "IVT gives at least one root; monotonicity gives at most one root.",
      solutionLatex: "\\text{IVT plus monotonicity}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ],
      tags: [
        "C5",
        "C5.8",
        "computation",
        "C5.8-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002394",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000240",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C5.8-C: Fill the proof that there is exactly one zero on $[0,1]$.",
      promptLatex: "f(0)<0,\\ f(1)>0,\\ f'(x)>0\\text{ on }[0,1]",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024091",
            promptMarkdown: "IVT conclusion.",
            acceptedLatex: ["\\text{at least one zero}"],
            hintMarkdown: "Use the sign change and continuity."
          },
          {
            id: "00000012-0000-4000-8000-000000024092",
            promptMarkdown: "Monotonicity conclusion.",
            acceptedLatex: ["\\text{at most one zero}"],
            hintMarkdown: "Use $f'(x)>0$."
          },
          {
            id: "00000012-0000-4000-8000-000000024093",
            promptMarkdown: "Final conclusion.",
            acceptedLatex: ["\\text{exactly one zero}"],
            hintMarkdown: "Combine the previous two conclusions."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.8 Counting zeros: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "Existence and uniqueness together prove exactly one zero.",
      solutionLatex: "\\text{exactly one zero}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ],
      tags: [
        "C5",
        "C5.8",
        "computation",
        "C5.8-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002395",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000240",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.8-C: Type the two tools used for C5 zero-counting.",
      promptLatex: "f(x)=0",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{IVT plus monotonicity}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.8 Counting zeros: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "This is the standard C5.8 proof pattern.",
      solutionLatex: "\\text{IVT plus monotonicity}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ],
      tags: [
        "C5",
        "C5.8",
        "computation",
        "C5.8-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000241",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.9-D: Type the defining equation for an antiderivative.",
      promptLatex: "\\text{antiderivative}",
      validation: {
        kind: "latex",
        acceptedLatex: ["F'(x)=f(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.9 Antiderivatives: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "An antiderivative is a function whose derivative is the original function.",
      solutionLatex: "F'(x)=f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ],
      tags: [
        "C5",
        "C5.9",
        "definition",
        "C5.9-D",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000241",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.9-D: Enter $1$ if $F(x)=x^3$ is an antiderivative of $3x^2$, and $0$ otherwise.",
      promptLatex: "F(x)=x^3,\\quad f(x)=3x^2",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.9 Antiderivatives: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "Differentiating $x^3$ gives $3x^2$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ],
      tags: [
        "C5",
        "C5.9",
        "definition",
        "C5.9-D",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002403",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000241",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.9-D: Choose the correct antiderivative theorem.",
      promptLatex: "F'=G'=f",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002403-a",
          label: "A",
          bodyMarkdown:
            "On an interval, any two antiderivatives of the same continuous function differ by a constant."
        },
        {
          id: "00000007-0000-4000-8000-000000002403-b",
          label: "B",
          bodyMarkdown: "Any two antiderivatives must be identical."
        },
        {
          id: "00000007-0000-4000-8000-000000002403-c",
          label: "C",
          bodyMarkdown:
            "Any two antiderivatives can differ by any differentiable function."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002403-a"]
      },
      hints: [
        "Use the C5 method from C5.9 Antiderivatives: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The derivative of $G-F$ is zero, so $G-F$ is constant on the interval.",
      solutionLatex: "G(x)=F(x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ],
      tags: [
        "C5",
        "C5.9",
        "definition",
        "C5.9-D",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002404",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000241",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C5.9-D: Fill an antiderivative of $3x^2+2\\cos x$.",
      promptLatex: "3x^2+2\\cos x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024191",
            promptMarkdown: "Antiderivative of $3x^2$.",
            acceptedLatex: ["x^3"],
            hintMarkdown: "Differentiate $x^3$ to get $3x^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000024192",
            promptMarkdown: "Antiderivative of $2\\cos x$.",
            acceptedLatex: ["2\\sin x"],
            hintMarkdown: "Differentiate $\\sin x$ to get $\\cos x$."
          },
          {
            id: "00000012-0000-4000-8000-000000024193",
            promptMarkdown: "Constant term.",
            acceptedLatex: ["C", "+C"],
            hintMarkdown: "Every family of primitives includes an arbitrary constant."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.9 Antiderivatives: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "Differentiate the final expression to check it.",
      solutionLatex: "x^3+2\\sin x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ],
      tags: [
        "C5",
        "C5.9",
        "definition",
        "C5.9-D",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002405",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000241",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.9-D: Type a family of antiderivatives for $3x^2+2\\cos x$.",
      promptLatex: "3x^2+2\\cos x",
      validation: {
        kind: "latex",
        acceptedLatex: ["x^3+2\\sin x+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.9 Antiderivatives: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The derivative of $x^3+2\\sin x+C$ is $3x^2+2\\cos x$.",
      solutionLatex: "x^3+2\\sin x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ],
      tags: [
        "C5",
        "C5.9",
        "definition",
        "C5.9-D",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000242",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.9-H: Type the defining equation for an antiderivative.",
      promptLatex: "\\text{antiderivative}",
      validation: {
        kind: "latex",
        acceptedLatex: ["F'(x)=f(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.9 Antiderivatives: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "An antiderivative is a function whose derivative is the original function.",
      solutionLatex: "F'(x)=f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ],
      tags: ["C5", "C5.9", "theorem", "C5.9-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000242",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.9-H: Enter $1$ if $F(x)=x^3$ is an antiderivative of $3x^2$, and $0$ otherwise.",
      promptLatex: "F(x)=x^3,\\quad f(x)=3x^2",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.9 Antiderivatives: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "Differentiating $x^3$ gives $3x^2$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ],
      tags: ["C5", "C5.9", "theorem", "C5.9-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000242",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.9-H: Choose the correct antiderivative theorem.",
      promptLatex: "F'=G'=f",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002413-a",
          label: "A",
          bodyMarkdown:
            "On an interval, any two antiderivatives of the same continuous function differ by a constant."
        },
        {
          id: "00000007-0000-4000-8000-000000002413-b",
          label: "B",
          bodyMarkdown: "Any two antiderivatives must be identical."
        },
        {
          id: "00000007-0000-4000-8000-000000002413-c",
          label: "C",
          bodyMarkdown:
            "Any two antiderivatives can differ by any differentiable function."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002413-a"]
      },
      hints: [
        "Use the C5 method from C5.9 Antiderivatives: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The derivative of $G-F$ is zero, so $G-F$ is constant on the interval.",
      solutionLatex: "G(x)=F(x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ],
      tags: ["C5", "C5.9", "theorem", "C5.9-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002414",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000242",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C5.9-H: Fill an antiderivative of $3x^2+2\\cos x$.",
      promptLatex: "3x^2+2\\cos x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024291",
            promptMarkdown: "Antiderivative of $3x^2$.",
            acceptedLatex: ["x^3"],
            hintMarkdown: "Differentiate $x^3$ to get $3x^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000024292",
            promptMarkdown: "Antiderivative of $2\\cos x$.",
            acceptedLatex: ["2\\sin x"],
            hintMarkdown: "Differentiate $\\sin x$ to get $\\cos x$."
          },
          {
            id: "00000012-0000-4000-8000-000000024293",
            promptMarkdown: "Constant term.",
            acceptedLatex: ["C", "+C"],
            hintMarkdown: "Every family of primitives includes an arbitrary constant."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.9 Antiderivatives: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "Differentiate the final expression to check it.",
      solutionLatex: "x^3+2\\sin x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ],
      tags: ["C5", "C5.9", "theorem", "C5.9-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002415",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000242",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.9-H: Type a family of antiderivatives for $3x^2+2\\cos x$.",
      promptLatex: "3x^2+2\\cos x",
      validation: {
        kind: "latex",
        acceptedLatex: ["x^3+2\\sin x+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.9 Antiderivatives: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The derivative of $x^3+2\\sin x+C$ is $3x^2+2\\cos x$.",
      solutionLatex: "x^3+2\\sin x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ],
      tags: ["C5", "C5.9", "theorem", "C5.9-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000243",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.9-C: Type the defining equation for an antiderivative.",
      promptLatex: "\\text{antiderivative}",
      validation: {
        kind: "latex",
        acceptedLatex: ["F'(x)=f(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.9 Antiderivatives: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "An antiderivative is a function whose derivative is the original function.",
      solutionLatex: "F'(x)=f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ],
      tags: [
        "C5",
        "C5.9",
        "computation",
        "C5.9-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000243",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.9-C: Enter $1$ if $F(x)=x^3$ is an antiderivative of $3x^2$, and $0$ otherwise.",
      promptLatex: "F(x)=x^3,\\quad f(x)=3x^2",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.9 Antiderivatives: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "Differentiating $x^3$ gives $3x^2$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ],
      tags: [
        "C5",
        "C5.9",
        "computation",
        "C5.9-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002423",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000243",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.9-C: Choose the correct antiderivative theorem.",
      promptLatex: "F'=G'=f",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002423-a",
          label: "A",
          bodyMarkdown:
            "On an interval, any two antiderivatives of the same continuous function differ by a constant."
        },
        {
          id: "00000007-0000-4000-8000-000000002423-b",
          label: "B",
          bodyMarkdown: "Any two antiderivatives must be identical."
        },
        {
          id: "00000007-0000-4000-8000-000000002423-c",
          label: "C",
          bodyMarkdown:
            "Any two antiderivatives can differ by any differentiable function."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002423-a"]
      },
      hints: [
        "Use the C5 method from C5.9 Antiderivatives: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The derivative of $G-F$ is zero, so $G-F$ is constant on the interval.",
      solutionLatex: "G(x)=F(x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ],
      tags: [
        "C5",
        "C5.9",
        "computation",
        "C5.9-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002424",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000243",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C5.9-C: Fill an antiderivative of $3x^2+2\\cos x$.",
      promptLatex: "3x^2+2\\cos x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024391",
            promptMarkdown: "Antiderivative of $3x^2$.",
            acceptedLatex: ["x^3"],
            hintMarkdown: "Differentiate $x^3$ to get $3x^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000024392",
            promptMarkdown: "Antiderivative of $2\\cos x$.",
            acceptedLatex: ["2\\sin x"],
            hintMarkdown: "Differentiate $\\sin x$ to get $\\cos x$."
          },
          {
            id: "00000012-0000-4000-8000-000000024393",
            promptMarkdown: "Constant term.",
            acceptedLatex: ["C", "+C"],
            hintMarkdown: "Every family of primitives includes an arbitrary constant."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.9 Antiderivatives: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "Differentiate the final expression to check it.",
      solutionLatex: "x^3+2\\sin x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ],
      tags: [
        "C5",
        "C5.9",
        "computation",
        "C5.9-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002425",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000243",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.9-C: Type a family of antiderivatives for $3x^2+2\\cos x$.",
      promptLatex: "3x^2+2\\cos x",
      validation: {
        kind: "latex",
        acceptedLatex: ["x^3+2\\sin x+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.9 Antiderivatives: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The derivative of $x^3+2\\sin x+C$ is $3x^2+2\\cos x$.",
      solutionLatex: "x^3+2\\sin x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ],
      tags: [
        "C5",
        "C5.9",
        "computation",
        "C5.9-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000244",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C5.10-H: Type the compact L'Hopital conclusion after the hypotheses are checked.",
      promptLatex: "\\text{L'Hopital}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim\\frac{f}{g}=\\lim\\frac{f'}{g'}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.10 L'Hopital's rule: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The original quotient limit equals the derivative quotient limit only under the valid indeterminate-form hypotheses.",
      solutionLatex: "\\lim\\frac{f}{g}=\\lim\\frac{f'}{g'}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ],
      tags: ["C5", "C5.10", "theorem", "C5.10-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000244",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.10-H: Enter the value of $\\lim_{x\\to0}\\frac{e^x-1}{5x+x^2}$ as a decimal.",
      promptLatex: "\\lim_{x\\to0}\\frac{e^x-1}{5x+x^2}",
      validation: {
        kind: "numeric",
        expected: 0.2,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.10 L'Hopital's rule: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "L'Hopital gives $\\lim_{x\\to0}\\frac{e^x}{5+2x}=1/5$.",
      solutionLatex: "\\frac15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ],
      tags: ["C5", "C5.10", "theorem", "C5.10-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000244",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.10-H: Choose the valid L'Hopital habit.",
      promptLatex: "\\frac{f(x)}{g(x)}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002433-a",
          label: "A",
          bodyMarkdown:
            "First check the quotient is $0/0$ or infinity/infinity and that the derivative quotient limit exists."
        },
        {
          id: "00000007-0000-4000-8000-000000002433-b",
          label: "B",
          bodyMarkdown:
            "Differentiate numerator and denominator for every quotient limit."
        },
        {
          id: "00000007-0000-4000-8000-000000002433-c",
          label: "C",
          bodyMarkdown:
            "Apply the rule only when numerator and denominator are polynomials."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002433-a"]
      },
      hints: [
        "Use the C5 method from C5.10 L'Hopital's rule: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Misusing L'Hopital on a non-indeterminate quotient can change the answer.",
      solutionLatex: "\\text{check indeterminate form first}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ],
      tags: ["C5", "C5.10", "theorem", "C5.10-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000244",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C5.10-H: Fill the L'Hopital computation.",
      promptLatex: "\\lim_{x\\to0}\\frac{e^x-1}{5x+x^2}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024491",
            promptMarkdown: "Derivative of $e^x-1$.",
            acceptedLatex: ["e^x"],
            hintMarkdown: "Differentiate the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000024492",
            promptMarkdown: "Derivative of $5x+x^2$.",
            acceptedLatex: ["5+2x"],
            hintMarkdown: "Differentiate the denominator."
          },
          {
            id: "00000012-0000-4000-8000-000000024493",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac15", "1/5"],
            hintMarkdown: "Evaluate at $x=0$."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.10 L'Hopital's rule: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The derivative quotient is continuous at $0$.",
      solutionLatex: "\\frac15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ],
      tags: ["C5", "C5.10", "theorem", "C5.10-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000244",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.10-H: Evaluate $\\lim_{x\\to1}\\frac{\\ln x}{1-x}$.",
      promptLatex: "\\lim_{x\\to1}\\frac{\\ln x}{1-x}",
      validation: {
        kind: "latex",
        acceptedLatex: ["-1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.10 L'Hopital's rule: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The form is $0/0$ and L'Hopital gives $\\lim_{x\\to1}\\frac{1/x}{-1}=-1$.",
      solutionLatex: "-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ],
      tags: ["C5", "C5.10", "theorem", "C5.10-H", "exam-style", "authored-c5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000245",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C5.10-C: Type the compact L'Hopital conclusion after the hypotheses are checked.",
      promptLatex: "\\text{L'Hopital}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\lim\\frac{f}{g}=\\lim\\frac{f'}{g'}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.10 L'Hopital's rule: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The original quotient limit equals the derivative quotient limit only under the valid indeterminate-form hypotheses.",
      solutionLatex: "\\lim\\frac{f}{g}=\\lim\\frac{f'}{g'}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ],
      tags: [
        "C5",
        "C5.10",
        "computation",
        "C5.10-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000245",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.10-C: Enter the value of $\\lim_{x\\to0}\\frac{e^x-1}{5x+x^2}$ as a decimal.",
      promptLatex: "\\lim_{x\\to0}\\frac{e^x-1}{5x+x^2}",
      validation: {
        kind: "numeric",
        expected: 0.2,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.10 L'Hopital's rule: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "L'Hopital gives $\\lim_{x\\to0}\\frac{e^x}{5+2x}=1/5$.",
      solutionLatex: "\\frac15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ],
      tags: [
        "C5",
        "C5.10",
        "computation",
        "C5.10-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000245",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.10-C: Choose the valid L'Hopital habit.",
      promptLatex: "\\frac{f(x)}{g(x)}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002443-a",
          label: "A",
          bodyMarkdown:
            "First check the quotient is $0/0$ or infinity/infinity and that the derivative quotient limit exists."
        },
        {
          id: "00000007-0000-4000-8000-000000002443-b",
          label: "B",
          bodyMarkdown:
            "Differentiate numerator and denominator for every quotient limit."
        },
        {
          id: "00000007-0000-4000-8000-000000002443-c",
          label: "C",
          bodyMarkdown:
            "Apply the rule only when numerator and denominator are polynomials."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002443-a"]
      },
      hints: [
        "Use the C5 method from C5.10 L'Hopital's rule: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Misusing L'Hopital on a non-indeterminate quotient can change the answer.",
      solutionLatex: "\\text{check indeterminate form first}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ],
      tags: [
        "C5",
        "C5.10",
        "computation",
        "C5.10-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000245",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C5.10-C: Fill the L'Hopital computation.",
      promptLatex: "\\lim_{x\\to0}\\frac{e^x-1}{5x+x^2}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024591",
            promptMarkdown: "Derivative of $e^x-1$.",
            acceptedLatex: ["e^x"],
            hintMarkdown: "Differentiate the numerator."
          },
          {
            id: "00000012-0000-4000-8000-000000024592",
            promptMarkdown: "Derivative of $5x+x^2$.",
            acceptedLatex: ["5+2x"],
            hintMarkdown: "Differentiate the denominator."
          },
          {
            id: "00000012-0000-4000-8000-000000024593",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["\\frac15", "1/5"],
            hintMarkdown: "Evaluate at $x=0$."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.10 L'Hopital's rule: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The derivative quotient is continuous at $0$.",
      solutionLatex: "\\frac15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ],
      tags: [
        "C5",
        "C5.10",
        "computation",
        "C5.10-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000245",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.10-C: Evaluate $\\lim_{x\\to1}\\frac{\\ln x}{1-x}$.",
      promptLatex: "\\lim_{x\\to1}\\frac{\\ln x}{1-x}",
      validation: {
        kind: "latex",
        acceptedLatex: ["-1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.10 L'Hopital's rule: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "The form is $0/0$ and L'Hopital gives $\\lim_{x\\to1}\\frac{1/x}{-1}=-1$.",
      solutionLatex: "-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ],
      tags: [
        "C5",
        "C5.10",
        "computation",
        "C5.10-C",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000246",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C5.P-Q: Type the C5 theorem-use checklist.",
      promptLatex: "C5\\text{ checklist}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\text{hypotheses}\\to\\text{derivative}\\to\\text{conclusion}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.P Problems for Chapter 5: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Most C5 mistakes come from using a correct theorem before checking its hypotheses.",
      solutionLatex: "\\text{hypotheses}\\to\\text{derivative}\\to\\text{conclusion}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ],
      tags: [
        "C5",
        "C5.P",
        "computation",
        "C5.P-Q",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000246",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C5.P-Q: As a quick C5 review, enter the MVT point for $f(x)=x^2$ on $[1,3]$.",
      promptLatex: "f(x)=x^2,\\quad [1,3]",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the C5 method from C5.P Problems for Chapter 5: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "The secant slope is $4$ and $2c=4$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ],
      tags: [
        "C5",
        "C5.P",
        "computation",
        "C5.P-Q",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000246",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C5.P-Q: Choose the safest Chapter 5 exam habit.",
      promptLatex: "\\text{C5 exam method}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002453-a",
          label: "A",
          bodyMarkdown:
            "Select the theorem by the target conclusion, then verify the conditions before computing."
        },
        {
          id: "00000007-0000-4000-8000-000000002453-b",
          label: "B",
          bodyMarkdown:
            "Start differentiating immediately and choose a theorem afterward."
        },
        {
          id: "00000007-0000-4000-8000-000000002453-c",
          label: "C",
          bodyMarkdown: "Use L'Hopital for every limit in Chapter 5."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002453-a"]
      },
      hints: [
        "Use the C5 method from C5.P Problems for Chapter 5: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown: "C5 blends theorem hypotheses with derivative computations.",
      solutionLatex: "\\text{check conditions first}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ],
      tags: [
        "C5",
        "C5.P",
        "computation",
        "C5.P-Q",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000246",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C5.P-Q: Fill the general C5 proof/computation order.",
      promptLatex: "\\text{C5 method}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024691",
            promptMarkdown: "First step.",
            acceptedLatex: ["\\text{check hypotheses}"],
            hintMarkdown:
              "Continuity, differentiability, interval, or indeterminate-form conditions come first."
          },
          {
            id: "00000012-0000-4000-8000-000000024692",
            promptMarkdown: "Second step.",
            acceptedLatex: ["\\text{differentiate}"],
            hintMarkdown: "Most C5 tools use derivative information."
          },
          {
            id: "00000012-0000-4000-8000-000000024693",
            promptMarkdown: "Final step.",
            acceptedLatex: ["\\text{state conclusion}"],
            hintMarkdown: "Finish with the theorem's exact conclusion."
          }
        ]
      },
      hints: [
        "Use the C5 method from C5.P Problems for Chapter 5: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "This pattern covers MVT, monotonicity, extrema, zero counts, antiderivatives, and L'Hopital.",
      solutionLatex:
        "\\text{check hypotheses}\\to\\text{differentiate}\\to\\text{state conclusion}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ],
      tags: [
        "C5",
        "C5.P",
        "computation",
        "C5.P-Q",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000246",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C5.P-Q: Type the short warning that prevents most C5 theorem errors.",
      promptLatex: "\\text{common C5 trap}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{check hypotheses first}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the C5 method from C5.P Problems for Chapter 5: check the theorem hypotheses before using derivative information.",
        "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
      ],
      solutionMarkdown:
        "Correct derivative work is not enough if the theorem conditions fail.",
      solutionLatex: "\\text{check hypotheses first}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ],
      tags: [
        "C5",
        "C5.P",
        "computation",
        "C5.P-Q",
        "exam-style",
        "authored-c5-practice"
      ],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000010",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C5",
      topicId: "00000002-0000-4000-8000-000000000012",
      title: "C5 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000002221",
        "00000007-0000-4000-8000-000000002222",
        "00000007-0000-4000-8000-000000002223",
        "00000007-0000-4000-8000-000000002224",
        "00000007-0000-4000-8000-000000002225",
        "00000007-0000-4000-8000-000000002231"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5",
          note: "C5"
        }
      ],
      tags: ["C5", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C5",
      topicId: "00000002-0000-4000-8000-000000000012",
      widgetKey: "mvt-optimization",
      title: "C5: MVT and Optimisation Explorer",
      promptMarkdown:
        "Use the mvt and optimisation explorer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5",
          note: "C5"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C5",
      topicId: "00000002-0000-4000-8000-000000000012",
      widgetKey: "related-rates",
      title: "C5: Related Rates Scenario",
      promptMarkdown:
        "Use the related rates scenario to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5",
          note: "C5"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C5",
      topicId: "00000002-0000-4000-8000-000000000012",
      widgetKey: "function-inequality-refresher",
      title: "C5: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5",
          note: "C5"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000046",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C5",
      topicId: "00000002-0000-4000-8000-000000000012",
      widgetKey: "secant-tangent",
      title: "C5: Secant to Tangent Explorer",
      promptMarkdown:
        "Use the secant to tangent explorer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5",
          note: "C5"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000047",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C5",
      topicId: "00000002-0000-4000-8000-000000000012",
      widgetKey: "limit-explorer",
      title: "C5: Limit Explorer",
      promptMarkdown:
        "Use the limit explorer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5",
          note: "C5"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000002221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002221",
      title: "C5.1-H C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002222",
      title: "C5.1-H C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002223",
      title: "C5.1-H C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002224",
      title: "C5.1-H C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002225",
      title: "C5.1-H C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002231",
      title: "C5.1-C C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002232",
      title: "C5.1-C C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002233",
      title: "C5.1-C C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002234",
      title: "C5.1-C C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002235",
      title: "C5.1-C C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002241",
      title: "C5.2-P C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002242",
      title: "C5.2-P C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002243",
      title: "C5.2-P C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002251",
      title: "C5.2-H C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002252",
      title: "C5.2-H C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002253",
      title: "C5.2-H C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002261",
      title: "C5.3-A C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002262",
      title: "C5.3-A C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002263",
      title: "C5.3-A C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002271",
      title: "C5.3-C C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002272",
      title: "C5.3-C C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002273",
      title: "C5.3-C C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002274",
      title: "C5.3-C C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002275",
      title: "C5.3-C C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002281",
      title: "C5.4-A C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002282",
      title: "C5.4-A C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002283",
      title: "C5.4-A C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002291",
      title: "C5.4-C C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002292",
      title: "C5.4-C C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002293",
      title: "C5.4-C C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002294",
      title: "C5.4-C C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002295",
      title: "C5.4-C C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002301",
      title: "C5.5-H C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002302",
      title: "C5.5-H C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002303",
      title: "C5.5-H C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002304",
      title: "C5.5-H C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002305",
      title: "C5.5-H C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002311",
      title: "C5.5-C C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002312",
      title: "C5.5-C C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002313",
      title: "C5.5-C C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002314",
      title: "C5.5-C C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002315",
      title: "C5.5-C C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002321",
      title: "C5.6-D C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002322",
      title: "C5.6-D C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002323",
      title: "C5.6-D C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002324",
      title: "C5.6-D C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002325",
      title: "C5.6-D C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002331",
      title: "C5.6-H C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002332",
      title: "C5.6-H C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002333",
      title: "C5.6-H C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002334",
      title: "C5.6-H C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002335",
      title: "C5.6-H C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002341",
      title: "C5.6-C C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002342",
      title: "C5.6-C C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002343",
      title: "C5.6-C C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002344",
      title: "C5.6-C C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002345",
      title: "C5.6-C C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002351",
      title: "C5.7-D C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002352",
      title: "C5.7-D C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002353",
      title: "C5.7-D C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002354",
      title: "C5.7-D C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002355",
      title: "C5.7-D C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002361",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002361",
      title: "C5.7-H C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002362",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002362",
      title: "C5.7-H C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002363",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002363",
      title: "C5.7-H C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002364",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002364",
      title: "C5.7-H C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002365",
      title: "C5.7-H C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002371",
      title: "C5.7-C C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002372",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002372",
      title: "C5.7-C C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002373",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002373",
      title: "C5.7-C C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002374",
      title: "C5.7-C C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002375",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002375",
      title: "C5.7-C C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002381",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002381",
      title: "C5.8-A C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002382",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002382",
      title: "C5.8-A C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002383",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002383",
      title: "C5.8-A C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002391",
      title: "C5.8-C C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002392",
      title: "C5.8-C C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002393",
      title: "C5.8-C C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002394",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002394",
      title: "C5.8-C C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002395",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002395",
      title: "C5.8-C C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002401",
      title: "C5.9-D C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002402",
      title: "C5.9-D C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002403",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002403",
      title: "C5.9-D C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002404",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002404",
      title: "C5.9-D C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002405",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002405",
      title: "C5.9-D C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002411",
      title: "C5.9-H C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002412",
      title: "C5.9-H C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002413",
      title: "C5.9-H C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002414",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002414",
      title: "C5.9-H C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002415",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002415",
      title: "C5.9-H C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002421",
      title: "C5.9-C C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002422",
      title: "C5.9-C C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002423",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002423",
      title: "C5.9-C C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002424",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002424",
      title: "C5.9-C C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002425",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002425",
      title: "C5.9-C C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002431",
      title: "C5.10-H C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002432",
      title: "C5.10-H C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002433",
      title: "C5.10-H C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002434",
      title: "C5.10-H C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002435",
      title: "C5.10-H C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002441",
      title: "C5.10-C C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002442",
      title: "C5.10-C C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002443",
      title: "C5.10-C C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002444",
      title: "C5.10-C C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002445",
      title: "C5.10-C C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002451",
      title: "C5.P-Q C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002452",
      title: "C5.P-Q C5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002453",
      title: "C5.P-Q C5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002454",
      title: "C5.P-Q C5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002455",
      title: "C5.P-Q C5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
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
    key: "c5-boss",
    title: "C5 Boss Fight: Mean Value Theorem and Applications",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000012",
    questionIds: [
      "00000007-0000-4000-8000-000000002221",
      "00000007-0000-4000-8000-000000002222",
      "00000007-0000-4000-8000-000000002223",
      "00000007-0000-4000-8000-000000002225",
      "00000007-0000-4000-8000-000000002231",
      "00000007-0000-4000-8000-000000002232",
      "00000007-0000-4000-8000-000000002233",
      "00000007-0000-4000-8000-000000002235",
      "00000007-0000-4000-8000-000000002241",
      "00000007-0000-4000-8000-000000002242"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000013"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C5",
        note: "C5"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C5.1-H#223",
      code: "C5.1-H",
      chapterCode: "C5",
      sectionCode: "C5.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002221",
        "00000007-0000-4000-8000-000000002222",
        "00000007-0000-4000-8000-000000002223",
        "00000007-0000-4000-8000-000000002224",
        "00000007-0000-4000-8000-000000002225"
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
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002221",
        "00000007-0000-4000-8000-000000002222",
        "00000007-0000-4000-8000-000000002223",
        "00000007-0000-4000-8000-000000002225"
      ]
    },
    {
      leafKey: "C5.1-C#224",
      code: "C5.1-C",
      chapterCode: "C5",
      sectionCode: "C5.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002231",
        "00000007-0000-4000-8000-000000002232",
        "00000007-0000-4000-8000-000000002233",
        "00000007-0000-4000-8000-000000002234",
        "00000007-0000-4000-8000-000000002235"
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
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002231",
        "00000007-0000-4000-8000-000000002232",
        "00000007-0000-4000-8000-000000002233",
        "00000007-0000-4000-8000-000000002235"
      ]
    },
    {
      leafKey: "C5.2-P#225",
      code: "C5.2-P",
      chapterCode: "C5",
      sectionCode: "C5.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002241",
        "00000007-0000-4000-8000-000000002242",
        "00000007-0000-4000-8000-000000002243"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002241",
        "00000007-0000-4000-8000-000000002242",
        "00000007-0000-4000-8000-000000002243"
      ]
    },
    {
      leafKey: "C5.2-H#226",
      code: "C5.2-H",
      chapterCode: "C5",
      sectionCode: "C5.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002251",
        "00000007-0000-4000-8000-000000002252",
        "00000007-0000-4000-8000-000000002253"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "mvt-optimization",
      authoredOverlay: true,
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002251",
        "00000007-0000-4000-8000-000000002252",
        "00000007-0000-4000-8000-000000002253"
      ]
    },
    {
      leafKey: "C5.3-A#227",
      code: "C5.3-A",
      chapterCode: "C5",
      sectionCode: "C5.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002261",
        "00000007-0000-4000-8000-000000002262",
        "00000007-0000-4000-8000-000000002263"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002261",
        "00000007-0000-4000-8000-000000002262",
        "00000007-0000-4000-8000-000000002263"
      ]
    },
    {
      leafKey: "C5.3-C#228",
      code: "C5.3-C",
      chapterCode: "C5",
      sectionCode: "C5.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002271",
        "00000007-0000-4000-8000-000000002272",
        "00000007-0000-4000-8000-000000002273",
        "00000007-0000-4000-8000-000000002274",
        "00000007-0000-4000-8000-000000002275"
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
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002271",
        "00000007-0000-4000-8000-000000002272",
        "00000007-0000-4000-8000-000000002273",
        "00000007-0000-4000-8000-000000002275"
      ]
    },
    {
      leafKey: "C5.4-A#229",
      code: "C5.4-A",
      chapterCode: "C5",
      sectionCode: "C5.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002281",
        "00000007-0000-4000-8000-000000002282",
        "00000007-0000-4000-8000-000000002283"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "secant-tangent",
      authoredOverlay: true,
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002281",
        "00000007-0000-4000-8000-000000002282",
        "00000007-0000-4000-8000-000000002283"
      ]
    },
    {
      leafKey: "C5.4-C#230",
      code: "C5.4-C",
      chapterCode: "C5",
      sectionCode: "C5.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002291",
        "00000007-0000-4000-8000-000000002292",
        "00000007-0000-4000-8000-000000002293",
        "00000007-0000-4000-8000-000000002294",
        "00000007-0000-4000-8000-000000002295"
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
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002291",
        "00000007-0000-4000-8000-000000002292",
        "00000007-0000-4000-8000-000000002293",
        "00000007-0000-4000-8000-000000002295"
      ]
    },
    {
      leafKey: "C5.5-H#231",
      code: "C5.5-H",
      chapterCode: "C5",
      sectionCode: "C5.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002301",
        "00000007-0000-4000-8000-000000002302",
        "00000007-0000-4000-8000-000000002303",
        "00000007-0000-4000-8000-000000002304",
        "00000007-0000-4000-8000-000000002305"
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
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002301",
        "00000007-0000-4000-8000-000000002302",
        "00000007-0000-4000-8000-000000002303",
        "00000007-0000-4000-8000-000000002305"
      ]
    },
    {
      leafKey: "C5.5-C#232",
      code: "C5.5-C",
      chapterCode: "C5",
      sectionCode: "C5.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002311",
        "00000007-0000-4000-8000-000000002312",
        "00000007-0000-4000-8000-000000002313",
        "00000007-0000-4000-8000-000000002314",
        "00000007-0000-4000-8000-000000002315"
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
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002311",
        "00000007-0000-4000-8000-000000002312",
        "00000007-0000-4000-8000-000000002313",
        "00000007-0000-4000-8000-000000002315"
      ]
    },
    {
      leafKey: "C5.6-D#233",
      code: "C5.6-D",
      chapterCode: "C5",
      sectionCode: "C5.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002321",
        "00000007-0000-4000-8000-000000002322",
        "00000007-0000-4000-8000-000000002323",
        "00000007-0000-4000-8000-000000002324",
        "00000007-0000-4000-8000-000000002325"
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
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002321",
        "00000007-0000-4000-8000-000000002322",
        "00000007-0000-4000-8000-000000002323",
        "00000007-0000-4000-8000-000000002325"
      ]
    },
    {
      leafKey: "C5.6-H#234",
      code: "C5.6-H",
      chapterCode: "C5",
      sectionCode: "C5.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002331",
        "00000007-0000-4000-8000-000000002332",
        "00000007-0000-4000-8000-000000002333",
        "00000007-0000-4000-8000-000000002334",
        "00000007-0000-4000-8000-000000002335"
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
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002331",
        "00000007-0000-4000-8000-000000002332",
        "00000007-0000-4000-8000-000000002333",
        "00000007-0000-4000-8000-000000002335"
      ]
    },
    {
      leafKey: "C5.6-C#235",
      code: "C5.6-C",
      chapterCode: "C5",
      sectionCode: "C5.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002341",
        "00000007-0000-4000-8000-000000002342",
        "00000007-0000-4000-8000-000000002343",
        "00000007-0000-4000-8000-000000002344",
        "00000007-0000-4000-8000-000000002345"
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
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002341",
        "00000007-0000-4000-8000-000000002342",
        "00000007-0000-4000-8000-000000002343",
        "00000007-0000-4000-8000-000000002345"
      ]
    },
    {
      leafKey: "C5.7-D#236",
      code: "C5.7-D",
      chapterCode: "C5",
      sectionCode: "C5.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002351",
        "00000007-0000-4000-8000-000000002352",
        "00000007-0000-4000-8000-000000002353",
        "00000007-0000-4000-8000-000000002354",
        "00000007-0000-4000-8000-000000002355"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "mvt-optimization",
      authoredOverlay: true,
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002351",
        "00000007-0000-4000-8000-000000002352",
        "00000007-0000-4000-8000-000000002353",
        "00000007-0000-4000-8000-000000002355"
      ]
    },
    {
      leafKey: "C5.7-H#237",
      code: "C5.7-H",
      chapterCode: "C5",
      sectionCode: "C5.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002361",
        "00000007-0000-4000-8000-000000002362",
        "00000007-0000-4000-8000-000000002363",
        "00000007-0000-4000-8000-000000002364",
        "00000007-0000-4000-8000-000000002365"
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
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002361",
        "00000007-0000-4000-8000-000000002362",
        "00000007-0000-4000-8000-000000002363",
        "00000007-0000-4000-8000-000000002365"
      ]
    },
    {
      leafKey: "C5.7-C#238",
      code: "C5.7-C",
      chapterCode: "C5",
      sectionCode: "C5.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002371",
        "00000007-0000-4000-8000-000000002372",
        "00000007-0000-4000-8000-000000002373",
        "00000007-0000-4000-8000-000000002374",
        "00000007-0000-4000-8000-000000002375"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "mvt-optimization",
      authoredOverlay: true,
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002371",
        "00000007-0000-4000-8000-000000002372",
        "00000007-0000-4000-8000-000000002373",
        "00000007-0000-4000-8000-000000002375"
      ]
    },
    {
      leafKey: "C5.8-A#239",
      code: "C5.8-A",
      chapterCode: "C5",
      sectionCode: "C5.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002381",
        "00000007-0000-4000-8000-000000002382",
        "00000007-0000-4000-8000-000000002383"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "secant-tangent",
      authoredOverlay: true,
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002381",
        "00000007-0000-4000-8000-000000002382",
        "00000007-0000-4000-8000-000000002383"
      ]
    },
    {
      leafKey: "C5.8-C#240",
      code: "C5.8-C",
      chapterCode: "C5",
      sectionCode: "C5.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002391",
        "00000007-0000-4000-8000-000000002392",
        "00000007-0000-4000-8000-000000002393",
        "00000007-0000-4000-8000-000000002394",
        "00000007-0000-4000-8000-000000002395"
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
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002391",
        "00000007-0000-4000-8000-000000002392",
        "00000007-0000-4000-8000-000000002393",
        "00000007-0000-4000-8000-000000002395"
      ]
    },
    {
      leafKey: "C5.9-D#241",
      code: "C5.9-D",
      chapterCode: "C5",
      sectionCode: "C5.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002401",
        "00000007-0000-4000-8000-000000002402",
        "00000007-0000-4000-8000-000000002403",
        "00000007-0000-4000-8000-000000002404",
        "00000007-0000-4000-8000-000000002405"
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
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002401",
        "00000007-0000-4000-8000-000000002402",
        "00000007-0000-4000-8000-000000002403",
        "00000007-0000-4000-8000-000000002405"
      ]
    },
    {
      leafKey: "C5.9-H#242",
      code: "C5.9-H",
      chapterCode: "C5",
      sectionCode: "C5.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002411",
        "00000007-0000-4000-8000-000000002412",
        "00000007-0000-4000-8000-000000002413",
        "00000007-0000-4000-8000-000000002414",
        "00000007-0000-4000-8000-000000002415"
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
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002411",
        "00000007-0000-4000-8000-000000002412",
        "00000007-0000-4000-8000-000000002413",
        "00000007-0000-4000-8000-000000002415"
      ]
    },
    {
      leafKey: "C5.9-C#243",
      code: "C5.9-C",
      chapterCode: "C5",
      sectionCode: "C5.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002421",
        "00000007-0000-4000-8000-000000002422",
        "00000007-0000-4000-8000-000000002423",
        "00000007-0000-4000-8000-000000002424",
        "00000007-0000-4000-8000-000000002425"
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
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002421",
        "00000007-0000-4000-8000-000000002422",
        "00000007-0000-4000-8000-000000002423",
        "00000007-0000-4000-8000-000000002425"
      ]
    },
    {
      leafKey: "C5.10-H#244",
      code: "C5.10-H",
      chapterCode: "C5",
      sectionCode: "C5.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002431",
        "00000007-0000-4000-8000-000000002432",
        "00000007-0000-4000-8000-000000002433",
        "00000007-0000-4000-8000-000000002434",
        "00000007-0000-4000-8000-000000002435"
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
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002431",
        "00000007-0000-4000-8000-000000002432",
        "00000007-0000-4000-8000-000000002433",
        "00000007-0000-4000-8000-000000002435"
      ]
    },
    {
      leafKey: "C5.10-C#245",
      code: "C5.10-C",
      chapterCode: "C5",
      sectionCode: "C5.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002441",
        "00000007-0000-4000-8000-000000002442",
        "00000007-0000-4000-8000-000000002443",
        "00000007-0000-4000-8000-000000002444",
        "00000007-0000-4000-8000-000000002445"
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
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002441",
        "00000007-0000-4000-8000-000000002442",
        "00000007-0000-4000-8000-000000002443",
        "00000007-0000-4000-8000-000000002445"
      ]
    },
    {
      leafKey: "C5.P-Q#246",
      code: "C5.P-Q",
      chapterCode: "C5",
      sectionCode: "C5.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002451",
        "00000007-0000-4000-8000-000000002452",
        "00000007-0000-4000-8000-000000002453",
        "00000007-0000-4000-8000-000000002454",
        "00000007-0000-4000-8000-000000002455"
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
      authoredReview: "C5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002451",
        "00000007-0000-4000-8000-000000002452",
        "00000007-0000-4000-8000-000000002453",
        "00000007-0000-4000-8000-000000002455"
      ]
    }
  ]
};
