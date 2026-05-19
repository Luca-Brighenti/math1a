import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000018",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "R1",
    strand: "revision",
    title: "Prerequisite algebra and calculus revision",
    order: 18,
    topicIds: ["00000002-0000-4000-8000-000000000018"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "R1",
        note: "R1"
      }
    ],
    summary: "Full-course study track for Prerequisite algebra and calculus revision."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000018",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "R1",
    strand: "revision",
    course: "shared",
    title: "Prerequisite algebra and calculus revision",
    summary:
      "sketch regions, solve polynomial/rational/absolute inequalities. exact values, compound/double-angle formulae, amplitude/period, single-sine form. domain/range, graph sketching, split functions, tangent identity.",
    order: 18,
    prerequisiteTopicIds: [],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000344",
      "00000003-0000-4000-8000-000000000345",
      "00000003-0000-4000-8000-000000000346",
      "00000003-0000-4000-8000-000000000347",
      "00000003-0000-4000-8000-000000000348",
      "00000003-0000-4000-8000-000000000349",
      "00000003-0000-4000-8000-000000000350",
      "00000003-0000-4000-8000-000000000351",
      "00000003-0000-4000-8000-000000000352",
      "00000003-0000-4000-8000-000000000353",
      "00000003-0000-4000-8000-000000000354",
      "00000003-0000-4000-8000-000000000355",
      "00000003-0000-4000-8000-000000000356",
      "00000003-0000-4000-8000-000000000357"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "R1",
        note: "R1"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R1-Q",
      title:
        "Inequalities and absolute values: sketch regions, solve polynomial/rational/absolute inequalities",
      order: 344,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003434",
        "00000007-0000-4000-8000-000000003435"
      ],
      lessonMarkdown:
        "What this means:\nThe revision sheet starts with graphing regions and solving polynomial, rational, and absolute-value inequalities. Use sign charts for factored polynomial/rational expressions, remember to exclude zeros of denominators, and split absolute-value inequalities into distance statements or cases. For sketching regions, draw every boundary first and then test one point.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R2-Q",
      title:
        "Trigonometry: exact values, compound/double-angle formulae, amplitude/period, single-sine form",
      order: 345,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003441",
        "00000007-0000-4000-8000-000000003442",
        "00000007-0000-4000-8000-000000003443",
        "00000007-0000-4000-8000-000000003444",
        "00000007-0000-4000-8000-000000003445"
      ],
      lessonMarkdown:
        "What this means:\nThe trigonometry revision covers exact values, compound-angle formulae, double-angle formulae, amplitude and period, and rewriting $a\\sin x+b\\cos x$ as a single sine function. Keep exact triangles visible: if $\\sin A=3/5$ and $A$ is acute, then $\\cos A=4/5$.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000346",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R3-Q",
      title:
        "Functions: domain/range, graph sketching, split functions, tangent identity",
      order: 346,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003451",
        "00000007-0000-4000-8000-000000003452",
        "00000007-0000-4000-8000-000000003453",
        "00000007-0000-4000-8000-000000003454",
        "00000007-0000-4000-8000-000000003455"
      ],
      lessonMarkdown:
        "What this means:\nThe functions revision asks for domains, ranges, sketches, even/odd extensions, compositions, products, quotients, and explicit formulae. Work from restrictions first: square roots need non-negative radicands, denominators cannot vanish, and trig functions bring their own excluded points.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000347",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R4-Q",
      title:
        "Limits of rational functions: evaluate finite and infinite rational limits",
      order: 347,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003461",
        "00000007-0000-4000-8000-000000003462",
        "00000007-0000-4000-8000-000000003463",
        "00000007-0000-4000-8000-000000003464",
        "00000007-0000-4000-8000-000000003465"
      ],
      lessonMarkdown:
        "What this means:\nFor rational limits, try direct substitution first. If it gives $0/0$, factor and cancel only common factors, while remembering the original function may still have a hole. For limits at infinity, compare leading powers and leading coefficients.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000348",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R5-Q",
      title:
        "Simple differentiation: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions",
      order: 348,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003471",
        "00000007-0000-4000-8000-000000003472",
        "00000007-0000-4000-8000-000000003473",
        "00000007-0000-4000-8000-000000003474",
        "00000007-0000-4000-8000-000000003475"
      ],
      lessonMarkdown:
        "What this means:\nThe differentiation revision mixes power, chain, product, quotient, trig, exponential, and logarithmic derivatives. Classify the expression before differentiating. Products such as $x\\cos2x$ need the product rule; composites such as $\\cos(x^3)$ need the chain rule.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000349",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R6-Q",
      title: "Tangents and normals: compute tangent/normal equations from derivatives",
      order: 349,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003481",
        "00000007-0000-4000-8000-000000003482",
        "00000007-0000-4000-8000-000000003483",
        "00000007-0000-4000-8000-000000003484",
        "00000007-0000-4000-8000-000000003485"
      ],
      lessonMarkdown:
        "What this means:\nTangent and normal questions require a point and a slope. Differentiate to find the tangent slope, then use point-slope form. The normal slope is the negative reciprocal of the tangent slope, unless the tangent is horizontal or vertical.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000350",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R7-Q",
      title: "Stationary points: locate and classify stationary points",
      order: 350,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003491",
        "00000007-0000-4000-8000-000000003492",
        "00000007-0000-4000-8000-000000003493",
        "00000007-0000-4000-8000-000000003494",
        "00000007-0000-4000-8000-000000003495"
      ],
      lessonMarkdown:
        "What this means:\nStationary-point revision focuses on locating $f'(x)=0$ and classifying by sign changes or second-derivative information. A derivative that changes from positive to negative gives a local maximum; negative to positive gives a local minimum; no sign change often indicates a stationary point of inflection.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R8-Q",
      title: "Integration: basic antiderivatives and definite integrals",
      order: 351,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003501",
        "00000007-0000-4000-8000-000000003502",
        "00000007-0000-4000-8000-000000003503",
        "00000007-0000-4000-8000-000000003504",
        "00000007-0000-4000-8000-000000003505"
      ],
      lessonMarkdown:
        "What this means:\nThe integration revision covers basic antiderivatives, definite integrals, and recovering a function from its derivative plus one point. Always differentiate an indefinite-integral answer to check it. For a recovery problem, integrate first, then use the point to determine $C$.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R9-Q",
      title: "Integration by substitution: choose substitutions and evaluate",
      order: 352,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003511",
        "00000007-0000-4000-8000-000000003512",
        "00000007-0000-4000-8000-000000003513",
        "00000007-0000-4000-8000-000000003514",
        "00000007-0000-4000-8000-000000003515"
      ],
      lessonMarkdown:
        "What this means:\nThe substitution revision asks you to choose a suggested $u$, rewrite the differential, and either substitute back for indefinite integrals or change limits for definite integrals. The common trap is leaving a spare factor of $x$ or mixing $x$-limits with a $u$-integral.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R10-Q",
      title: "Area and volume: areas under/between curves and volumes where included",
      order: 353,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003521",
        "00000007-0000-4000-8000-000000003522",
        "00000007-0000-4000-8000-000000003523",
        "00000007-0000-4000-8000-000000003524",
        "00000007-0000-4000-8000-000000003525"
      ],
      lessonMarkdown:
        "What this means:\nArea questions ask for geometric area, so split at zeros or use $|f|$ when necessary. Volume about the $x$-axis uses the disc formula\n\n$$V=\\pi\\int_a^b f(x)^2\\,dx.$$\n\nCheck whether the curve crosses the axis before using a signed integral as an area.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R11-Q",
      title: "Logarithms: simplify and solve logarithmic expressions/equations",
      order: 354,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003531",
        "00000007-0000-4000-8000-000000003532",
        "00000007-0000-4000-8000-000000003533",
        "00000007-0000-4000-8000-000000003534",
        "00000007-0000-4000-8000-000000003535"
      ],
      lessonMarkdown:
        "What this means:\nThe logarithms revision asks for simplification and solving. Use product, quotient, and power laws, then convert exponential equations to a single base where possible. For $\\ln x=3\\ln2+2\\ln3$, combine the right side as $\\ln(2^3 3^2)$.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R12-Q",
      title: "Remainder theorem: use polynomial division/remainders",
      order: 355,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003541",
        "00000007-0000-4000-8000-000000003542",
        "00000007-0000-4000-8000-000000003543"
      ],
      lessonMarkdown:
        "What this means:\nThe remainder theorem says that when $p(x)$ is divided by $x-a$, the remainder is $p(a)$. A linear factor $x-a$ is a factor exactly when $p(a)=0$. This lets you test remainders without polynomial division.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000356",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R13-Q",
      title: "Binomial theorem: expand and identify binomial coefficients/terms",
      order: 356,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003551",
        "00000007-0000-4000-8000-000000003552",
        "00000007-0000-4000-8000-000000003553"
      ],
      lessonMarkdown:
        "What this means:\nThe binomial theorem expands powers of two-term expressions. Track the coefficient, the power chosen from each term, and the target power of $x$. Pascal's triangle is a quick way to expand small powers such as $(x+y)^5$.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000357",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R14-C",
      title:
        "Answers for Revision Questions: revision problem sheet answers for all 32 questions as validation data for genera...",
      order: 357,
      contentType: "computation",
      interactivityCandidate: "none",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003561",
        "00000007-0000-4000-8000-000000003562",
        "00000007-0000-4000-8000-000000003563"
      ],
      lessonMarkdown:
        "What this means:\nThe answer section supplies validation targets for the revision gauntlet and warmup remediation. It covers all 32 revision questions across inequalities, trig, functions, rational limits, differentiation, tangents/normals, stationary points, integration, substitution, area/volume, logarithms, the remainder theorem, and the binomial theorem. Treat the answers as checks after doing the method, not as a replacement for the worked solution.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      inventoryCode: "R1-Q",
      kind: "computation",
      title: "R1 Inequalities And Absolute Values",
      bodyMarkdown:
        "What this means:\nThe revision sheet starts with graphing regions and solving polynomial, rational, and absolute-value inequalities. Use sign charts for factored polynomial/rational expressions, remember to exclude zeros of denominators, and split absolute-value inequalities into distance statements or cases. For sketching regions, draw every boundary first and then test one point.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "x(x-1)>0\\Rightarrow x<0\\text{ or }x>1,\\qquad |x+1|<3\\Rightarrow -4<x<2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003434",
        "00000007-0000-4000-8000-000000003435"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      inventoryCode: "R2-Q",
      kind: "computation",
      title: "R2 Trigonometry Revision",
      bodyMarkdown:
        "What this means:\nThe trigonometry revision covers exact values, compound-angle formulae, double-angle formulae, amplitude and period, and rewriting $a\\sin x+b\\cos x$ as a single sine function. Keep exact triangles visible: if $\\sin A=3/5$ and $A$ is acute, then $\\cos A=4/5$.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\cos\\frac{\\pi}{12}=\\frac{\\sqrt6+\\sqrt2}{4},\\qquad R\\sin(x+\\alpha)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003441",
        "00000007-0000-4000-8000-000000003442",
        "00000007-0000-4000-8000-000000003443",
        "00000007-0000-4000-8000-000000003444",
        "00000007-0000-4000-8000-000000003445"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000346",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      inventoryCode: "R3-Q",
      kind: "computation",
      title: "R3 Functions Revision",
      bodyMarkdown:
        "What this means:\nThe functions revision asks for domains, ranges, sketches, even/odd extensions, compositions, products, quotients, and explicit formulae. Work from restrictions first: square roots need non-negative radicands, denominators cannot vanish, and trig functions bring their own excluded points.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps.",
      bodyLatex: "g(f(x))=(x+5)^2-3=x^2+10x+22",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003451",
        "00000007-0000-4000-8000-000000003452",
        "00000007-0000-4000-8000-000000003453",
        "00000007-0000-4000-8000-000000003454",
        "00000007-0000-4000-8000-000000003455"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000347",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      inventoryCode: "R4-Q",
      kind: "computation",
      title: "R4 Rational Function Limits",
      bodyMarkdown:
        "What this means:\nFor rational limits, try direct substitution first. If it gives $0/0$, factor and cancel only common factors, while remembering the original function may still have a hole. For limits at infinity, compare leading powers and leading coefficients.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\lim_{x\\to2}\\frac{x-2}{x^2-5x+6}=-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003461",
        "00000007-0000-4000-8000-000000003462",
        "00000007-0000-4000-8000-000000003463",
        "00000007-0000-4000-8000-000000003464",
        "00000007-0000-4000-8000-000000003465"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000348",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      inventoryCode: "R5-Q",
      kind: "computation",
      title: "R5 Simple Differentiation Revision",
      bodyMarkdown:
        "What this means:\nThe differentiation revision mixes power, chain, product, quotient, trig, exponential, and logarithmic derivatives. Classify the expression before differentiating. Products such as $x\\cos2x$ need the product rule; composites such as $\\cos(x^3)$ need the chain rule.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{d}{dx}(x\\ln x)=1+ln x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003471",
        "00000007-0000-4000-8000-000000003472",
        "00000007-0000-4000-8000-000000003473",
        "00000007-0000-4000-8000-000000003474",
        "00000007-0000-4000-8000-000000003475"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000349",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      inventoryCode: "R6-Q",
      kind: "computation",
      title: "R6 Tangents And Normals",
      bodyMarkdown:
        "What this means:\nTangent and normal questions require a point and a slope. Differentiate to find the tangent slope, then use point-slope form. The normal slope is the negative reciprocal of the tangent slope, unless the tangent is horizontal or vertical.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps.",
      bodyLatex: "m_T=f'(a),\\qquad m_N=-\\frac1{m_T}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003481",
        "00000007-0000-4000-8000-000000003482",
        "00000007-0000-4000-8000-000000003483",
        "00000007-0000-4000-8000-000000003484",
        "00000007-0000-4000-8000-000000003485"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000350",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000350",
      inventoryCode: "R7-Q",
      kind: "computation",
      title: "R7 Stationary Points",
      bodyMarkdown:
        "What this means:\nStationary-point revision focuses on locating $f'(x)=0$ and classifying by sign changes or second-derivative information. A derivative that changes from positive to negative gives a local maximum; negative to positive gives a local minimum; no sign change often indicates a stationary point of inflection.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps.",
      bodyLatex: "f'(x)=0\\quad\\text{and sign changes classify maxima/minima}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003491",
        "00000007-0000-4000-8000-000000003492",
        "00000007-0000-4000-8000-000000003493",
        "00000007-0000-4000-8000-000000003494",
        "00000007-0000-4000-8000-000000003495"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000351",
      inventoryCode: "R8-Q",
      kind: "computation",
      title: "R8 Integration Revision",
      bodyMarkdown:
        "What this means:\nThe integration revision covers basic antiderivatives, definite integrals, and recovering a function from its derivative plus one point. Always differentiate an indefinite-integral answer to check it. For a recovery problem, integrate first, then use the point to determine $C$.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\int\\ln x\\,dx=x\\ln x-x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003501",
        "00000007-0000-4000-8000-000000003502",
        "00000007-0000-4000-8000-000000003503",
        "00000007-0000-4000-8000-000000003504",
        "00000007-0000-4000-8000-000000003505"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000352",
      inventoryCode: "R9-Q",
      kind: "computation",
      title: "R9 Integration By Substitution",
      bodyMarkdown:
        "What this means:\nThe substitution revision asks you to choose a suggested $u$, rewrite the differential, and either substitute back for indefinite integrals or change limits for definite integrals. The common trap is leaving a spare factor of $x$ or mixing $x$-limits with a $u$-integral.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps.",
      bodyLatex: "u=x^3+1\\Rightarrow du=3x^2\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003511",
        "00000007-0000-4000-8000-000000003512",
        "00000007-0000-4000-8000-000000003513",
        "00000007-0000-4000-8000-000000003514",
        "00000007-0000-4000-8000-000000003515"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000353",
      inventoryCode: "R10-Q",
      kind: "computation",
      title: "R10 Area And Volume Revision",
      bodyMarkdown:
        "What this means:\nArea questions ask for geometric area, so split at zeros or use $|f|$ when necessary. Volume about the $x$-axis uses the disc formula\n\n$$V=\\pi\\int_a^b f(x)^2\\,dx.$$\n\nCheck whether the curve crosses the axis before using a signed integral as an area.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps.",
      bodyLatex: "A=\\int_a^b |f(x)|\\,dx,\\qquad V=\\pi\\int_a^b f(x)^2\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003521",
        "00000007-0000-4000-8000-000000003522",
        "00000007-0000-4000-8000-000000003523",
        "00000007-0000-4000-8000-000000003524",
        "00000007-0000-4000-8000-000000003525"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000354",
      inventoryCode: "R11-Q",
      kind: "computation",
      title: "R11 Logarithms Revision",
      bodyMarkdown:
        "What this means:\nThe logarithms revision asks for simplification and solving. Use product, quotient, and power laws, then convert exponential equations to a single base where possible. For $\\ln x=3\\ln2+2\\ln3$, combine the right side as $\\ln(2^3 3^2)$.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\log_4 12-\\log_4 3=\\log_4 4=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003531",
        "00000007-0000-4000-8000-000000003532",
        "00000007-0000-4000-8000-000000003533",
        "00000007-0000-4000-8000-000000003534",
        "00000007-0000-4000-8000-000000003535"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000355",
      inventoryCode: "R12-Q",
      kind: "theorem",
      title: "R12 Remainder Theorem",
      bodyMarkdown:
        "What this means:\nThe remainder theorem says that when $p(x)$ is divided by $x-a$, the remainder is $p(a)$. A linear factor $x-a$ is a factor exactly when $p(a)=0$. This lets you test remainders without polynomial division.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps.",
      bodyLatex: "p(x)\\text{ divided by }x-a\\text{ has remainder }p(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003541",
        "00000007-0000-4000-8000-000000003542",
        "00000007-0000-4000-8000-000000003543"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000356",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000356",
      inventoryCode: "R13-Q",
      kind: "theorem",
      title: "R13 Binomial Theorem",
      bodyMarkdown:
        "What this means:\nThe binomial theorem expands powers of two-term expressions. Track the coefficient, the power chosen from each term, and the target power of $x$. Pascal's triangle is a quick way to expand small powers such as $(x+y)^5$.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps.",
      bodyLatex: "(a+b)^n=\\sum_{k=0}^n\\binom nk a^{n-k}b^k",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003551",
        "00000007-0000-4000-8000-000000003552",
        "00000007-0000-4000-8000-000000003553"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000357",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000357",
      inventoryCode: "R14-C",
      kind: "computation",
      title: "R14 Revision Answer Data",
      bodyMarkdown:
        "What this means:\nThe answer section supplies validation targets for the revision gauntlet and warmup remediation. It covers all 32 revision questions across inequalities, trig, functions, rational limits, differentiation, tangents/normals, stationary points, integration, substitution, area/volume, logarithms, the remainder theorem, and the binomial theorem. Treat the answers as checks after doing the method, not as a replacement for the worked solution.\n\nWhy this matters:\nRevision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Identify the topic, choose the matching course technique, and complete the calculation under exam timing.\n\nSmall example to anchor it:\nIf a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating.\n\nCommon trap:\nJumping to a memorised method before classifying the problem.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor mixed prerequisite technique, then try the worked example without looking at the solution steps.",
      bodyLatex: "32\\text{ revision questions with selected-answer validation}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003561",
        "00000007-0000-4000-8000-000000003562",
        "00000007-0000-4000-8000-000000003563"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      inventoryCode: "R1-Q",
      title: "Solve a polynomial inequality",
      promptMarkdown:
        "Goal: Solve $x(x-1)>0$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: sketch regions, solve polynomial/rational/absolute inequalities.",
        "Write the formal anchor before calculating: mixed prerequisite technique.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Find critical points $x=0$ and $x=1$.",
        "Test the signs on $(-\\infty,0)$, $(0,1)$, and $(1,\\infty)$.",
        "Keep intervals where the product is positive.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Jumping to a memorised method before classifying the problem."
      ],
      conclusionMarkdown: "The solution is $x<0$ or $x>1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      inventoryCode: "R2-Q",
      title: "Use compound angles",
      promptMarkdown:
        "Goal: If $\\sin A=3/5$ and $\\tan B=12/5$ with $A,B$ acute, find $\\sin(A+B)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: exact values, compound/double-angle formulae, amplitude/period, single-sine form.",
        "Write the formal anchor before calculating: mixed prerequisite technique.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Find $\\cos A=4/5$.",
        "From $\\tan B=12/5$, use a $5$-$12$-$13$ triangle.",
        "Use $\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Jumping to a memorised method before classifying the problem."
      ],
      conclusionMarkdown: "$\\sin(A+B)=63/65$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000346",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      inventoryCode: "R3-Q",
      title: "Compose two functions",
      promptMarkdown:
        "Goal: Given $f(x)=x+5$ and $g(x)=x^2-3$, find $g(f(x))$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: domain/range, graph sketching, split functions, tangent identity.",
        "Write the formal anchor before calculating: mixed prerequisite technique.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Substitute $f(x)$ into $g$.",
        "Compute $(x+5)^2-3$.",
        "Expand and simplify.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Jumping to a memorised method before classifying the problem."
      ],
      conclusionMarkdown: "$g(f(x))=x^2+10x+22$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000347",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      inventoryCode: "R4-Q",
      title: "Factor a removable limit",
      promptMarkdown:
        "Goal: Evaluate $\\lim_{x\\to2}\\frac{x-2}{x^2-5x+6}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: evaluate finite and infinite rational limits.",
        "Write the formal anchor before calculating: mixed prerequisite technique.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Factor the denominator as $(x-2)(x-3)$.",
        "Cancel the common factor for the limit calculation.",
        "Substitute $x=2$ into $1/(x-3)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Jumping to a memorised method before classifying the problem."
      ],
      conclusionMarkdown: "The limit is $-1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000348",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      inventoryCode: "R5-Q",
      title: "Differentiate a product with a logarithm",
      promptMarkdown:
        "Goal: Differentiate $h(x)=x\\ln x$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions.",
        "Write the formal anchor before calculating: mixed prerequisite technique.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use the product rule with $u=x$ and $v=\\ln x$.",
        "Compute $u'=1$ and $v'=1/x$.",
        "Simplify $1\\cdot\\ln x+x\\cdot1/x$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Jumping to a memorised method before classifying the problem."
      ],
      conclusionMarkdown: "$h'(x)=1+ln x$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000349",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      inventoryCode: "R6-Q",
      title: "Find tangent and normal lines",
      promptMarkdown:
        "Goal: For $y=4x+1/x$ at $(1,5)$, find the tangent and normal equations. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: compute tangent/normal equations from derivatives.",
        "Write the formal anchor before calculating: mixed prerequisite technique.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Differentiate: $y'=4-1/x^2$.",
        "At $x=1$, the tangent slope is $3$.",
        "Use slopes $3$ and $-1/3$ through $(1,5)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Jumping to a memorised method before classifying the problem."
      ],
      conclusionMarkdown: "The tangent is $y=3x+2$ and the normal is $x+3y=16$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000350",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000350",
      inventoryCode: "R7-Q",
      title: "Classify cubic stationary points",
      promptMarkdown:
        "Goal: Classify the stationary points of $y=2x^3-9x^2+12x-3$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: locate and classify stationary points.",
        "Write the formal anchor before calculating: mixed prerequisite technique.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Differentiate to get $y'=6(x-1)(x-2)$.",
        "Stationary points occur at $x=1$ and $x=2$.",
        "Check the sign of $y'$ across those points.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Jumping to a memorised method before classifying the problem."
      ],
      conclusionMarkdown: "$(1,2)$ is a local maximum and $(2,1)$ is a local minimum.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000351",
      inventoryCode: "R8-Q",
      title: "Recover a function from its derivative",
      promptMarkdown:
        "Goal: If $f'(x)=3x^2-2x+1$ and $f(2)=3$, find $f(x)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: basic antiderivatives and definite integrals.",
        "Write the formal anchor before calculating: mixed prerequisite technique.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Integrate to get $f(x)=x^3-x^2+x+C$.",
        "Substitute $x=2$ and $f(2)=3$.",
        "Solve for $C$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Jumping to a memorised method before classifying the problem."
      ],
      conclusionMarkdown: "$f(x)=x^3-x^2+x-3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000352",
      inventoryCode: "R9-Q",
      title: "Use a suggested substitution",
      promptMarkdown:
        "Goal: Evaluate $\\int x^2(x^3+1)^5\\,dx$ using $u=x^3+1$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: choose substitutions and evaluate.",
        "Write the formal anchor before calculating: mixed prerequisite technique.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute $du=3x^2\\,dx$.",
        "Rewrite the integral as $\\frac13\\int u^5\\,du$.",
        "Integrate and substitute back.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Jumping to a memorised method before classifying the problem."
      ],
      conclusionMarkdown: "$\\int x^2(x^3+1)^5\\,dx=\\frac1{18}(x^3+1)^6+C$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000353",
      inventoryCode: "R10-Q",
      title: "Area under a positive curve",
      promptMarkdown:
        "Goal: Find the area under $f(x)=2x^2-1$ from $x=1$ to $2$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: areas under/between curves and volumes where included.",
        "Write the formal anchor before calculating: mixed prerequisite technique.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The function is positive on $[1,2]$.",
        "Integrate $2x^2-1$.",
        "Evaluate from $1$ to $2$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Jumping to a memorised method before classifying the problem."
      ],
      conclusionMarkdown: "The area is $11/3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000354",
      inventoryCode: "R11-Q",
      title: "Solve a logarithmic equation",
      promptMarkdown:
        "Goal: Solve $\\ln x=3\\ln2+2\\ln3$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: simplify and solve logarithmic expressions/equations.",
        "Write the formal anchor before calculating: mixed prerequisite technique.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $3\\ln2=\\ln2^3$ and $2\\ln3=\\ln3^2$.",
        "Combine logs to get $\\ln(2^3\\cdot3^2)$.",
        "Use one-to-one behaviour of $\\ln$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Jumping to a memorised method before classifying the problem."
      ],
      conclusionMarkdown: "$x=72$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000355",
      inventoryCode: "R12-Q",
      title: "Find a remainder without division",
      promptMarkdown:
        "Goal: For $p(x)=x^3-5x^2+10x-6$, find the remainder on division by $x-2$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: use polynomial division/remainders.",
        "Write the formal anchor before calculating: mixed prerequisite technique.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use the remainder theorem with $a=2$.",
        "Compute $p(2)=8-20+20-6$.",
        "Simplify.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Jumping to a memorised method before classifying the problem."
      ],
      conclusionMarkdown: "The remainder is $2$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000356",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000356",
      inventoryCode: "R13-Q",
      title: "Expand with Pascal's triangle",
      promptMarkdown:
        "Goal: Expand $(x+y)^5$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: expand and identify binomial coefficients/terms.",
        "Write the formal anchor before calculating: mixed prerequisite technique.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use row $1,5,10,10,5,1$.",
        "Decrease powers of $x$ from $5$ to $0$.",
        "Increase powers of $y$ from $0$ to $5$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Jumping to a memorised method before classifying the problem."
      ],
      conclusionMarkdown: "$(x+y)^5=x^5+5x^4y+10x^3y^2+10x^2y^3+5xy^4+y^5$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000357",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000357",
      inventoryCode: "R14-C",
      title: "Use answers as validation",
      promptMarkdown:
        "Goal: Explain how the revision answers should be used in the app. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: revision problem sheet answers for all 32 questions as validation data for generated warmups and remediation.",
        "Write the formal anchor before calculating: mixed prerequisite technique.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Attempt the revision problem first.",
        "Submit the answer in the relevant format.",
        "Use the answer section to validate and trigger remediation when needed.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Jumping to a memorised method before classifying the problem."
      ],
      conclusionMarkdown:
        "The answer data closes the local-first revision loop without requiring the PDF.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      inventoryCode: "R1-Q",
      title: "Practice set: R1-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003434",
        "00000007-0000-4000-8000-000000003435"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      inventoryCode: "R2-Q",
      title: "Practice set: R2-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003441",
        "00000007-0000-4000-8000-000000003442",
        "00000007-0000-4000-8000-000000003443",
        "00000007-0000-4000-8000-000000003444",
        "00000007-0000-4000-8000-000000003445"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000346",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      inventoryCode: "R3-Q",
      title: "Practice set: R3-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003451",
        "00000007-0000-4000-8000-000000003452",
        "00000007-0000-4000-8000-000000003453",
        "00000007-0000-4000-8000-000000003454",
        "00000007-0000-4000-8000-000000003455"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000347",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      inventoryCode: "R4-Q",
      title: "Practice set: R4-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003461",
        "00000007-0000-4000-8000-000000003462",
        "00000007-0000-4000-8000-000000003463",
        "00000007-0000-4000-8000-000000003464",
        "00000007-0000-4000-8000-000000003465"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000348",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      inventoryCode: "R5-Q",
      title: "Practice set: R5-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003471",
        "00000007-0000-4000-8000-000000003472",
        "00000007-0000-4000-8000-000000003473",
        "00000007-0000-4000-8000-000000003474",
        "00000007-0000-4000-8000-000000003475"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000349",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      inventoryCode: "R6-Q",
      title: "Practice set: R6-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003481",
        "00000007-0000-4000-8000-000000003482",
        "00000007-0000-4000-8000-000000003483",
        "00000007-0000-4000-8000-000000003484",
        "00000007-0000-4000-8000-000000003485"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000350",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000350",
      inventoryCode: "R7-Q",
      title: "Practice set: R7-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003491",
        "00000007-0000-4000-8000-000000003492",
        "00000007-0000-4000-8000-000000003493",
        "00000007-0000-4000-8000-000000003494",
        "00000007-0000-4000-8000-000000003495"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000351",
      inventoryCode: "R8-Q",
      title: "Practice set: R8-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003501",
        "00000007-0000-4000-8000-000000003502",
        "00000007-0000-4000-8000-000000003503",
        "00000007-0000-4000-8000-000000003504",
        "00000007-0000-4000-8000-000000003505"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000352",
      inventoryCode: "R9-Q",
      title: "Practice set: R9-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003511",
        "00000007-0000-4000-8000-000000003512",
        "00000007-0000-4000-8000-000000003513",
        "00000007-0000-4000-8000-000000003514",
        "00000007-0000-4000-8000-000000003515"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000353",
      inventoryCode: "R10-Q",
      title: "Practice set: R10-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003521",
        "00000007-0000-4000-8000-000000003522",
        "00000007-0000-4000-8000-000000003523",
        "00000007-0000-4000-8000-000000003524",
        "00000007-0000-4000-8000-000000003525"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000354",
      inventoryCode: "R11-Q",
      title: "Practice set: R11-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003531",
        "00000007-0000-4000-8000-000000003532",
        "00000007-0000-4000-8000-000000003533",
        "00000007-0000-4000-8000-000000003534",
        "00000007-0000-4000-8000-000000003535"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000355",
      inventoryCode: "R12-Q",
      title: "Practice set: R12-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003541",
        "00000007-0000-4000-8000-000000003542",
        "00000007-0000-4000-8000-000000003543"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000356",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000356",
      inventoryCode: "R13-Q",
      title: "Practice set: R13-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003551",
        "00000007-0000-4000-8000-000000003552",
        "00000007-0000-4000-8000-000000003553"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000357",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000357",
      inventoryCode: "R14-C",
      title: "Practice set: R14-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003561",
        "00000007-0000-4000-8000-000000003562",
        "00000007-0000-4000-8000-000000003563"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000003431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R1-Q: Solve $x(x-1)>0$ in interval notation.",
      promptLatex: "x(x-1)>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-\\infty,0)\\cup(1,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R1-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "The product is positive outside the roots $0$ and $1$.",
      solutionLatex: "(-\\infty,0)\\cup(1,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R1-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "R1-Q: Enter the number of vertices in the triangular region from revision question 1(a).",
      promptLatex: "0\\le y\\le2x,\\quad0\\le x\\le2",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Use the R1 revision method for R1-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown:
        "The region is the triangle with vertices $(0,0)$, $(2,0)$, and $(2,4)$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R1-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "R1-Q: Choose the safest rational-inequality method.",
      promptLatex: "\\frac{x-1}{x+1}<1",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003433-a",
          label: "A",
          bodyMarkdown:
            "Mark zeros of numerator and denominator, exclude denominator zeros, then test signs."
        },
        {
          id: "00000007-0000-4000-8000-000000003433-b",
          label: "B",
          bodyMarkdown: "Cancel all denominator factors before checking the domain."
        },
        {
          id: "00000007-0000-4000-8000-000000003433-c",
          label: "C",
          bodyMarkdown: "Solve rational inequalities by testing only the numerator."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003433-a"]
      },
      hints: [
        "Use the R1 revision method for R1-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Domain exclusions are part of the answer.",
      solutionLatex: "\\text{sign chart with exclusions}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R1-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "R1-Q: Fill the absolute-value solution.",
      promptLatex: "|x+1|<3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000034491",
            promptMarkdown: "Compound inequality.",
            acceptedLatex: ["-3<x+1<3"],
            hintMarkdown: "Use $|u|<a\\Rightarrow -a<u<a$."
          },
          {
            id: "00000012-0000-4000-8000-000000034492",
            promptMarkdown: "Solution interval.",
            acceptedLatex: ["-4<x<2"],
            hintMarkdown: "Subtract $1$ throughout."
          }
        ]
      },
      hints: [
        "Use the R1 revision method for R1-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "This matches revision answer 3(a).",
      solutionLatex: "-4<x<2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R1-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R1-Q: Type the revision-sheet answer for $1/(1-x)>1/2$.",
      promptLatex: "\\frac1{1-x}>\\frac12",
      validation: {
        kind: "latex",
        acceptedLatex: ["-1<x<1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R1-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "The denominator sign controls the inequality direction.",
      solutionLatex: "-1<x<1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R1-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R2-Q: Type the exact value of $\\cos(\\pi/12)$.",
      promptLatex: "\\cos\\frac{\\pi}{12}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{\\sqrt6+\\sqrt2}{4}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R2-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Use $\\cos(45^\\circ-30^\\circ)$.",
      solutionLatex: "\\frac{\\sqrt6+\\sqrt2}{4}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R2-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "R2-Q: Enter the amplitude.",
      promptLatex: "y=3\\sin(2x-\\pi/4)",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Use the R1 revision method for R2-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Amplitude is the absolute value of the sine coefficient.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R2-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "R2-Q: Choose the correct single-sine setup.",
      promptLatex: "a\\sin x+b\\cos x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003443-a",
          label: "A",
          bodyMarkdown:
            "For $a\\sin x+b\\cos x$, use $R=\\sqrt{a^2+b^2}$ and an acute angle from the coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000003443-b",
          label: "B",
          bodyMarkdown: "Set $R=a+b$ for every single-sine rewrite."
        },
        {
          id: "00000007-0000-4000-8000-000000003443-c",
          label: "C",
          bodyMarkdown: "The phase angle is always $\\pi/4$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003443-a"]
      },
      hints: [
        "Use the R1 revision method for R2-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Then match signs and quadrant with the chosen form.",
      solutionLatex: "R=\\sqrt{a^2+b^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R2-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "R2-Q: Fill $\\sin(A+B)$ for acute $A,B$.",
      promptLatex: "\\sin A=3/5,\\quad \\tan B=12/5",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000034591",
            promptMarkdown: "$\\cos A$.",
            acceptedLatex: ["\\cos A=\\frac45"],
            hintMarkdown: "Use the $3$-$4$-$5$ triangle."
          },
          {
            id: "00000012-0000-4000-8000-000000034592",
            promptMarkdown: "$B$ triangle values.",
            acceptedLatex: ["\\sin B=\\frac{12}{13},\\ \\cos B=\\frac5{13}"],
            hintMarkdown: "Use the $5$-$12$-$13$ triangle."
          },
          {
            id: "00000012-0000-4000-8000-000000034593",
            promptMarkdown: "$\\sin(A+B)$.",
            acceptedLatex: ["\\frac{63}{65}"],
            hintMarkdown: "Use $\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$."
          }
        ]
      },
      hints: [
        "Use the R1 revision method for R2-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "The numerator is $15+48=63$.",
      solutionLatex: "\\sin(A+B)=\\frac{63}{65}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R2-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R2-Q: Type the period.",
      promptLatex: "y=-2\\cos(x/3+\\pi/2)",
      validation: {
        kind: "latex",
        acceptedLatex: ["6\\pi"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R2-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "The period is $2\\pi/(1/3)=6\\pi$.",
      solutionLatex: "6\\pi",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R2-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R3-Q: Type the maximal domain of $f(x)=\\sqrt{25-x^2}$.",
      promptLatex: "f(x)=\\sqrt{25-x^2}",
      validation: {
        kind: "latex",
        acceptedLatex: ["[-5,5]"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R3-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Require $25-x^2\\ge0$.",
      solutionLatex: "[-5,5]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R3-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "R3-Q: Enter $g(f(0))$.",
      promptLatex: "f(x)=x+5,\\quad g(x)=x^2-3",
      validation: {
        kind: "numeric",
        expected: 22,
        tolerance: 0.001
      },
      hints: [
        "Use the R1 revision method for R3-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "$f(0)=5$ and $g(5)=22$.",
      solutionLatex: "22",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R3-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "R3-Q: Choose the safest domain habit.",
      promptLatex: "f(g(x))",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003453-a",
          label: "A",
          bodyMarkdown:
            "Find domain restrictions before simplifying or composing functions."
        },
        {
          id: "00000007-0000-4000-8000-000000003453-b",
          label: "B",
          bodyMarkdown:
            "Ignore square-root and denominator restrictions until after graphing."
        },
        {
          id: "00000007-0000-4000-8000-000000003453-c",
          label: "C",
          bodyMarkdown:
            "A composition always has the same domain as the outer function."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003453-a"]
      },
      hints: [
        "Use the R1 revision method for R3-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Composition domains must also satisfy the inner function.",
      solutionLatex: "\\text{domain first}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R3-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "R3-Q: Fill the composition calculation.",
      promptLatex: "g(f(x)),\\quad f(x)=x+5,\\ g(x)=x^2-3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000034691",
            promptMarkdown: "Unexpanded composition.",
            acceptedLatex: ["(x+5)^2-3"],
            hintMarkdown: "Substitute $x+5$ into $g$."
          },
          {
            id: "00000012-0000-4000-8000-000000034692",
            promptMarkdown: "Expanded form.",
            acceptedLatex: ["x^2+10x+22"],
            hintMarkdown: "Expand and collect terms."
          }
        ]
      },
      hints: [
        "Use the R1 revision method for R3-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "This matches revision answer 12(b).",
      solutionLatex: "g(f(x))=x^2+10x+22",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R3-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R3-Q: Type the range condition for $f(x)=\\sqrt{x^2-5}$.",
      promptLatex: "f(x)=\\sqrt{x^2-5}",
      validation: {
        kind: "latex",
        acceptedLatex: ["y\\ge0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R3-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "A principal square root is always non-negative.",
      solutionLatex: "y\\ge0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R3-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R4-Q: Type the limit value.",
      promptLatex: "\\lim_{x\\to2}\\frac{x-2}{x^2-5x+6}",
      validation: {
        kind: "latex",
        acceptedLatex: ["-1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R4-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Cancel $(x-2)$ and substitute into $1/(x-3)$.",
      solutionLatex: "-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R4-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "R4-Q: Enter the value of revision limit 14(b) as a decimal.",
      promptLatex: "\\lim_{x\\to2}\\frac{x^2-5x+6}{2x^2-3x-2}",
      validation: {
        kind: "numeric",
        expected: -0.2,
        tolerance: 0.001
      },
      hints: [
        "Use the R1 revision method for R4-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Factor and cancel the common $(x-2)$ term.",
      solutionLatex: "-\\frac15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R4-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "R4-Q: Choose the correct infinite-limit method.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2-3x+7}{3x^2+x-1}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003463-a",
          label: "A",
          bodyMarkdown:
            "For equal highest powers at infinity, use the ratio of leading coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000003463-b",
          label: "B",
          bodyMarkdown: "For equal highest powers, every rational limit is $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000003463-c",
          label: "C",
          bodyMarkdown: "Always substitute infinity into every term separately."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003463-a"]
      },
      hints: [
        "Use the R1 revision method for R4-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Leading coefficients give $2/3$.",
      solutionLatex: "\\frac23",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R4-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "R4-Q: Fill the removable-limit calculation.",
      promptLatex: "\\lim_{x\\to2}\\frac{x-2}{x^2-5x+6}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000034791",
            promptMarkdown: "Denominator factorisation.",
            acceptedLatex: ["(x-2)(x-3)"],
            hintMarkdown: "Factor the denominator."
          },
          {
            id: "00000012-0000-4000-8000-000000034792",
            promptMarkdown: "Simplified expression.",
            acceptedLatex: ["\\frac1{x-3}"],
            hintMarkdown: "Cancel the common nonzero factor for the limit."
          },
          {
            id: "00000012-0000-4000-8000-000000034793",
            promptMarkdown: "Limit value.",
            acceptedLatex: ["-1"],
            hintMarkdown: "Substitute $x=2$."
          }
        ]
      },
      hints: [
        "Use the R1 revision method for R4-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "The original function has a hole, but the limit exists.",
      solutionLatex: "-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R4-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R4-Q: Type the infinite rational limit.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2-3x+7}{3x^2+x-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac23"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R4-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "The top and bottom have the same degree.",
      solutionLatex: "\\frac23",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R4-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R5-Q: Type the derivative of $x\\ln x$.",
      promptLatex: "\\frac{d}{dx}(x\\ln x)",
      validation: {
        kind: "latex",
        acceptedLatex: ["1+\\ln x"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R5-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Use the product rule.",
      solutionLatex: "1+\\ln x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R5-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "R5-Q: Enter $f'(0)$.",
      promptLatex: "f(x)=(2x+5)^3",
      validation: {
        kind: "numeric",
        expected: 150,
        tolerance: 0.001
      },
      hints: [
        "Use the R1 revision method for R5-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "$f'(x)=6(2x+5)^2$, so $f'(0)=150$.",
      solutionLatex: "150",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R5-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "R5-Q: Choose the correct differentiation rule combination.",
      promptLatex: "x\\cos2x",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003473-a",
          label: "A",
          bodyMarkdown: "$x\\cos2x$ needs the product rule and the chain rule."
        },
        {
          id: "00000007-0000-4000-8000-000000003473-b",
          label: "B",
          bodyMarkdown: "$x\\cos2x$ needs only the power rule."
        },
        {
          id: "00000007-0000-4000-8000-000000003473-c",
          label: "C",
          bodyMarkdown: "$x\\cos2x$ has derivative $\\cos2x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003473-a"]
      },
      hints: [
        "Use the R1 revision method for R5-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Differentiate both $x$ and $\\cos2x$.",
      solutionLatex: "\\text{product and chain rules}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R5-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003474",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "R5-Q: Fill the product-rule derivative.",
      promptLatex: "\\frac{d}{dx}(x\\cos2x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000034891",
            promptMarkdown: "First product-rule term.",
            acceptedLatex: ["\\cos2x"],
            hintMarkdown: "Differentiate $x$ and leave $\\cos2x$."
          },
          {
            id: "00000012-0000-4000-8000-000000034892",
            promptMarkdown: "Second product-rule term.",
            acceptedLatex: ["-2x\\sin2x"],
            hintMarkdown: "Leave $x$ and differentiate $\\cos2x$."
          },
          {
            id: "00000012-0000-4000-8000-000000034893",
            promptMarkdown: "Final derivative.",
            acceptedLatex: ["\\cos2x-2x\\sin2x"],
            hintMarkdown: "Add the two terms."
          }
        ]
      },
      hints: [
        "Use the R1 revision method for R5-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "This matches revision answer 15(j).",
      solutionLatex: "\\cos2x-2x\\sin2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R5-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003475",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R5-Q: Type the derivative.",
      promptLatex: "\\frac{d}{dx}e^{-x^2/2}",
      validation: {
        kind: "latex",
        acceptedLatex: ["-xe^{-x^2/2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R5-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Use the chain rule on the exponent.",
      solutionLatex: "-xe^{-x^2/2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R5-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R6-Q: Type the tangent line.",
      promptLatex: "y=4x+\\frac1x,\\quad (1,5)",
      validation: {
        kind: "latex",
        acceptedLatex: ["y=3x+2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R6-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "The derivative at $x=1$ is $3$.",
      solutionLatex: "y=3x+2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R6-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "R6-Q: Enter the tangent slope at $x=1$.",
      promptLatex: "y=4x+\\frac1x",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Use the R1 revision method for R6-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "$y'=4-1/x^2$, so $y'(1)=3$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R6-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "R6-Q: Choose the normal-line rule.",
      promptLatex: "m_T=3",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003483-a",
          label: "A",
          bodyMarkdown:
            "The normal slope is the negative reciprocal of the tangent slope."
        },
        {
          id: "00000007-0000-4000-8000-000000003483-b",
          label: "B",
          bodyMarkdown: "The normal slope is always equal to the tangent slope."
        },
        {
          id: "00000007-0000-4000-8000-000000003483-c",
          label: "C",
          bodyMarkdown: "The normal slope is the reciprocal without changing sign."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003483-a"]
      },
      hints: [
        "Use the R1 revision method for R6-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Perpendicular nonzero slopes multiply to $-1$.",
      solutionLatex: "m_N=-\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R6-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "R6-Q: Fill the normal-line calculation.",
      promptLatex: "m_T=3,\\quad (1,5)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000034991",
            promptMarkdown: "Normal slope.",
            acceptedLatex: ["-\\frac13"],
            hintMarkdown: "Take the negative reciprocal."
          },
          {
            id: "00000012-0000-4000-8000-000000034992",
            promptMarkdown: "Point-slope equation.",
            acceptedLatex: ["y-5=-\\frac13(x-1)"],
            hintMarkdown: "Use point-slope form."
          },
          {
            id: "00000012-0000-4000-8000-000000034993",
            promptMarkdown: "Standard form.",
            acceptedLatex: ["x+3y=16"],
            hintMarkdown: "Rearrange."
          }
        ]
      },
      hints: [
        "Use the R1 revision method for R6-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "This is revision answer 16(a).",
      solutionLatex: "x+3y=16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R6-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R6-Q: Type the normal line.",
      promptLatex: "y=4x+\\frac1x,\\quad (1,5)",
      validation: {
        kind: "latex",
        acceptedLatex: ["x+3y=16"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R6-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Use normal slope $-1/3$ through $(1,5)$.",
      solutionLatex: "x+3y=16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R6-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000350",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R7-Q: Type the classified stationary points.",
      promptLatex: "y=2x^3-9x^2+12x-3",
      validation: {
        kind: "latex",
        acceptedLatex: ["(1,2)\\text{ max},\\ (2,1)\\text{ min}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R7-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown:
        "The derivative changes from positive to negative at $1$, then negative to positive at $2$.",
      solutionLatex: "(1,2)\\text{ max},\\ (2,1)\\text{ min}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R7-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000350",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "R7-Q: Enter the $x$-coordinate of the local maximum.",
      promptLatex: "y=e^{2x}(1-x)",
      validation: {
        kind: "numeric",
        expected: 0.5,
        tolerance: 0.001
      },
      hints: [
        "Use the R1 revision method for R7-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Revision answer 17(c) gives $(1/2,e/2)$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R7-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000350",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "R7-Q: Choose the correct first-derivative test statement.",
      promptLatex: "f'\\text{ sign}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003493-a",
          label: "A",
          bodyMarkdown:
            "A derivative changing from positive to negative gives a local maximum."
        },
        {
          id: "00000007-0000-4000-8000-000000003493-b",
          label: "B",
          bodyMarkdown:
            "A derivative changing from positive to negative gives a local minimum."
        },
        {
          id: "00000007-0000-4000-8000-000000003493-c",
          label: "C",
          bodyMarkdown: "Any root of $f'$ is automatically a local maximum."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003493-a"]
      },
      hints: [
        "Use the R1 revision method for R7-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "A sign chart is often the safest classification method.",
      solutionLatex: "+\\to-\\Rightarrow\\text{max}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R7-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003494",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000350",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "R7-Q: Fill the classification from revision question 18.",
      promptLatex: "f'(x)=x^2(2x-1)(x-1)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000035091",
            promptMarkdown: "Stationary $x$-values.",
            acceptedLatex: ["x=0,\\frac12,1"],
            hintMarkdown: "Set each factor equal to zero."
          },
          {
            id: "00000012-0000-4000-8000-000000035092",
            promptMarkdown: "Local maximum.",
            acceptedLatex: ["x=\\frac12\\text{ max}"],
            hintMarkdown: "The derivative changes from positive to negative."
          },
          {
            id: "00000012-0000-4000-8000-000000035093",
            promptMarkdown: "Local minimum.",
            acceptedLatex: ["x=1\\text{ min}"],
            hintMarkdown: "The derivative changes from negative to positive."
          }
        ]
      },
      hints: [
        "Use the R1 revision method for R7-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "The repeated factor at $0$ does not change the sign.",
      solutionLatex:
        "x=0\\text{ inflection},\\ x=\\frac12\\text{ max},\\ x=1\\text{ min}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R7-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003495",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000350",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "R7-Q: Type the revision answer for the local maximum in question 19.",
      promptLatex: "3(x-1)^2(x-2)^3(x-3)^4(x-4)",
      validation: {
        kind: "latex",
        acceptedLatex: ["x=2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R7-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown:
        "The odd-power factor at $2$ changes the sign from positive to negative.",
      solutionLatex: "x=2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R7-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000351",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R8-Q: Type a primitive of $\\ln x$.",
      promptLatex: "\\int\\ln x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\ln x-x+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R8-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Use integration by parts or reverse the product-rule answer.",
      solutionLatex: "x\\ln x-x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R8-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000351",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "R8-Q: Enter $\\int_0^1e^{3x}\\,dx$ as a decimal.",
      promptLatex: "\\int_0^1e^{3x}\\,dx",
      validation: {
        kind: "numeric",
        expected: 6.361846,
        tolerance: 0.001
      },
      hints: [
        "Use the R1 revision method for R8-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "This is revision question 23(b).",
      solutionLatex: "\\frac{e^3-1}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R8-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000351",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "R8-Q: Choose the correct constant rule.",
      promptLatex: "\\int f(x)\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003503-a",
          label: "A",
          bodyMarkdown:
            "An indefinite integral needs a constant of integration; a definite integral does not."
        },
        {
          id: "00000007-0000-4000-8000-000000003503-b",
          label: "B",
          bodyMarkdown: "A definite integral needs $+C$."
        },
        {
          id: "00000007-0000-4000-8000-000000003503-c",
          label: "C",
          bodyMarkdown: "No integral answer should ever include $+C$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003503-a"]
      },
      hints: [
        "Use the R1 revision method for R8-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Differentiate to check indefinite-integral answers.",
      solutionLatex: "+C\\text{ for indefinite integrals}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R8-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003504",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000351",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "R8-Q: Fill the recovery calculation.",
      promptLatex: "f'(x)=3x^2-2x+1,\\quad f(2)=3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000035191",
            promptMarkdown: "General antiderivative.",
            acceptedLatex: ["x^3-x^2+x+C"],
            hintMarkdown: "Integrate term by term."
          },
          {
            id: "00000012-0000-4000-8000-000000035192",
            promptMarkdown: "Equation for $C$.",
            acceptedLatex: ["6+C=3"],
            hintMarkdown: "Substitute $x=2$."
          },
          {
            id: "00000012-0000-4000-8000-000000035193",
            promptMarkdown: "Function.",
            acceptedLatex: ["x^3-x^2+x-3"],
            hintMarkdown: "Solve $C=-3$."
          }
        ]
      },
      hints: [
        "Use the R1 revision method for R8-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "This matches revision answer 21.",
      solutionLatex: "f(x)=x^3-x^2+x-3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R8-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003505",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000351",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R8-Q: Type the antiderivative.",
      promptLatex: "\\int\\frac{dx}{3x+1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac13\\ln|3x+1|+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R8-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Use the logarithmic integral rule.",
      solutionLatex: "\\frac13\\ln|3x+1|+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R8-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000352",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R9-Q: Type the substituted antiderivative.",
      promptLatex: "\\int x^2(x^3+1)^5\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac1{18}(x^3+1)^6+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R9-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Use $u=x^3+1$ and $du=3x^2\\,dx$.",
      solutionLatex: "\\frac1{18}(x^3+1)^6+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R9-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000352",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "R9-Q: Enter the revision answer for question 25(d).",
      promptLatex: "\\int_5^{20}\\frac{t}{\\sqrt{t-4}}\\,dt",
      validation: {
        kind: "numeric",
        expected: 66,
        tolerance: 0.001
      },
      hints: [
        "Use the R1 revision method for R9-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Use $u=t-4$ and change the limits.",
      solutionLatex: "66",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R9-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000352",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "R9-Q: Choose the correct definite-substitution habit.",
      promptLatex: "u=g(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003513-a",
          label: "A",
          bodyMarkdown:
            "For a definite substitution, change the limits to $u$-values or substitute back before evaluating."
        },
        {
          id: "00000007-0000-4000-8000-000000003513-b",
          label: "B",
          bodyMarkdown: "Keep $x$-limits after converting the integrand to $u$."
        },
        {
          id: "00000007-0000-4000-8000-000000003513-c",
          label: "C",
          bodyMarkdown: "Never change limits in substitution."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003513-a"]
      },
      hints: [
        "Use the R1 revision method for R9-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Do not mix variables and limits.",
      solutionLatex: "u=g(a),\\ g(b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R9-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000352",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "R9-Q: Fill the substitution calculation.",
      promptLatex: "\\int\\frac{e^x}{1+e^x}\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000035291",
            promptMarkdown: "Substitution.",
            acceptedLatex: ["u=1+e^x"],
            hintMarkdown: "Use the suggested inside expression."
          },
          {
            id: "00000012-0000-4000-8000-000000035292",
            promptMarkdown: "Differential.",
            acceptedLatex: ["du=e^x\\,dx"],
            hintMarkdown: "Differentiate $u$."
          },
          {
            id: "00000012-0000-4000-8000-000000035293",
            promptMarkdown: "Final answer.",
            acceptedLatex: ["\\ln(1+e^x)+C"],
            hintMarkdown: "Integrate $1/u$ and substitute back."
          }
        ]
      },
      hints: [
        "Use the R1 revision method for R9-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "This matches revision answer 24(i).",
      solutionLatex: "\\ln(1+e^x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R9-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000352",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R9-Q: Type the antiderivative.",
      promptLatex: "\\int\\frac{\\sin(\\ln x)}{x}\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["-\\cos(\\ln x)+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R9-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Use $u=\\ln x$.",
      solutionLatex: "-\\cos(\\ln x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R9-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000353",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R10-Q: Type the area for revision question 26(a).",
      promptLatex: "\\int_1^2(2x^2-1)\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{11}{3}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R10-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "The function is positive on the interval.",
      solutionLatex: "\\frac{11}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R10-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000353",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "R10-Q: Enter the volume for revision question 27(a) as a decimal.",
      promptLatex: "V=\\pi\\int_0^1(x^2+1)^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 5.864306,
        tolerance: 0.001
      },
      hints: [
        "Use the R1 revision method for R10-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Use the disc method around the $x$-axis.",
      solutionLatex: "\\frac{28\\pi}{15}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R10-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000353",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "R10-Q: Choose the correct volume formula.",
      promptLatex: "\\text{x-axis rotation}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003523-a",
          label: "A",
          bodyMarkdown: "Volume about the $x$-axis uses $V=\\pi\\int_a^b f(x)^2\\,dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000003523-b",
          label: "B",
          bodyMarkdown: "Volume about the $x$-axis uses $V=\\int_a^b f(x)\\,dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000003523-c",
          label: "C",
          bodyMarkdown: "Volume about the $x$-axis uses $V=2\\pi\\int_a^b f(x)\\,dx$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003523-a"]
      },
      hints: [
        "Use the R1 revision method for R10-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown:
        "The radius is $|f(x)|$, so the cross-sectional area is $\\pi f(x)^2$.",
      solutionLatex: "V=\\pi\\int_a^bf(x)^2\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R10-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000353",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "R10-Q: Fill the area calculation for revision question 26(d).",
      promptLatex: "\\int_0^3e^{-x/3}\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000035391",
            promptMarkdown: "Antiderivative.",
            acceptedLatex: ["-3e^{-x/3}"],
            hintMarkdown: "Find an antiderivative."
          },
          {
            id: "00000012-0000-4000-8000-000000035392",
            promptMarkdown: "Endpoint result.",
            acceptedLatex: ["-3e^{-1}+3"],
            hintMarkdown: "Evaluate from $0$ to $3$."
          },
          {
            id: "00000012-0000-4000-8000-000000035393",
            promptMarkdown: "Final area.",
            acceptedLatex: ["3-\\frac3e"],
            hintMarkdown: "Rewrite $3e^{-1}$."
          }
        ]
      },
      hints: [
        "Use the R1 revision method for R10-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "This matches the revision answer.",
      solutionLatex: "3-\\frac3e",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R10-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000353",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R10-Q: Type the disc-method formula.",
      promptLatex: "\\text{volume about the }x\\text{-axis}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\pi\\int_a^b f(x)^2\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R10-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Use this for revision question 27 style problems.",
      solutionLatex: "\\pi\\int_a^b f(x)^2\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R10-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000354",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R11-Q: Type the simplified value.",
      promptLatex: "\\log_4 12-\\log_4 3",
      validation: {
        kind: "latex",
        acceptedLatex: ["1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R11-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "$\\log_4(12/3)=\\log_44=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R11-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000354",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "R11-Q: Enter the solution for $x$.",
      promptLatex: "\\ln x=3\\ln2+2\\ln3",
      validation: {
        kind: "numeric",
        expected: 72,
        tolerance: 0.001
      },
      hints: [
        "Use the R1 revision method for R11-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "$x=2^3\\cdot3^2=72$.",
      solutionLatex: "72",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R11-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000354",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "R11-Q: Choose the correct solving habit.",
      promptLatex: "\\ln x=3\\ln2+2\\ln3",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003533-a",
          label: "A",
          bodyMarkdown:
            "Use log laws to combine the right side before using one-to-one behaviour."
        },
        {
          id: "00000007-0000-4000-8000-000000003533-b",
          label: "B",
          bodyMarkdown: "Divide by $\\ln$ as if it were a common factor."
        },
        {
          id: "00000007-0000-4000-8000-000000003533-c",
          label: "C",
          bodyMarkdown: "Drop logarithms without first combining them."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003533-a"]
      },
      hints: [
        "Use the R1 revision method for R11-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Then $x=72$.",
      solutionLatex: "\\ln x=\\ln(2^3 3^2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R11-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003534",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000354",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "R11-Q: Fill the exponential-equation substitution.",
      promptLatex: "2^{2x+1}-17\\cdot2^x+8=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000035491",
            promptMarkdown: "Substitution.",
            acceptedLatex: ["u=2^x"],
            hintMarkdown: "Use the repeated base."
          },
          {
            id: "00000012-0000-4000-8000-000000035492",
            promptMarkdown: "Quadratic in $u$.",
            acceptedLatex: ["2u^2-17u+8=0"],
            hintMarkdown: "Rewrite $2^{2x+1}$ as $2(2^x)^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000035493",
            promptMarkdown: "Solutions.",
            acceptedLatex: ["x=-1,3"],
            hintMarkdown: "Solve for $u$, then for $x$."
          }
        ]
      },
      hints: [
        "Use the R1 revision method for R11-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "This matches revision answer 29(a).",
      solutionLatex: "x=-1,3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R11-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003535",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000354",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "R11-Q: Type the solution for $x$.",
      promptLatex: "\\log_x125=-3",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac15"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R11-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "$x^{-3}=125$, so $x=1/5$.",
      solutionLatex: "\\frac15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R11-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000355",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "R12-Q: Type the remainder theorem result.",
      promptLatex: "\\frac{p(x)}{x-a}",
      validation: {
        kind: "latex",
        acceptedLatex: ["p(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R12-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "The remainder on division by $x-a$ is $p(a)$.",
      solutionLatex: "p(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ],
      tags: ["R1", "C10.P", "theorem", "R12-Q", "exam-style", "authored-r1-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000355",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown: "R12-Q: Enter the remainder.",
      promptLatex: "p(x)=x^3-5x^2+10x-6,\\quad x-2",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the R1 revision method for R12-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "$p(2)=2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ],
      tags: ["R1", "C10.P", "theorem", "R12-Q", "exam-style", "authored-r1-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000355",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "R12-Q: Choose the correct factor test.",
      promptLatex: "x-a\\mid p(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003543-a",
          label: "A",
          bodyMarkdown: "$x-a$ is a factor exactly when $p(a)=0$."
        },
        {
          id: "00000007-0000-4000-8000-000000003543-b",
          label: "B",
          bodyMarkdown: "$x-a$ is a factor exactly when $p(a)=1$."
        },
        {
          id: "00000007-0000-4000-8000-000000003543-c",
          label: "C",
          bodyMarkdown: "The remainder theorem only works for quadratics."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003543-a"]
      },
      hints: [
        "Use the R1 revision method for R12-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Revision question 30 uses this to identify $x-1$ as a factor.",
      solutionLatex: "p(a)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ],
      tags: ["R1", "C10.P", "theorem", "R12-Q", "exam-style", "authored-r1-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000356",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "R13-Q: Type the binomial expansion.",
      promptLatex: "(x+y)^5",
      validation: {
        kind: "latex",
        acceptedLatex: ["x^5+5x^4y+10x^3y^2+10x^2y^3+5xy^4+y^5"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R13-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "Use Pascal row $1,5,10,10,5,1$.",
      solutionLatex: "x^5+5x^4y+10x^3y^2+10x^2y^3+5xy^4+y^5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ],
      tags: ["R1", "C10.P", "theorem", "R13-Q", "exam-style", "authored-r1-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000356",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown: "R13-Q: Enter the coefficient of $x^{12}$.",
      promptLatex: "(2x^3-3)^7",
      validation: {
        kind: "numeric",
        expected: -15120,
        tolerance: 0.001
      },
      hints: [
        "Use the R1 revision method for R13-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "This is revision answer 32(a).",
      solutionLatex: "-15120",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ],
      tags: ["R1", "C10.P", "theorem", "R13-Q", "exam-style", "authored-r1-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000356",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "R13-Q: Choose the binomial theorem pattern.",
      promptLatex: "(a+b)^n",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003553-a",
          label: "A",
          bodyMarkdown: "The coefficient of $a^{n-k}b^k$ is $\\binom nk$."
        },
        {
          id: "00000007-0000-4000-8000-000000003553-b",
          label: "B",
          bodyMarkdown: "Every term in $(a+b)^n$ has coefficient $1$."
        },
        {
          id: "00000007-0000-4000-8000-000000003553-c",
          label: "C",
          bodyMarkdown: "The powers of $a$ and $b$ both increase together."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003553-a"]
      },
      hints: [
        "Use the R1 revision method for R13-Q: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "One power decreases as the other increases.",
      solutionLatex: "\\binom nk a^{n-k}b^k",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ],
      tags: ["R1", "C10.P", "theorem", "R13-Q", "exam-style", "authored-r1-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000357",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "R14-C: Type the scope of the revision answer bank.",
      promptLatex: "R1\\text{ answer bank}",
      validation: {
        kind: "latex",
        acceptedLatex: ["32\\text{ revision questions}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the R1 revision method for R14-C: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "The answer section covers all revision questions.",
      solutionLatex: "32\\text{ revision questions}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R14-C",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000357",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "R14-C: Enter the number of revision questions covered by the answer bank.",
      promptLatex: "\\text{Revision questions}",
      validation: {
        kind: "numeric",
        expected: 32,
        tolerance: 0.001
      },
      hints: [
        "Use the R1 revision method for R14-C: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown: "The sheet lists questions 1 through 32.",
      solutionLatex: "32",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R14-C",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000357",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "R14-C: Choose how the app should use the answer section.",
      promptLatex: "R1\\text{ answers}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003563-a",
          label: "A",
          bodyMarkdown:
            "The answer bank validates attempts and routes weak areas back into warmup/remediation."
        },
        {
          id: "00000007-0000-4000-8000-000000003563-b",
          label: "B",
          bodyMarkdown: "The answer bank replaces all worked solution steps."
        },
        {
          id: "00000007-0000-4000-8000-000000003563-c",
          label: "C",
          bodyMarkdown: "The answer bank is only a PDF-viewer index."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003563-a"]
      },
      hints: [
        "Use the R1 revision method for R14-C: identify the underlying algebra or calculus skill before trying to match an answer.",
        "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
      ],
      solutionMarkdown:
        "The product remains a local-first study tool, not a PDF reader.",
      solutionLatex: "\\text{validation and remediation}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ],
      tags: [
        "R1",
        "C10.P",
        "computation",
        "R14-C",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000016",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000018",
      title: "R1 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003434",
        "00000007-0000-4000-8000-000000003435",
        "00000007-0000-4000-8000-000000003441"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ],
      tags: ["R1", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000076",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000018",
      widgetKey: "revision-gauntlet",
      title: "R1: Revision Gauntlet",
      promptMarkdown:
        "Use the revision gauntlet to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000077",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000018",
      widgetKey: "revision-gauntlet",
      title: "R1: Revision Gauntlet",
      promptMarkdown:
        "Use the revision gauntlet to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000003431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003431",
      title: "R1-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003432",
      title: "R1-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003433",
      title: "R1-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003434",
      title: "R1-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003435",
      title: "R1-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003441",
      title: "R2-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003442",
      title: "R2-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003443",
      title: "R2-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003444",
      title: "R2-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003445",
      title: "R2-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003451",
      title: "R3-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003452",
      title: "R3-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003453",
      title: "R3-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003454",
      title: "R3-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003455",
      title: "R3-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003461",
      title: "R4-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003462",
      title: "R4-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003463",
      title: "R4-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003464",
      title: "R4-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003465",
      title: "R4-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003471",
      title: "R5-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003472",
      title: "R5-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003473",
      title: "R5-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003474",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003474",
      title: "R5-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003475",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003475",
      title: "R5-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003481",
      title: "R6-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003482",
      title: "R6-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003483",
      title: "R6-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003484",
      title: "R6-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003485",
      title: "R6-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003491",
      title: "R7-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003492",
      title: "R7-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003493",
      title: "R7-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003494",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003494",
      title: "R7-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003495",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003495",
      title: "R7-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003501",
      title: "R8-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003502",
      title: "R8-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003503",
      title: "R8-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003504",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003504",
      title: "R8-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003505",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003505",
      title: "R8-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003511",
      title: "R9-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003512",
      title: "R9-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003513",
      title: "R9-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003514",
      title: "R9-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003515",
      title: "R9-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003521",
      title: "R10-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003522",
      title: "R10-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003523",
      title: "R10-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003524",
      title: "R10-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003525",
      title: "R10-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003531",
      title: "R11-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003532",
      title: "R11-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003533",
      title: "R11-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003534",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003534",
      title: "R11-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003535",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003535",
      title: "R11-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003541",
      title: "R12-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003542",
      title: "R12-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003543",
      title: "R12-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003551",
      title: "R13-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003552",
      title: "R13-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003553",
      title: "R13-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003561",
      title: "R14-C R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003562",
      title: "R14-C R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003563",
      title: "R14-C R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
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
    id: "00000008-0000-4000-8000-000000000018",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "r1-boss",
    title: "R1 Boss Fight: Prerequisite algebra and calculus revision",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000018",
    questionIds: [
      "00000007-0000-4000-8000-000000003431",
      "00000007-0000-4000-8000-000000003432",
      "00000007-0000-4000-8000-000000003433",
      "00000007-0000-4000-8000-000000003435",
      "00000007-0000-4000-8000-000000003441",
      "00000007-0000-4000-8000-000000003442",
      "00000007-0000-4000-8000-000000003443",
      "00000007-0000-4000-8000-000000003445",
      "00000007-0000-4000-8000-000000003451",
      "00000007-0000-4000-8000-000000003452"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: [],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "R1",
        note: "R1"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "R1-Q#344",
      code: "R1-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003434",
        "00000007-0000-4000-8000-000000003435"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003435"
      ]
    },
    {
      leafKey: "R2-Q#345",
      code: "R2-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003441",
        "00000007-0000-4000-8000-000000003442",
        "00000007-0000-4000-8000-000000003443",
        "00000007-0000-4000-8000-000000003444",
        "00000007-0000-4000-8000-000000003445"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003441",
        "00000007-0000-4000-8000-000000003442",
        "00000007-0000-4000-8000-000000003443",
        "00000007-0000-4000-8000-000000003445"
      ]
    },
    {
      leafKey: "R3-Q#346",
      code: "R3-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003451",
        "00000007-0000-4000-8000-000000003452",
        "00000007-0000-4000-8000-000000003453",
        "00000007-0000-4000-8000-000000003454",
        "00000007-0000-4000-8000-000000003455"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003451",
        "00000007-0000-4000-8000-000000003452",
        "00000007-0000-4000-8000-000000003453",
        "00000007-0000-4000-8000-000000003455"
      ]
    },
    {
      leafKey: "R4-Q#347",
      code: "R4-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003461",
        "00000007-0000-4000-8000-000000003462",
        "00000007-0000-4000-8000-000000003463",
        "00000007-0000-4000-8000-000000003464",
        "00000007-0000-4000-8000-000000003465"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003461",
        "00000007-0000-4000-8000-000000003462",
        "00000007-0000-4000-8000-000000003463",
        "00000007-0000-4000-8000-000000003465"
      ]
    },
    {
      leafKey: "R5-Q#348",
      code: "R5-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003471",
        "00000007-0000-4000-8000-000000003472",
        "00000007-0000-4000-8000-000000003473",
        "00000007-0000-4000-8000-000000003474",
        "00000007-0000-4000-8000-000000003475"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003471",
        "00000007-0000-4000-8000-000000003472",
        "00000007-0000-4000-8000-000000003473",
        "00000007-0000-4000-8000-000000003475"
      ]
    },
    {
      leafKey: "R6-Q#349",
      code: "R6-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003481",
        "00000007-0000-4000-8000-000000003482",
        "00000007-0000-4000-8000-000000003483",
        "00000007-0000-4000-8000-000000003484",
        "00000007-0000-4000-8000-000000003485"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003481",
        "00000007-0000-4000-8000-000000003482",
        "00000007-0000-4000-8000-000000003483",
        "00000007-0000-4000-8000-000000003485"
      ]
    },
    {
      leafKey: "R7-Q#350",
      code: "R7-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003491",
        "00000007-0000-4000-8000-000000003492",
        "00000007-0000-4000-8000-000000003493",
        "00000007-0000-4000-8000-000000003494",
        "00000007-0000-4000-8000-000000003495"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003491",
        "00000007-0000-4000-8000-000000003492",
        "00000007-0000-4000-8000-000000003493",
        "00000007-0000-4000-8000-000000003495"
      ]
    },
    {
      leafKey: "R8-Q#351",
      code: "R8-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003501",
        "00000007-0000-4000-8000-000000003502",
        "00000007-0000-4000-8000-000000003503",
        "00000007-0000-4000-8000-000000003504",
        "00000007-0000-4000-8000-000000003505"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003501",
        "00000007-0000-4000-8000-000000003502",
        "00000007-0000-4000-8000-000000003503",
        "00000007-0000-4000-8000-000000003505"
      ]
    },
    {
      leafKey: "R9-Q#352",
      code: "R9-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003511",
        "00000007-0000-4000-8000-000000003512",
        "00000007-0000-4000-8000-000000003513",
        "00000007-0000-4000-8000-000000003514",
        "00000007-0000-4000-8000-000000003515"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003511",
        "00000007-0000-4000-8000-000000003512",
        "00000007-0000-4000-8000-000000003513",
        "00000007-0000-4000-8000-000000003515"
      ]
    },
    {
      leafKey: "R10-Q#353",
      code: "R10-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003521",
        "00000007-0000-4000-8000-000000003522",
        "00000007-0000-4000-8000-000000003523",
        "00000007-0000-4000-8000-000000003524",
        "00000007-0000-4000-8000-000000003525"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003521",
        "00000007-0000-4000-8000-000000003522",
        "00000007-0000-4000-8000-000000003523",
        "00000007-0000-4000-8000-000000003525"
      ]
    },
    {
      leafKey: "R11-Q#354",
      code: "R11-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003531",
        "00000007-0000-4000-8000-000000003532",
        "00000007-0000-4000-8000-000000003533",
        "00000007-0000-4000-8000-000000003534",
        "00000007-0000-4000-8000-000000003535"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003531",
        "00000007-0000-4000-8000-000000003532",
        "00000007-0000-4000-8000-000000003533",
        "00000007-0000-4000-8000-000000003535"
      ]
    },
    {
      leafKey: "R12-Q#355",
      code: "R12-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003541",
        "00000007-0000-4000-8000-000000003542",
        "00000007-0000-4000-8000-000000003543"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "revision-gauntlet",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003541",
        "00000007-0000-4000-8000-000000003542",
        "00000007-0000-4000-8000-000000003543"
      ]
    },
    {
      leafKey: "R13-Q#356",
      code: "R13-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003551",
        "00000007-0000-4000-8000-000000003552",
        "00000007-0000-4000-8000-000000003553"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "revision-gauntlet",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003551",
        "00000007-0000-4000-8000-000000003552",
        "00000007-0000-4000-8000-000000003553"
      ]
    },
    {
      leafKey: "R14-C#357",
      code: "R14-C",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003561",
        "00000007-0000-4000-8000-000000003562",
        "00000007-0000-4000-8000-000000003563"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "revision-gauntlet",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003561",
        "00000007-0000-4000-8000-000000003562",
        "00000007-0000-4000-8000-000000003563"
      ]
    }
  ]
};
