import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000003",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A2",
    strand: "algebra",
    title: "Vector Geometry",
    order: 3,
    topicIds: ["00000002-0000-4000-8000-000000000003"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A2",
        note: "A2"
      }
    ],
    summary: "Full-course study track for Vector Geometry."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000003",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A2",
    strand: "algebra",
    course: "shared",
    title: "Vector Geometry",
    summary:
      "vector norm as length in R^n and geometric distance. compute vector lengths; interpret length geometrically. dot product definition, arithmetic properties, and angle interpretation.",
    order: 3,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000002"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000037",
      "00000003-0000-4000-8000-000000000038",
      "00000003-0000-4000-8000-000000000039",
      "00000003-0000-4000-8000-000000000040",
      "00000003-0000-4000-8000-000000000041",
      "00000003-0000-4000-8000-000000000042",
      "00000003-0000-4000-8000-000000000043",
      "00000003-0000-4000-8000-000000000044",
      "00000003-0000-4000-8000-000000000045",
      "00000003-0000-4000-8000-000000000046",
      "00000003-0000-4000-8000-000000000047",
      "00000003-0000-4000-8000-000000000048",
      "00000003-0000-4000-8000-000000000049",
      "00000003-0000-4000-8000-000000000050",
      "00000003-0000-4000-8000-000000000051",
      "00000003-0000-4000-8000-000000000052",
      "00000003-0000-4000-8000-000000000053",
      "00000003-0000-4000-8000-000000000054",
      "00000003-0000-4000-8000-000000000055",
      "00000003-0000-4000-8000-000000000056",
      "00000003-0000-4000-8000-000000000057",
      "00000003-0000-4000-8000-000000000058",
      "00000003-0000-4000-8000-000000000059",
      "00000003-0000-4000-8000-000000000060",
      "00000003-0000-4000-8000-000000000061",
      "00000003-0000-4000-8000-000000000062",
      "00000003-0000-4000-8000-000000000063",
      "00000003-0000-4000-8000-000000000064",
      "00000003-0000-4000-8000-000000000065",
      "00000003-0000-4000-8000-000000000066",
      "00000003-0000-4000-8000-000000000067"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A2",
        note: "A2"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000037",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.1-T",
      title: "Topic: vector norm as length in R^n and geometric distance",
      order: 37,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000361",
        "00000007-0000-4000-8000-000000000362",
        "00000007-0000-4000-8000-000000000363",
        "00000007-0000-4000-8000-000000000364",
        "00000007-0000-4000-8000-000000000365"
      ],
      lessonMarkdown:
        "What this means:\nThe length, or norm, of a vector is the geometric size of the vector. In $\\mathbb{R}^n$, use the square-root-of-squares rule:\n\n$$\\|\\mathbf{u}\\|=\\sqrt{u_1^2+\\cdots+u_n^2}.$$\n\nDistance between points is the length of the displacement vector. If $P$ and $Q$ have position vectors $\\mathbf{p}$ and $\\mathbf{q}$, then $d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|$.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000038",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.1-C",
      title: "Worked examples: compute vector lengths",
      order: 38,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000371",
        "00000007-0000-4000-8000-000000000372",
        "00000007-0000-4000-8000-000000000373",
        "00000007-0000-4000-8000-000000000374",
        "00000007-0000-4000-8000-000000000375"
      ],
      lessonMarkdown:
        "What this means:\nLength computations are usually one of two forms: find $\\|\\mathbf{u}\\|$ directly, or first form a displacement vector and then take its length. For points, always subtract before taking the norm:\n\n$$d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|.$$\n\nThe common trap is to square coordinates of the points separately instead of squaring their differences.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000039",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.2-T",
      title:
        "Topic: dot product definition, arithmetic properties, and angle interpretation",
      order: 39,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000381",
        "00000007-0000-4000-8000-000000000382",
        "00000007-0000-4000-8000-000000000383",
        "00000007-0000-4000-8000-000000000384",
        "00000007-0000-4000-8000-000000000385"
      ],
      lessonMarkdown:
        "What this means:\nThe dot product combines two vectors into a scalar. Algebraically,\n\n$$\\mathbf{u}\\cdot\\mathbf{v}=u_1v_1+\\cdots+u_nv_n.$$\n\nGeometrically, for non-zero vectors it satisfies\n\n$$\\mathbf{u}\\cdot\\mathbf{v}=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta.$$\n\nThat formula is how the dot product detects angles, perpendicularity, and projection lengths.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000040",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.2-D",
      title: "Definitions: dot product of two vectors in R^n",
      order: 40,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000391",
        "00000007-0000-4000-8000-000000000392",
        "00000007-0000-4000-8000-000000000393",
        "00000007-0000-4000-8000-000000000394",
        "00000007-0000-4000-8000-000000000395"
      ],
      lessonMarkdown:
        "What this means:\nFor vectors in $\\mathbb{R}^n$, the dot product is\n\n$$\\mathbf{u}\\cdot\\mathbf{v}=\\sum_{i=1}^n u_iv_i.$$\n\nThe angle between non-zero vectors is defined by $\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}$ with $0\\leq\\theta\\leq\\pi$. The zero vector has no angle with another vector because the denominator would be zero.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.2-H",
      title: "Theorem/proposition family: dot product arithmetic laws",
      order: 41,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000401",
        "00000007-0000-4000-8000-000000000402",
        "00000007-0000-4000-8000-000000000403",
        "00000007-0000-4000-8000-000000000404",
        "00000007-0000-4000-8000-000000000405"
      ],
      lessonMarkdown:
        "What this means:\nThe dot product obeys arithmetic laws such as commutativity, distributivity, and scalar compatibility. The geometric formula gives major inequalities, especially Cauchy-Schwarz:\n\n$$|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|.$$\n\nThe triangle inequality follows from these ideas and controls vector lengths under addition.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.2-C",
      title: "Worked examples: calculate dot products",
      order: 42,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000411",
        "00000007-0000-4000-8000-000000000412",
        "00000007-0000-4000-8000-000000000413",
        "00000007-0000-4000-8000-000000000414",
        "00000007-0000-4000-8000-000000000415"
      ],
      lessonMarkdown:
        "What this means:\nDot product examples have a consistent order: compute the scalar dot product, compute any needed lengths, then substitute into the relevant formula. For angles use\n\n$$\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}.$$\n\nFor identities, expand both sides componentwise or use the dot product laws.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.3-T",
      title:
        "Topic: orthogonal vectors, projections, resolving components, and distances to lines",
      order: 43,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000421",
        "00000007-0000-4000-8000-000000000422",
        "00000007-0000-4000-8000-000000000423",
        "00000007-0000-4000-8000-000000000424",
        "00000007-0000-4000-8000-000000000425"
      ],
      lessonMarkdown:
        "What this means:\nOrthogonality means a zero dot product. Projection resolves a vector into a part parallel to a direction and a perpendicular remainder:\n\n$$\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}.$$\n\nDistance from a point to a line is the length of the perpendicular component from the line point to the external point.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.3-T",
      title:
        "Subtopic: applications of the dot product to orthogonality and projection",
      order: 44,
      contentType: "application",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000431",
        "00000007-0000-4000-8000-000000000432",
        "00000007-0000-4000-8000-000000000433",
        "00000007-0000-4000-8000-000000000434",
        "00000007-0000-4000-8000-000000000435"
      ],
      lessonMarkdown:
        "What this means:\nProjection is the main application of the dot product after angle-finding. It decomposes $\\mathbf{a}$ into a component parallel to $\\mathbf{b}$ and a residual component perpendicular to $\\mathbf{b}$:\n\n$$\\mathbf{a}=\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}+\\mathbf{a}_{\\perp}.$$\n\nThe residual is $\\mathbf{a}_{\\perp}=\\mathbf{a}-\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}$.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.3-T",
      title: "Subtopic: orthogonality of vectors and basis-vector orthogonality",
      order: 45,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000441",
        "00000007-0000-4000-8000-000000000442",
        "00000007-0000-4000-8000-000000000443",
        "00000007-0000-4000-8000-000000000444",
        "00000007-0000-4000-8000-000000000445"
      ],
      lessonMarkdown:
        "What this means:\nTwo vectors are orthogonal when their dot product is zero:\n\n$$\\mathbf{u}\\perp\\mathbf{v}\\iff\\mathbf{u}\\cdot\\mathbf{v}=0.$$\n\nThe standard basis vectors are mutually orthogonal because each pair has no overlapping non-zero component. This is why component formulas for lengths and dot products are so clean.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000046",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.3-T",
      title:
        "Subtopic: distance between a point and a line in R^3 via perpendicular components",
      order: 46,
      contentType: "application",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000451",
        "00000007-0000-4000-8000-000000000452",
        "00000007-0000-4000-8000-000000000453",
        "00000007-0000-4000-8000-000000000454",
        "00000007-0000-4000-8000-000000000455"
      ],
      lessonMarkdown:
        "What this means:\nFor a line with point $P$ and direction $\\mathbf{d}$, and an external point $Q$, form $\\mathbf{a}=\\overrightarrow{PQ}$. The distance from $Q$ to the line is the length of the component of $\\mathbf{a}$ perpendicular to $\\mathbf{d}$:\n\n$$d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|.$$\n\nThis formula is safest before cross products are available.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000047",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.3-D",
      title: "Definitions: orthogonality",
      order: 47,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000461",
        "00000007-0000-4000-8000-000000000462",
        "00000007-0000-4000-8000-000000000463",
        "00000007-0000-4000-8000-000000000464",
        "00000007-0000-4000-8000-000000000465"
      ],
      lessonMarkdown:
        "What this means:\nThe scalar projection of $\\mathbf{a}$ on $\\mathbf{b}$ is the signed length of the component in the $\\mathbf{b}$ direction:\n\n$$\\operatorname{scal}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\|\\mathbf{b}\\|}.$$\n\nThe vector projection is that length converted back into a vector parallel to $\\mathbf{b}$. Orthogonality and projection are both dot product tools.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000048",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.3-H",
      title:
        "Theorem/proposition family: projection uniqueness as the vector parallel to b whose residual is orthogonal to b",
      order: 48,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000471",
        "00000007-0000-4000-8000-000000000472",
        "00000007-0000-4000-8000-000000000473"
      ],
      lessonMarkdown:
        "What this means:\nThe projection coefficient is chosen so the residual is perpendicular to the projection direction. If $\\lambda\\mathbf{b}$ is the parallel part, then\n\n$$(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0.$$\n\nSolving this equation gives $\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}$, which is exactly the projection formula.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000049",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.3-C",
      title: "Worked examples: test orthogonality",
      order: 49,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000481",
        "00000007-0000-4000-8000-000000000482",
        "00000007-0000-4000-8000-000000000483",
        "00000007-0000-4000-8000-000000000484",
        "00000007-0000-4000-8000-000000000485"
      ],
      lessonMarkdown:
        "What this means:\nProjection computations ask you to find parallel and perpendicular components, then interpret the perpendicular part as a distance when geometry is involved. The key line is\n\n$$\\mathbf{a}_{\\perp}=\\mathbf{a}-\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}.$$\n\nAlways check that the perpendicular component has zero dot product with the direction vector.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000050",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.4-T",
      title:
        "Topic: cross product definition, properties, orientation, and geometric meaning",
      order: 50,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000491",
        "00000007-0000-4000-8000-000000000492",
        "00000007-0000-4000-8000-000000000493",
        "00000007-0000-4000-8000-000000000494",
        "00000007-0000-4000-8000-000000000495"
      ],
      lessonMarkdown:
        "What this means:\nThe cross product is defined for vectors in $\\mathbb{R}^3$. The vector $\\mathbf{u}\\times\\mathbf{v}$ is perpendicular to both $\\mathbf{u}$ and $\\mathbf{v}$, with direction chosen by the right-hand rule. Its magnitude is\n\n$$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\sin\\theta.$$\n\nThat magnitude is the area of the parallelogram spanned by the two vectors.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.4-T",
      title: "Subtopic: arithmetic properties of the cross product",
      order: 51,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000501",
        "00000007-0000-4000-8000-000000000502",
        "00000007-0000-4000-8000-000000000503"
      ],
      lessonMarkdown:
        "What this means:\nThe cross product is anti-commutative:\n\n$$\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u}).$$\n\nIt distributes over addition and interacts with scalar multiplication in the expected way, but it is not commutative. The order of the vectors matters for orientation.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.4-T",
      title:
        "Subtopic: geometric interpretation of the cross product as a perpendicular vector with magn...",
      order: 52,
      contentType: "theorem",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000511",
        "00000007-0000-4000-8000-000000000512",
        "00000007-0000-4000-8000-000000000513",
        "00000007-0000-4000-8000-000000000514",
        "00000007-0000-4000-8000-000000000515"
      ],
      lessonMarkdown:
        "What this means:\nThe cross product packages two geometric facts: it points perpendicular to the two input vectors, and its magnitude records the sine-area factor:\n\n$$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\sin\\theta.$$\n\nIf the vectors are parallel, $\\theta=0$ or $\\pi$, so the cross product is $\\mathbf{0}$.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.4-T",
      title: "Subtopic: areas of parallelograms and triangles from cross products",
      order: 53,
      contentType: "application",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000521",
        "00000007-0000-4000-8000-000000000522",
        "00000007-0000-4000-8000-000000000523",
        "00000007-0000-4000-8000-000000000524",
        "00000007-0000-4000-8000-000000000525"
      ],
      lessonMarkdown:
        "What this means:\nThe area of the parallelogram spanned by $\\mathbf{u}$ and $\\mathbf{v}$ is $\\|\\mathbf{u}\\times\\mathbf{v}\\|$. The triangle with those side vectors has half that area:\n\n$$A_{\\triangle}=\\frac12\\|\\mathbf{u}\\times\\mathbf{v}\\|.$$\n\nFor points, first form two side vectors from a common vertex.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.4-D",
      title: "Definitions: cross product in R^3",
      order: 54,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000531",
        "00000007-0000-4000-8000-000000000532",
        "00000007-0000-4000-8000-000000000533",
        "00000007-0000-4000-8000-000000000534",
        "00000007-0000-4000-8000-000000000535"
      ],
      lessonMarkdown:
        "What this means:\nThe cross product is a vector operation in $\\mathbb{R}^3$. The standard orientation is encoded by\n\n$$\\mathbf{i}\\times\\mathbf{j}=\\mathbf{k},\\quad \\mathbf{j}\\times\\mathbf{k}=\\mathbf{i},\\quad \\mathbf{k}\\times\\mathbf{i}=\\mathbf{j}.$$\n\nReversing the order changes the sign. The result is often called an area vector because its magnitude is an area and its direction is normal to the plane of the inputs.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.4-H",
      title: "Theorem/proposition family: cross product arithmetic properties",
      order: 55,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000541",
        "00000007-0000-4000-8000-000000000542",
        "00000007-0000-4000-8000-000000000543",
        "00000007-0000-4000-8000-000000000544",
        "00000007-0000-4000-8000-000000000545"
      ],
      lessonMarkdown:
        "What this means:\nThe cross product theorem family covers arithmetic, standard-basis products, perpendicularity, magnitude, and area formulae. A key check is\n\n$$(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0,\\quad (\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0.$$\n\nThis confirms the cross product is normal to the plane spanned by the two vectors.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000056",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.4-C",
      title: "Worked examples: compute cross products",
      order: 56,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000551",
        "00000007-0000-4000-8000-000000000552",
        "00000007-0000-4000-8000-000000000553",
        "00000007-0000-4000-8000-000000000554",
        "00000007-0000-4000-8000-000000000555"
      ],
      lessonMarkdown:
        "What this means:\nCross product computations usually ask for a perpendicular vector, a parallelogram area, or a triangle area. The computation order is: choose two vectors, compute $\\mathbf{u}\\times\\mathbf{v}$, then take the magnitude only if the question asks for area.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000057",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.5-T",
      title: "Topic: scalar triple product and signed/absolute volume",
      order: 57,
      contentType: "application",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000561",
        "00000007-0000-4000-8000-000000000562",
        "00000007-0000-4000-8000-000000000563",
        "00000007-0000-4000-8000-000000000564",
        "00000007-0000-4000-8000-000000000565"
      ],
      lessonMarkdown:
        "What this means:\nThe scalar triple product is\n\n$$[\\mathbf{a},\\mathbf{b},\\mathbf{c}]=\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c}).$$\n\nIt is a signed volume. The absolute value is the volume of the parallelepiped spanned by the three vectors. A zero scalar triple product means the three vectors are coplanar.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000058",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.5-D",
      title: "Definitions: scalar triple product",
      order: 58,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000571",
        "00000007-0000-4000-8000-000000000572",
        "00000007-0000-4000-8000-000000000573",
        "00000007-0000-4000-8000-000000000574",
        "00000007-0000-4000-8000-000000000575"
      ],
      lessonMarkdown:
        "What this means:\nThe volume of the parallelepiped spanned by three vectors in $\\mathbb{R}^3$ is\n\n$$V=|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|.$$\n\nThe sign of the scalar triple product records orientation; the absolute value records ordinary volume. If the value is zero, the vectors lie in a common plane.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000059",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.5-C",
      title: "Worked examples: compute scalar triple products",
      order: 59,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000581",
        "00000007-0000-4000-8000-000000000582",
        "00000007-0000-4000-8000-000000000583",
        "00000007-0000-4000-8000-000000000584",
        "00000007-0000-4000-8000-000000000585"
      ],
      lessonMarkdown:
        "What this means:\nScalar triple product computations can be done as a dot-cross calculation or as a determinant with the three vectors as columns. The determinant viewpoint is efficient, but the geometric meaning is still signed volume.\n\nUse $|\\det[\\mathbf{a}\\ \\mathbf{b}\\ \\mathbf{c}]|$ for parallelepiped volume.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000060",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.6-T",
      title:
        "Topic: normal vectors, Cartesian plane equations, and point-plane distances",
      order: 60,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000591",
        "00000007-0000-4000-8000-000000000592",
        "00000007-0000-4000-8000-000000000593",
        "00000007-0000-4000-8000-000000000594",
        "00000007-0000-4000-8000-000000000595"
      ],
      lessonMarkdown:
        "What this means:\nA plane in $\\mathbb{R}^3$ can be described by a point $\\mathbf{a}$ and a normal vector $\\mathbf{n}$:\n\n$$\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0.$$\n\nThe normal vector is perpendicular to every direction vector in the plane. Point-plane distance is computed by projecting the point offset onto the normal direction.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.6-T",
      title:
        "Subtopic: equations of planes in R^3 from points, normal vectors, and spanning directions",
      order: 61,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000601",
        "00000007-0000-4000-8000-000000000602",
        "00000007-0000-4000-8000-000000000603",
        "00000007-0000-4000-8000-000000000604",
        "00000007-0000-4000-8000-000000000605"
      ],
      lessonMarkdown:
        "What this means:\nWhen a plane is given by a point and two spanning directions $\\mathbf{u}$ and $\\mathbf{v}$, find a normal vector with\n\n$$\\mathbf{n}=\\mathbf{u}\\times\\mathbf{v}.$$\n\nThen use $\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0$. This converts parametric plane data into Cartesian form.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.6-T",
      title: "Subtopic: distance between a point and a plane in R^3",
      order: 62,
      contentType: "application",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000611",
        "00000007-0000-4000-8000-000000000612",
        "00000007-0000-4000-8000-000000000613",
        "00000007-0000-4000-8000-000000000614",
        "00000007-0000-4000-8000-000000000615"
      ],
      lessonMarkdown:
        "What this means:\nFor a plane through $\\mathbf{a}$ with normal $\\mathbf{n}$, the distance from point $P$ with position vector $\\mathbf{p}$ is\n\n$$d=\\frac{|\\mathbf{n}\\cdot(\\mathbf{p}-\\mathbf{a})|}{\\|\\mathbf{n}\\|}.$$\n\nFor a Cartesian plane $ax+by+cz=d_0$, the same formula becomes $\\frac{|ap_x+bp_y+cp_z-d_0|}{\\sqrt{a^2+b^2+c^2}}$.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.6-D",
      title: "Definitions: plane equation via normal vector",
      order: 63,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000621",
        "00000007-0000-4000-8000-000000000622",
        "00000007-0000-4000-8000-000000000623",
        "00000007-0000-4000-8000-000000000624",
        "00000007-0000-4000-8000-000000000625"
      ],
      lessonMarkdown:
        "What this means:\nThe Cartesian plane $ax+by+cz=d$ has normal vector $(a,b,c)$. A point lies on the plane exactly when its coordinates satisfy the equation. Distance from a point to the plane is the absolute signed normal projection divided by the normal length.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.6-C",
      title: "Worked examples: construct plane equations from points/vectors",
      order: 64,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000631",
        "00000007-0000-4000-8000-000000000632",
        "00000007-0000-4000-8000-000000000633",
        "00000007-0000-4000-8000-000000000634",
        "00000007-0000-4000-8000-000000000635"
      ],
      lessonMarkdown:
        "What this means:\nPlane computations ask you to construct an equation, convert data, or compute a distance. The point-plane distance formula for $ax+by+cz=d$ and point $(x_0,y_0,z_0)$ is\n\n$$\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}.$$\n\nThe common mistake is using a direction vector instead of a normal vector.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.7-A",
      title:
        "Application: Maple commands for dot products, cross products, projections, plane equations, an...",
      order: 65,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000641",
        "00000007-0000-4000-8000-000000000642",
        "00000007-0000-4000-8000-000000000643"
      ],
      lessonMarkdown:
        "What this means:\nMaple-style work in A2 supports dot products, cross products, projections, plane equations, and distances. The local app keeps this as a math.js-backed sandbox, so the mathematical setup still comes first. Use software to check arithmetic after writing the vector formula, such as $\\mathbf{u}\\cdot\\mathbf{v}$ or $\\mathbf{u}\\times\\mathbf{v}$.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000066",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.7-C",
      title: "Worked examples: Maple-assisted vector geometry computations",
      order: 66,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000651",
        "00000007-0000-4000-8000-000000000652",
        "00000007-0000-4000-8000-000000000653"
      ],
      lessonMarkdown:
        "What this means:\nMaple-assisted A2 computations are most useful for longer cross products, scalar triple products, and distance checks. The exam-quality workflow is still: choose the vectors, state the formula, compute, and interpret the output as a scalar, vector, area, or volume.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000067",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.P-Q",
      title:
        "Practice categories: lengths, dot products, projections, cross products, areas, scalar triple products...",
      order: 67,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000661",
        "00000007-0000-4000-8000-000000000662",
        "00000007-0000-4000-8000-000000000663"
      ],
      lessonMarkdown:
        "What this means:\nChapter 2 practice mixes lengths, dot products, projections, cross products, areas, scalar triple products, volumes, plane equations, point-line distances, point-plane distances, and Maple checks. The key exam decision is choosing the right product: dot product for angles and projections, cross product for perpendicular vectors and area, scalar triple product for volume, and a normal vector for planes.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000037",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      inventoryCode: "A2.1-T",
      kind: "definition",
      title: "A2.1 Lengths and Distance",
      bodyMarkdown:
        "What this means:\nThe length, or norm, of a vector is the geometric size of the vector. In $\\mathbb{R}^n$, use the square-root-of-squares rule:\n\n$$\\|\\mathbf{u}\\|=\\sqrt{u_1^2+\\cdots+u_n^2}.$$\n\nDistance between points is the length of the displacement vector. If $P$ and $Q$ have position vectors $\\mathbf{p}$ and $\\mathbf{q}$, then $d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|$.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\|\\mathbf{u}\\|=\\sqrt{\\mathbf{u}\\cdot\\mathbf{u}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000361",
        "00000007-0000-4000-8000-000000000362",
        "00000007-0000-4000-8000-000000000363",
        "00000007-0000-4000-8000-000000000364",
        "00000007-0000-4000-8000-000000000365"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000038",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      inventoryCode: "A2.1-C",
      kind: "computation",
      title: "A2.1 Length Computations",
      bodyMarkdown:
        "What this means:\nLength computations are usually one of two forms: find $\\|\\mathbf{u}\\|$ directly, or first form a displacement vector and then take its length. For points, always subtract before taking the norm:\n\n$$d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|.$$\n\nThe common trap is to square coordinates of the points separately instead of squaring their differences.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000371",
        "00000007-0000-4000-8000-000000000372",
        "00000007-0000-4000-8000-000000000373",
        "00000007-0000-4000-8000-000000000374",
        "00000007-0000-4000-8000-000000000375"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000039",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      inventoryCode: "A2.2-T",
      kind: "definition",
      title: "A2.2 Dot Product, Laws, and Angles",
      bodyMarkdown:
        "What this means:\nThe dot product combines two vectors into a scalar. Algebraically,\n\n$$\\mathbf{u}\\cdot\\mathbf{v}=u_1v_1+\\cdots+u_nv_n.$$\n\nGeometrically, for non-zero vectors it satisfies\n\n$$\\mathbf{u}\\cdot\\mathbf{v}=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta.$$\n\nThat formula is how the dot product detects angles, perpendicularity, and projection lengths.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\mathbf{u}\\cdot\\mathbf{v}=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000000381",
        "00000007-0000-4000-8000-000000000382",
        "00000007-0000-4000-8000-000000000383",
        "00000007-0000-4000-8000-000000000384",
        "00000007-0000-4000-8000-000000000385"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000040",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      inventoryCode: "A2.2-D",
      kind: "definition",
      title: "A2.2 Dot Product and Angle Definitions",
      bodyMarkdown:
        "What this means:\nFor vectors in $\\mathbb{R}^n$, the dot product is\n\n$$\\mathbf{u}\\cdot\\mathbf{v}=\\sum_{i=1}^n u_iv_i.$$\n\nThe angle between non-zero vectors is defined by $\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}$ with $0\\leq\\theta\\leq\\pi$. The zero vector has no angle with another vector because the denominator would be zero.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{u}\\cdot\\mathbf{v}=\\sum_{i=1}^n u_iv_i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000391",
        "00000007-0000-4000-8000-000000000392",
        "00000007-0000-4000-8000-000000000393",
        "00000007-0000-4000-8000-000000000394",
        "00000007-0000-4000-8000-000000000395"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      inventoryCode: "A2.2-H",
      kind: "theorem",
      title: "A2.2 Dot Product Theorems and Inequalities",
      bodyMarkdown:
        "What this means:\nThe dot product obeys arithmetic laws such as commutativity, distributivity, and scalar compatibility. The geometric formula gives major inequalities, especially Cauchy-Schwarz:\n\n$$|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|.$$\n\nThe triangle inequality follows from these ideas and controls vector lengths under addition.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000000401",
        "00000007-0000-4000-8000-000000000402",
        "00000007-0000-4000-8000-000000000403",
        "00000007-0000-4000-8000-000000000404",
        "00000007-0000-4000-8000-000000000405"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      inventoryCode: "A2.2-C",
      kind: "computation",
      title: "A2.2 Dot Product Computations",
      bodyMarkdown:
        "What this means:\nDot product examples have a consistent order: compute the scalar dot product, compute any needed lengths, then substitute into the relevant formula. For angles use\n\n$$\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}.$$\n\nFor identities, expand both sides componentwise or use the dot product laws.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000000411",
        "00000007-0000-4000-8000-000000000412",
        "00000007-0000-4000-8000-000000000413",
        "00000007-0000-4000-8000-000000000414",
        "00000007-0000-4000-8000-000000000415"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      inventoryCode: "A2.3-T",
      kind: "definition",
      title: "A2.3 Orthogonality, Projections, and Line Distance",
      bodyMarkdown:
        "What this means:\nOrthogonality means a zero dot product. Projection resolves a vector into a part parallel to a direction and a perpendicular remainder:\n\n$$\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}.$$\n\nDistance from a point to a line is the length of the perpendicular component from the line point to the external point.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000421",
        "00000007-0000-4000-8000-000000000422",
        "00000007-0000-4000-8000-000000000423",
        "00000007-0000-4000-8000-000000000424",
        "00000007-0000-4000-8000-000000000425"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      inventoryCode: "A2.3-T",
      kind: "application",
      title: "A2.3 Projection as a Dot Product Application",
      bodyMarkdown:
        "What this means:\nProjection is the main application of the dot product after angle-finding. It decomposes $\\mathbf{a}$ into a component parallel to $\\mathbf{b}$ and a residual component perpendicular to $\\mathbf{b}$:\n\n$$\\mathbf{a}=\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}+\\mathbf{a}_{\\perp}.$$\n\nThe residual is $\\mathbf{a}_{\\perp}=\\mathbf{a}-\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}$.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\mathbf{a}=\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}+\\mathbf{a}_{\\perp}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000431",
        "00000007-0000-4000-8000-000000000432",
        "00000007-0000-4000-8000-000000000433",
        "00000007-0000-4000-8000-000000000434",
        "00000007-0000-4000-8000-000000000435"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      inventoryCode: "A2.3-T",
      kind: "definition",
      title: "A2.3 Orthogonal Vectors and Basis Directions",
      bodyMarkdown:
        "What this means:\nTwo vectors are orthogonal when their dot product is zero:\n\n$$\\mathbf{u}\\perp\\mathbf{v}\\iff\\mathbf{u}\\cdot\\mathbf{v}=0.$$\n\nThe standard basis vectors are mutually orthogonal because each pair has no overlapping non-zero component. This is why component formulas for lengths and dot products are so clean.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{u}\\perp\\mathbf{v}\\iff\\mathbf{u}\\cdot\\mathbf{v}=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000441",
        "00000007-0000-4000-8000-000000000442",
        "00000007-0000-4000-8000-000000000443",
        "00000007-0000-4000-8000-000000000444",
        "00000007-0000-4000-8000-000000000445"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000046",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      inventoryCode: "A2.3-T",
      kind: "application",
      title: "A2.3 Distance from a Point to a Line",
      bodyMarkdown:
        "What this means:\nFor a line with point $P$ and direction $\\mathbf{d}$, and an external point $Q$, form $\\mathbf{a}=\\overrightarrow{PQ}$. The distance from $Q$ to the line is the length of the component of $\\mathbf{a}$ perpendicular to $\\mathbf{d}$:\n\n$$d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|.$$\n\nThis formula is safest before cross products are available.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000451",
        "00000007-0000-4000-8000-000000000452",
        "00000007-0000-4000-8000-000000000453",
        "00000007-0000-4000-8000-000000000454",
        "00000007-0000-4000-8000-000000000455"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000047",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      inventoryCode: "A2.3-D",
      kind: "definition",
      title: "A2.3 Projection Definitions",
      bodyMarkdown:
        "What this means:\nThe scalar projection of $\\mathbf{a}$ on $\\mathbf{b}$ is the signed length of the component in the $\\mathbf{b}$ direction:\n\n$$\\operatorname{scal}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\|\\mathbf{b}\\|}.$$\n\nThe vector projection is that length converted back into a vector parallel to $\\mathbf{b}$. Orthogonality and projection are both dot product tools.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\operatorname{scal}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\|\\mathbf{b}\\|}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000461",
        "00000007-0000-4000-8000-000000000462",
        "00000007-0000-4000-8000-000000000463",
        "00000007-0000-4000-8000-000000000464",
        "00000007-0000-4000-8000-000000000465"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000048",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      inventoryCode: "A2.3-H",
      kind: "theorem",
      title: "A2.3 Projection Uniqueness",
      bodyMarkdown:
        "What this means:\nThe projection coefficient is chosen so the residual is perpendicular to the projection direction. If $\\lambda\\mathbf{b}$ is the parallel part, then\n\n$$(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0.$$\n\nSolving this equation gives $\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}$, which is exactly the projection formula.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000000471",
        "00000007-0000-4000-8000-000000000472",
        "00000007-0000-4000-8000-000000000473"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000049",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      inventoryCode: "A2.3-C",
      kind: "computation",
      title: "A2.3 Projection and Distance Computations",
      bodyMarkdown:
        "What this means:\nProjection computations ask you to find parallel and perpendicular components, then interpret the perpendicular part as a distance when geometry is involved. The key line is\n\n$$\\mathbf{a}_{\\perp}=\\mathbf{a}-\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}.$$\n\nAlways check that the perpendicular component has zero dot product with the direction vector.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\mathbf{a}_{\\perp}=\\mathbf{a}-\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000481",
        "00000007-0000-4000-8000-000000000482",
        "00000007-0000-4000-8000-000000000483",
        "00000007-0000-4000-8000-000000000484",
        "00000007-0000-4000-8000-000000000485"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000050",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      inventoryCode: "A2.4-T",
      kind: "definition",
      title: "A2.4 Cross Product Definition and Meaning",
      bodyMarkdown:
        "What this means:\nThe cross product is defined for vectors in $\\mathbb{R}^3$. The vector $\\mathbf{u}\\times\\mathbf{v}$ is perpendicular to both $\\mathbf{u}$ and $\\mathbf{v}$, with direction chosen by the right-hand rule. Its magnitude is\n\n$$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\sin\\theta.$$\n\nThat magnitude is the area of the parallelogram spanned by the two vectors.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{u}\\times\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000491",
        "00000007-0000-4000-8000-000000000492",
        "00000007-0000-4000-8000-000000000493",
        "00000007-0000-4000-8000-000000000494",
        "00000007-0000-4000-8000-000000000495"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      inventoryCode: "A2.4-T",
      kind: "theorem",
      title: "A2.4 Cross Product Arithmetic Properties",
      bodyMarkdown:
        "What this means:\nThe cross product is anti-commutative:\n\n$$\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u}).$$\n\nIt distributes over addition and interacts with scalar multiplication in the expected way, but it is not commutative. The order of the vectors matters for orientation.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000000501",
        "00000007-0000-4000-8000-000000000502",
        "00000007-0000-4000-8000-000000000503"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      inventoryCode: "A2.4-T",
      kind: "theorem",
      title: "A2.4 Cross Product Geometry",
      bodyMarkdown:
        "What this means:\nThe cross product packages two geometric facts: it points perpendicular to the two input vectors, and its magnitude records the sine-area factor:\n\n$$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\sin\\theta.$$\n\nIf the vectors are parallel, $\\theta=0$ or $\\pi$, so the cross product is $\\mathbf{0}$.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\sin\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000511",
        "00000007-0000-4000-8000-000000000512",
        "00000007-0000-4000-8000-000000000513",
        "00000007-0000-4000-8000-000000000514",
        "00000007-0000-4000-8000-000000000515"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      inventoryCode: "A2.4-T",
      kind: "application",
      title: "A2.4 Areas from Cross Products",
      bodyMarkdown:
        "What this means:\nThe area of the parallelogram spanned by $\\mathbf{u}$ and $\\mathbf{v}$ is $\\|\\mathbf{u}\\times\\mathbf{v}\\|$. The triangle with those side vectors has half that area:\n\n$$A_{\\triangle}=\\frac12\\|\\mathbf{u}\\times\\mathbf{v}\\|.$$\n\nFor points, first form two side vectors from a common vertex.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "A_{\\triangle}=\\frac12\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000521",
        "00000007-0000-4000-8000-000000000522",
        "00000007-0000-4000-8000-000000000523",
        "00000007-0000-4000-8000-000000000524",
        "00000007-0000-4000-8000-000000000525"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      inventoryCode: "A2.4-D",
      kind: "definition",
      title: "A2.4 Cross Product Definitions",
      bodyMarkdown:
        "What this means:\nThe cross product is a vector operation in $\\mathbb{R}^3$. The standard orientation is encoded by\n\n$$\\mathbf{i}\\times\\mathbf{j}=\\mathbf{k},\\quad \\mathbf{j}\\times\\mathbf{k}=\\mathbf{i},\\quad \\mathbf{k}\\times\\mathbf{i}=\\mathbf{j}.$$\n\nReversing the order changes the sign. The result is often called an area vector because its magnitude is an area and its direction is normal to the plane of the inputs.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{i}\\times\\mathbf{j}=\\mathbf{k}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000531",
        "00000007-0000-4000-8000-000000000532",
        "00000007-0000-4000-8000-000000000533",
        "00000007-0000-4000-8000-000000000534",
        "00000007-0000-4000-8000-000000000535"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      inventoryCode: "A2.4-H",
      kind: "theorem",
      title: "A2.4 Cross Product Theorem Family",
      bodyMarkdown:
        "What this means:\nThe cross product theorem family covers arithmetic, standard-basis products, perpendicularity, magnitude, and area formulae. A key check is\n\n$$(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0,\\quad (\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0.$$\n\nThis confirms the cross product is normal to the plane spanned by the two vectors.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000000541",
        "00000007-0000-4000-8000-000000000542",
        "00000007-0000-4000-8000-000000000543",
        "00000007-0000-4000-8000-000000000544",
        "00000007-0000-4000-8000-000000000545"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000056",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      inventoryCode: "A2.4-C",
      kind: "computation",
      title: "A2.4 Cross Product Computations",
      bodyMarkdown:
        "What this means:\nCross product computations usually ask for a perpendicular vector, a parallelogram area, or a triangle area. The computation order is: choose two vectors, compute $\\mathbf{u}\\times\\mathbf{v}$, then take the magnitude only if the question asks for area.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000551",
        "00000007-0000-4000-8000-000000000552",
        "00000007-0000-4000-8000-000000000553",
        "00000007-0000-4000-8000-000000000554",
        "00000007-0000-4000-8000-000000000555"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000057",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      inventoryCode: "A2.5-T",
      kind: "application",
      title: "A2.5 Scalar Triple Product and Volume",
      bodyMarkdown:
        "What this means:\nThe scalar triple product is\n\n$$[\\mathbf{a},\\mathbf{b},\\mathbf{c}]=\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c}).$$\n\nIt is a signed volume. The absolute value is the volume of the parallelepiped spanned by the three vectors. A zero scalar triple product means the three vectors are coplanar.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "[\\mathbf{a},\\mathbf{b},\\mathbf{c}]=\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "scalar-triple-volume",
      questionIds: [
        "00000007-0000-4000-8000-000000000561",
        "00000007-0000-4000-8000-000000000562",
        "00000007-0000-4000-8000-000000000563",
        "00000007-0000-4000-8000-000000000564",
        "00000007-0000-4000-8000-000000000565"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000058",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      inventoryCode: "A2.5-D",
      kind: "definition",
      title: "A2.5 Volume Definitions",
      bodyMarkdown:
        "What this means:\nThe volume of the parallelepiped spanned by three vectors in $\\mathbb{R}^3$ is\n\n$$V=|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|.$$\n\nThe sign of the scalar triple product records orientation; the absolute value records ordinary volume. If the value is zero, the vectors lie in a common plane.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "V=|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "scalar-triple-volume",
      questionIds: [
        "00000007-0000-4000-8000-000000000571",
        "00000007-0000-4000-8000-000000000572",
        "00000007-0000-4000-8000-000000000573",
        "00000007-0000-4000-8000-000000000574",
        "00000007-0000-4000-8000-000000000575"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000059",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      inventoryCode: "A2.5-C",
      kind: "computation",
      title: "A2.5 Triple Product Computations",
      bodyMarkdown:
        "What this means:\nScalar triple product computations can be done as a dot-cross calculation or as a determinant with the three vectors as columns. The determinant viewpoint is efficient, but the geometric meaning is still signed volume.\n\nUse $|\\det[\\mathbf{a}\\ \\mathbf{b}\\ \\mathbf{c}]|$ for parallelepiped volume.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\det[\\mathbf{a}\\ \\mathbf{b}\\ \\mathbf{c}]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "scalar-triple-volume",
      questionIds: [
        "00000007-0000-4000-8000-000000000581",
        "00000007-0000-4000-8000-000000000582",
        "00000007-0000-4000-8000-000000000583",
        "00000007-0000-4000-8000-000000000584",
        "00000007-0000-4000-8000-000000000585"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000060",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      inventoryCode: "A2.6-T",
      kind: "definition",
      title: "A2.6 Normal Vectors, Planes, and Distances",
      bodyMarkdown:
        "What this means:\nA plane in $\\mathbb{R}^3$ can be described by a point $\\mathbf{a}$ and a normal vector $\\mathbf{n}$:\n\n$$\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0.$$\n\nThe normal vector is perpendicular to every direction vector in the plane. Point-plane distance is computed by projecting the point offset onto the normal direction.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "point-plane-distance",
      questionIds: [
        "00000007-0000-4000-8000-000000000591",
        "00000007-0000-4000-8000-000000000592",
        "00000007-0000-4000-8000-000000000593",
        "00000007-0000-4000-8000-000000000594",
        "00000007-0000-4000-8000-000000000595"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      inventoryCode: "A2.6-T",
      kind: "definition",
      title: "A2.6 Plane Equations from Points and Directions",
      bodyMarkdown:
        "What this means:\nWhen a plane is given by a point and two spanning directions $\\mathbf{u}$ and $\\mathbf{v}$, find a normal vector with\n\n$$\\mathbf{n}=\\mathbf{u}\\times\\mathbf{v}.$$\n\nThen use $\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0$. This converts parametric plane data into Cartesian form.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{n}=\\mathbf{u}\\times\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000601",
        "00000007-0000-4000-8000-000000000602",
        "00000007-0000-4000-8000-000000000603",
        "00000007-0000-4000-8000-000000000604",
        "00000007-0000-4000-8000-000000000605"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      inventoryCode: "A2.6-T",
      kind: "application",
      title: "A2.6 Distance from a Point to a Plane",
      bodyMarkdown:
        "What this means:\nFor a plane through $\\mathbf{a}$ with normal $\\mathbf{n}$, the distance from point $P$ with position vector $\\mathbf{p}$ is\n\n$$d=\\frac{|\\mathbf{n}\\cdot(\\mathbf{p}-\\mathbf{a})|}{\\|\\mathbf{n}\\|}.$$\n\nFor a Cartesian plane $ax+by+cz=d_0$, the same formula becomes $\\frac{|ap_x+bp_y+cp_z-d_0|}{\\sqrt{a^2+b^2+c^2}}$.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "d=\\frac{|\\mathbf{n}\\cdot(\\mathbf{p}-\\mathbf{a})|}{\\|\\mathbf{n}\\|}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000611",
        "00000007-0000-4000-8000-000000000612",
        "00000007-0000-4000-8000-000000000613",
        "00000007-0000-4000-8000-000000000614",
        "00000007-0000-4000-8000-000000000615"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      inventoryCode: "A2.6-D",
      kind: "definition",
      title: "A2.6 Plane and Distance Definitions",
      bodyMarkdown:
        "What this means:\nThe Cartesian plane $ax+by+cz=d$ has normal vector $(a,b,c)$. A point lies on the plane exactly when its coordinates satisfy the equation. Distance from a point to the plane is the absolute signed normal projection divided by the normal length.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "ax+by+cz=d",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000621",
        "00000007-0000-4000-8000-000000000622",
        "00000007-0000-4000-8000-000000000623",
        "00000007-0000-4000-8000-000000000624",
        "00000007-0000-4000-8000-000000000625"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      inventoryCode: "A2.6-C",
      kind: "computation",
      title: "A2.6 Plane and Distance Computations",
      bodyMarkdown:
        "What this means:\nPlane computations ask you to construct an equation, convert data, or compute a distance. The point-plane distance formula for $ax+by+cz=d$ and point $(x_0,y_0,z_0)$ is\n\n$$\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}.$$\n\nThe common mistake is using a direction vector instead of a normal vector.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "point-plane-distance",
      questionIds: [
        "00000007-0000-4000-8000-000000000631",
        "00000007-0000-4000-8000-000000000632",
        "00000007-0000-4000-8000-000000000633",
        "00000007-0000-4000-8000-000000000634",
        "00000007-0000-4000-8000-000000000635"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      inventoryCode: "A2.7-A",
      kind: "application",
      title: "A2.7 Maple-Style Vector Geometry Commands",
      bodyMarkdown:
        "What this means:\nMaple-style work in A2 supports dot products, cross products, projections, plane equations, and distances. The local app keeps this as a math.js-backed sandbox, so the mathematical setup still comes first. Use software to check arithmetic after writing the vector formula, such as $\\mathbf{u}\\cdot\\mathbf{v}$ or $\\mathbf{u}\\times\\mathbf{v}$.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{u}\\cdot\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000641",
        "00000007-0000-4000-8000-000000000642",
        "00000007-0000-4000-8000-000000000643"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000066",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      inventoryCode: "A2.7-C",
      kind: "computation",
      title: "A2.7 Maple-Assisted Geometry Computations",
      bodyMarkdown:
        "What this means:\nMaple-assisted A2 computations are most useful for longer cross products, scalar triple products, and distance checks. The exam-quality workflow is still: choose the vectors, state the formula, compute, and interpret the output as a scalar, vector, area, or volume.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{n}=\\mathbf{u}\\times\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000651",
        "00000007-0000-4000-8000-000000000652",
        "00000007-0000-4000-8000-000000000653"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000067",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      inventoryCode: "A2.P-Q",
      kind: "computation",
      title: "A2 Practice Strategy",
      bodyMarkdown:
        "What this means:\nChapter 2 practice mixes lengths, dot products, projections, cross products, areas, scalar triple products, volumes, plane equations, point-line distances, point-plane distances, and Maple checks. The key exam decision is choosing the right product: dot product for angles and projections, cross product for perpendicular vectors and area, scalar triple product for volume, and a normal vector for planes.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000661",
        "00000007-0000-4000-8000-000000000662",
        "00000007-0000-4000-8000-000000000663"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000037",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      inventoryCode: "A2.1-T",
      title: "Compute a vector length",
      promptMarkdown:
        "Goal: Find the length of $\\mathbf{u}=(2,-3,6)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: vector norm as length in R^n and geometric distance.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $\\|\\mathbf{u}\\|=\\sqrt{2^2+(-3)^2+6^2}$.",
        "Add the squares: $4+9+36=49$.",
        "Therefore $\\|\\mathbf{u}\\|=\\sqrt{49}=7$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "Length is a scalar. Keep it separate from the vector whose size it measures.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000038",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      inventoryCode: "A2.1-C",
      title: "Compute distance between two points",
      promptMarkdown:
        "Goal: Find the distance from $P=(1,2,-1)$ to $Q=(4,-2,1)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: compute vector lengths; interpret length geometrically.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute the displacement $\\mathbf{q}-\\mathbf{p}=(3,-4,2)$.",
        "Take its length: $\\sqrt{3^2+(-4)^2+2^2}$.",
        "The distance is $\\sqrt{29}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "Distance is the norm of endpoint minus start point, so the order only affects the displacement direction, not the distance.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000039",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      inventoryCode: "A2.2-T",
      title: "Find an angle using the dot product",
      promptMarkdown:
        "Goal: Find the angle between $\\mathbf{u}=(1,2,2)$ and $\\mathbf{v}=(2,0,1)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: dot product definition, arithmetic properties, and angle interpretation.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute $\\mathbf{u}\\cdot\\mathbf{v}=1\\cdot2+2\\cdot0+2\\cdot1=4$.",
        "Compute $\\|\\mathbf{u}\\|=3$ and $\\|\\mathbf{v}\\|=\\sqrt{5}$.",
        "Use $\\cos\\theta=\\frac{4}{3\\sqrt{5}}$.",
        "Therefore $\\theta=\\cos^{-1}\\left(\\frac{4}{3\\sqrt{5}}\\right)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "The dot product gives the cosine of the angle only after dividing by both vector lengths.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000040",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      inventoryCode: "A2.2-D",
      title: "Calculate a dot product",
      promptMarkdown:
        "Goal: Calculate $(3,-1,4)\\cdot(2,5,-2)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: dot product of two vectors in R^n; angle between non-zero vectors.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Multiply matching components.",
        "$(3,-1,4)\\cdot(2,5,-2)=3\\cdot2+(-1)\\cdot5+4\\cdot(-2)$.",
        "The result is $6-5-8=-7$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown: "The dot product is a scalar, not a vector.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      inventoryCode: "A2.2-H",
      title: "Verify Cauchy-Schwarz in a case",
      promptMarkdown:
        "Goal: Check Cauchy-Schwarz for $\\mathbf{u}=(1,2)$ and $\\mathbf{v}=(2,-1)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute $\\mathbf{u}\\cdot\\mathbf{v}=1\\cdot2+2\\cdot(-1)=0$.",
        "Compute $\\|\\mathbf{u}\\|=\\sqrt{5}$ and $\\|\\mathbf{v}\\|=\\sqrt{5}$.",
        "The inequality says $|0|\\leq5$, which is true.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "When proving or using inequalities, keep the absolute value on the dot product.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      inventoryCode: "A2.2-C",
      title: "Use dot product to test an angle",
      promptMarkdown:
        "Goal: Determine whether $(1,1,0)$ and $(1,-1,2)$ are perpendicular. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: calculate dot products; use dot product to find angles; verify dot product identities.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute the dot product: $1\\cdot1+1\\cdot(-1)+0\\cdot2=0$.",
        "Both vectors are non-zero.",
        "A zero dot product means the vectors are perpendicular.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "Orthogonality is a dot product test: non-zero vectors are perpendicular exactly when their dot product is zero.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      inventoryCode: "A2.3-T",
      title: "Project one vector onto another",
      promptMarkdown:
        "Goal: Find $\\operatorname{proj}_{(1,2,0)}(3,0,1)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: orthogonal vectors, projections, resolving components, and distances to lines.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Let $\\mathbf{a}=(3,0,1)$ and $\\mathbf{b}=(1,2,0)$.",
        "Compute $\\mathbf{a}\\cdot\\mathbf{b}=3$ and $\\mathbf{b}\\cdot\\mathbf{b}=5$.",
        "The projection is $\\frac{3}{5}(1,2,0)$.",
        "So $\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\left(\\frac35,\\frac65,0\\right)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "The denominator is $\\mathbf{b}\\cdot\\mathbf{b}$, not $\\|\\mathbf{b}\\|$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      inventoryCode: "A2.3-T",
      title: "Find a perpendicular residual",
      promptMarkdown:
        "Goal: For $\\mathbf{a}=(3,0,1)$ and $\\mathbf{b}=(1,2,0)$, find the residual after projecting $\\mathbf{a}$ onto $\\mathbf{b}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: applications of the dot product to orthogonality and projection.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "From the projection calculation, $\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\left(\\frac35,\\frac65,0\\right)$.",
        "Subtract from $\\mathbf{a}$.",
        "$\\mathbf{a}_{\\perp}=\\left(3,0,1\\right)-\\left(\\frac35,\\frac65,0\\right)$.",
        "Thus $\\mathbf{a}_{\\perp}=\\left(\\frac{12}{5},-\\frac65,1\\right)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "Check the result by confirming $\\mathbf{a}_{\\perp}\\cdot\\mathbf{b}=0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      inventoryCode: "A2.3-T",
      title: "Find a missing component for orthogonality",
      promptMarkdown:
        "Goal: Find $k$ so that $(2,k,1)$ is orthogonal to $(3,-1,4)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: orthogonality of vectors and basis-vector orthogonality.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Set the dot product equal to zero.",
        "$(2,k,1)\\cdot(3,-1,4)=6-k+4$.",
        "Solve $10-k=0$.",
        "Thus $k=10$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown: "Orthogonality problems often become one scalar equation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000046",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      inventoryCode: "A2.3-T",
      title: "Compute point-line distance",
      promptMarkdown:
        "Goal: Find the distance from $Q=(1,2,2)$ to the line through $P=(1,0,0)$ in direction $(0,1,0)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: distance between a point and a line in R^3 via perpendicular components.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute $\\mathbf{a}=\\overrightarrow{PQ}=(0,2,2)$.",
        "Project onto $\\mathbf{d}=(0,1,0)$: $\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}=(0,2,0)$.",
        "The perpendicular component is $(0,2,2)-(0,2,0)=(0,0,2)$.",
        "The distance is $2$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "Use the vector from the line to the point, then remove the parallel part.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000047",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      inventoryCode: "A2.3-D",
      title: "Compare scalar and vector projections",
      promptMarkdown:
        "Goal: For $\\mathbf{a}=(3,4)$ and $\\mathbf{b}=(1,0)$, find the scalar and vector projection of $\\mathbf{a}$ on $\\mathbf{b}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: orthogonality; scalar projection; vector projection; point-line distance in R^3.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The scalar projection is $\\frac{(3,4)\\cdot(1,0)}{\\|(1,0)\\|}=3$.",
        "The vector projection is $3(1,0)=(3,0)$.",
        "The residual is $(0,4)$, perpendicular to $\\mathbf{b}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "Scalar projection is a number; vector projection is a vector.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000048",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      inventoryCode: "A2.3-H",
      title: "Derive the projection coefficient",
      promptMarkdown:
        "Goal: Derive the coefficient $\\lambda$ for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: projection uniqueness as the vector parallel to b whose residual is orthogonal to b.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Require the residual to be orthogonal: $(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0$.",
        "Expand: $\\mathbf{a}\\cdot\\mathbf{b}-\\lambda(\\mathbf{b}\\cdot\\mathbf{b})=0$.",
        "Solve for $\\lambda$: $\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "Projection is not a memorised trick; it is the unique parallel vector whose error is perpendicular.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000049",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      inventoryCode: "A2.3-C",
      title: "Decompose into parallel and perpendicular parts",
      promptMarkdown:
        "Goal: Decompose $\\mathbf{a}=(2,3)$ into parts parallel and perpendicular to $\\mathbf{b}=(1,1)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{5}{2}(1,1)=\\left(\\frac52,\\frac52\\right)$.",
        "The perpendicular part is $(2,3)-\\left(\\frac52,\\frac52\\right)=\\left(-\\frac12,\\frac12\\right)$.",
        "Check: $\\left(-\\frac12,\\frac12\\right)\\cdot(1,1)=0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "A projection answer is incomplete unless you know which part is parallel and which part is perpendicular.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000050",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      inventoryCode: "A2.4-T",
      title: "Compute a cross product",
      promptMarkdown:
        "Goal: Find $(1,2,3)\\times(0,1,4)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: cross product definition, properties, orientation, and geometric meaning.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $\\mathbf{u}\\times\\mathbf{v}=(u_2v_3-u_3v_2,u_3v_1-u_1v_3,u_1v_2-u_2v_1)$.",
        "Compute $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)$.",
        "The result is $(5,-4,1)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "Check a cross product by dotting it with both original vectors; both dot products should be zero.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      inventoryCode: "A2.4-T",
      title: "Use anti-commutativity",
      promptMarkdown:
        "Goal: If $\\mathbf{u}\\times\\mathbf{v}=(2,-1,5)$, find $\\mathbf{v}\\times\\mathbf{u}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: arithmetic properties of the cross product.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Reverse the order of the cross product.",
        "Use $\\mathbf{v}\\times\\mathbf{u}=-(\\mathbf{u}\\times\\mathbf{v})$.",
        "Therefore $\\mathbf{v}\\times\\mathbf{u}=(-2,1,-5)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown: "Changing the order changes the sign of the cross product.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      inventoryCode: "A2.4-T",
      title: "Detect parallel vectors with a cross product",
      promptMarkdown:
        "Goal: Use the cross product idea to classify $(1,2,3)$ and $(2,4,6)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The second vector is $2(1,2,3)$.",
        "The vectors are parallel, so the sine of the angle between them is zero.",
        "Therefore their cross product is $\\mathbf{0}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "A zero cross product for non-zero vectors means the vectors are parallel.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      inventoryCode: "A2.4-T",
      title: "Find a triangle area",
      promptMarkdown:
        "Goal: Find the area of the triangle with vertices $A=(0,0,0)$, $B=(1,2,0)$, and $C=(0,1,2)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: areas of parallelograms and triangles from cross products.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use side vectors $\\overrightarrow{AB}=(1,2,0)$ and $\\overrightarrow{AC}=(0,1,2)$.",
        "$\\overrightarrow{AB}\\times\\overrightarrow{AC}=(4,-2,1)$.",
        "The parallelogram area is $\\sqrt{4^2+(-2)^2+1^2}=\\sqrt{21}$.",
        "The triangle area is $\\frac{\\sqrt{21}}{2}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown: "Use half the cross-product magnitude for a triangle.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      inventoryCode: "A2.4-D",
      title: "Use standard basis orientation",
      promptMarkdown:
        "Goal: Find $\\mathbf{j}\\times\\mathbf{i}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: cross product in R^3; right-hand orientation; area vector.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Known orientation gives $\\mathbf{i}\\times\\mathbf{j}=\\mathbf{k}$.",
        "Reverse the order to change the sign.",
        "Thus $\\mathbf{j}\\times\\mathbf{i}=-\\mathbf{k}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "Right-hand orientation is part of the definition, not a diagram-only convention.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      inventoryCode: "A2.4-H",
      title: "Verify perpendicularity of a cross product",
      promptMarkdown:
        "Goal: For $(1,2,3)\\times(0,1,4)=(5,-4,1)$, verify perpendicularity to $(1,2,3)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute $(5,-4,1)\\cdot(1,2,3)$.",
        "The dot product is $5-8+3=0$.",
        "Therefore $(5,-4,1)$ is perpendicular to $(1,2,3)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "Dot-product checks are a fast way to catch cross-product arithmetic errors.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000056",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      inventoryCode: "A2.4-C",
      title: "Find a perpendicular vector",
      promptMarkdown:
        "Goal: Find a vector perpendicular to $(1,1,0)$ and $(2,0,1)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute the cross product $(1,1,0)\\times(2,0,1)$.",
        "The result is $(1,-1,-2)$.",
        "This vector is perpendicular to both input vectors.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "Any non-zero scalar multiple of the cross product is also a valid perpendicular vector.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000057",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      inventoryCode: "A2.5-T",
      title: "Compute a scalar triple product",
      promptMarkdown:
        "Goal: Compute $\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})$ for $\\mathbf{a}=(1,0,2)$, $\\mathbf{b}=(0,1,1)$, and $\\mathbf{c}=(2,1,0)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: scalar triple product and signed/absolute volume.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "First compute $\\mathbf{b}\\times\\mathbf{c}=(-1,2,-2)$.",
        "Dot with $\\mathbf{a}$: $(1,0,2)\\cdot(-1,2,-2)$.",
        "The scalar triple product is $-1+0-4=-5$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown: "The parallelepiped volume is $|-5|=5$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000058",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      inventoryCode: "A2.5-D",
      title: "Detect coplanarity",
      promptMarkdown:
        "Goal: Show that $(1,0,0)$, $(0,1,0)$, and $(2,3,0)$ are coplanar. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: scalar triple product; parallelepiped volume.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute $(0,1,0)\\times(2,3,0)=(0,0,-2)$.",
        "Dot with $(1,0,0)$ to get 0.",
        "The scalar triple product is zero.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "A zero scalar triple product means zero volume, so the vectors are coplanar.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000059",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      inventoryCode: "A2.5-C",
      title: "Find a parallelepiped volume",
      promptMarkdown:
        "Goal: Find the volume spanned by $(1,0,2)$, $(0,1,1)$, and $(2,1,0)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: compute scalar triple products; find volumes of parallelepipeds; detect coplanarity.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "From the scalar triple product calculation, the signed value is $-5$.",
        "Volume uses the absolute value.",
        "Therefore the volume is $5$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "Do not report a negative ordinary volume; use the absolute value.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000060",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      inventoryCode: "A2.6-T",
      title: "Build a plane from a point and normal",
      promptMarkdown:
        "Goal: Find the plane through $(1,2,0)$ with normal $(3,-1,2)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: normal vectors, Cartesian plane equations, and point-plane distances.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0$.",
        "$(3,-1,2)\\cdot((x,y,z)-(1,2,0))=0$.",
        "Expand: $3(x-1)-(y-2)+2z=0$.",
        "The Cartesian equation is $3x-y+2z=1$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "A normal vector gives the coefficients of the Cartesian plane equation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      inventoryCode: "A2.6-T",
      title: "Convert spanning directions to a plane equation",
      promptMarkdown:
        "Goal: Find a Cartesian equation for the plane through $(1,0,0)$ with directions $(1,1,0)$ and $(0,1,2)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: equations of planes in R^3 from points, normal vectors, and spanning directions.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute the normal: $(1,1,0)\\times(0,1,2)=(2,-2,1)$.",
        "Use the point $(1,0,0)$.",
        "$(2,-2,1)\\cdot((x,y,z)-(1,0,0))=0$.",
        "So $2x-2y+z=2$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "The cross product turns two in-plane directions into a normal vector.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      inventoryCode: "A2.6-T",
      title: "Compute point-plane distance",
      promptMarkdown:
        "Goal: Find the distance from $(1,2,3)$ to the plane $2x-y+2z=4$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: distance between a point and a plane in R^3.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use normal $\\mathbf{n}=(2,-1,2)$.",
        "Compute $|2(1)-2+2(3)-4|=|2|=2$.",
        "Compute $\\|\\mathbf{n}\\|=\\sqrt{2^2+(-1)^2+2^2}=3$.",
        "The distance is $\\frac{2}{3}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown: "The absolute value makes distance non-negative.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      inventoryCode: "A2.6-D",
      title: "Read a normal vector from a plane",
      promptMarkdown:
        "Goal: For the plane $4x-y+3z=7$, state a normal vector. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: plane equation via normal vector; distance from point to plane.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Read the coefficients of $x$, $y$, and $z$.",
        "A normal vector is $(4,-1,3)$.",
        "Any non-zero scalar multiple of this vector is also normal.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown: "Plane coefficients are normal-vector components.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      inventoryCode: "A2.6-C",
      title: "Distance from a point to a Cartesian plane",
      promptMarkdown:
        "Goal: Find the distance from $(0,1,2)$ to $x+2y+2z=3$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: construct plane equations from points/vectors; convert plane data; compute point-plane distance.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Substitute the point: $0+2(1)+2(2)-3=3$.",
        "Take absolute value: $|3|=3$.",
        "Compute the normal length: $\\sqrt{1^2+2^2+2^2}=3$.",
        "The distance is $1$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown: "Use the normal length in the denominator.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      inventoryCode: "A2.7-A",
      title: "Check a dot product with software",
      promptMarkdown:
        "Goal: Use a Maple-style workflow to check $(1,2,3)\\cdot(4,0,-1)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Maple commands for dot products, cross products, projections, plane equations, and distances.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Set up the mathematical calculation: $1\\cdot4+2\\cdot0+3\\cdot(-1)$.",
        "The value is $1$.",
        "A software check should reproduce this scalar, not replace the setup.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "For exam work, show the dot product expression before relying on a computed value.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000066",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      inventoryCode: "A2.7-C",
      title: "Check a plane normal with software",
      promptMarkdown:
        "Goal: Use a Maple-style check for the normal to directions $(1,1,0)$ and $(0,1,2)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Maple-assisted vector geometry computations.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Mathematically, compute $(1,1,0)\\times(0,1,2)$.",
        "The result is $(2,-2,1)$.",
        "Software can verify the cross product, then dot checks confirm it is perpendicular to both directions.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "A software normal is useful only after you know why a normal is needed.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000067",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      inventoryCode: "A2.P-Q",
      title: "Choose the right A2 tool",
      promptMarkdown:
        "Goal: A problem asks for the area of a triangle in $\\mathbb{R}^3$. What product should you use first? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: lengths, dot products, projections, cross products, areas, scalar triple products, volumes, planes, distances, Maple.",
        "Write the formal anchor before calculating: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Form two side vectors from a common vertex.",
        "Compute their cross product.",
        "Take half the magnitude for the triangle area.",
        "Use the dot product only as a check for perpendicularity, not as the area calculation.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Using a line direction vector where a plane normal is required."
      ],
      conclusionMarkdown:
        "A2 exam fluency is mostly product selection followed by careful vector arithmetic.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000037",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      inventoryCode: "A2.1-T",
      title: "Practice set: A2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000361",
        "00000007-0000-4000-8000-000000000362",
        "00000007-0000-4000-8000-000000000363",
        "00000007-0000-4000-8000-000000000364",
        "00000007-0000-4000-8000-000000000365"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000038",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      inventoryCode: "A2.1-C",
      title: "Practice set: A2.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000371",
        "00000007-0000-4000-8000-000000000372",
        "00000007-0000-4000-8000-000000000373",
        "00000007-0000-4000-8000-000000000374",
        "00000007-0000-4000-8000-000000000375"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000039",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      inventoryCode: "A2.2-T",
      title: "Practice set: A2.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000381",
        "00000007-0000-4000-8000-000000000382",
        "00000007-0000-4000-8000-000000000383",
        "00000007-0000-4000-8000-000000000384",
        "00000007-0000-4000-8000-000000000385"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000040",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      inventoryCode: "A2.2-D",
      title: "Practice set: A2.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000391",
        "00000007-0000-4000-8000-000000000392",
        "00000007-0000-4000-8000-000000000393",
        "00000007-0000-4000-8000-000000000394",
        "00000007-0000-4000-8000-000000000395"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      inventoryCode: "A2.2-H",
      title: "Practice set: A2.2-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000401",
        "00000007-0000-4000-8000-000000000402",
        "00000007-0000-4000-8000-000000000403",
        "00000007-0000-4000-8000-000000000404",
        "00000007-0000-4000-8000-000000000405"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      inventoryCode: "A2.2-C",
      title: "Practice set: A2.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000411",
        "00000007-0000-4000-8000-000000000412",
        "00000007-0000-4000-8000-000000000413",
        "00000007-0000-4000-8000-000000000414",
        "00000007-0000-4000-8000-000000000415"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      inventoryCode: "A2.3-T",
      title: "Practice set: A2.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000421",
        "00000007-0000-4000-8000-000000000422",
        "00000007-0000-4000-8000-000000000423",
        "00000007-0000-4000-8000-000000000424",
        "00000007-0000-4000-8000-000000000425"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      inventoryCode: "A2.3-T",
      title: "Practice set: A2.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000431",
        "00000007-0000-4000-8000-000000000432",
        "00000007-0000-4000-8000-000000000433",
        "00000007-0000-4000-8000-000000000434",
        "00000007-0000-4000-8000-000000000435"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      inventoryCode: "A2.3-T",
      title: "Practice set: A2.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000441",
        "00000007-0000-4000-8000-000000000442",
        "00000007-0000-4000-8000-000000000443",
        "00000007-0000-4000-8000-000000000444",
        "00000007-0000-4000-8000-000000000445"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000046",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      inventoryCode: "A2.3-T",
      title: "Practice set: A2.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000451",
        "00000007-0000-4000-8000-000000000452",
        "00000007-0000-4000-8000-000000000453",
        "00000007-0000-4000-8000-000000000454",
        "00000007-0000-4000-8000-000000000455"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000047",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      inventoryCode: "A2.3-D",
      title: "Practice set: A2.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000461",
        "00000007-0000-4000-8000-000000000462",
        "00000007-0000-4000-8000-000000000463",
        "00000007-0000-4000-8000-000000000464",
        "00000007-0000-4000-8000-000000000465"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000048",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      inventoryCode: "A2.3-H",
      title: "Practice set: A2.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000471",
        "00000007-0000-4000-8000-000000000472",
        "00000007-0000-4000-8000-000000000473"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000049",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      inventoryCode: "A2.3-C",
      title: "Practice set: A2.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000481",
        "00000007-0000-4000-8000-000000000482",
        "00000007-0000-4000-8000-000000000483",
        "00000007-0000-4000-8000-000000000484",
        "00000007-0000-4000-8000-000000000485"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000050",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      inventoryCode: "A2.4-T",
      title: "Practice set: A2.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000491",
        "00000007-0000-4000-8000-000000000492",
        "00000007-0000-4000-8000-000000000493",
        "00000007-0000-4000-8000-000000000494",
        "00000007-0000-4000-8000-000000000495"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      inventoryCode: "A2.4-T",
      title: "Practice set: A2.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000501",
        "00000007-0000-4000-8000-000000000502",
        "00000007-0000-4000-8000-000000000503"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      inventoryCode: "A2.4-T",
      title: "Practice set: A2.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000511",
        "00000007-0000-4000-8000-000000000512",
        "00000007-0000-4000-8000-000000000513",
        "00000007-0000-4000-8000-000000000514",
        "00000007-0000-4000-8000-000000000515"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      inventoryCode: "A2.4-T",
      title: "Practice set: A2.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000521",
        "00000007-0000-4000-8000-000000000522",
        "00000007-0000-4000-8000-000000000523",
        "00000007-0000-4000-8000-000000000524",
        "00000007-0000-4000-8000-000000000525"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      inventoryCode: "A2.4-D",
      title: "Practice set: A2.4-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000531",
        "00000007-0000-4000-8000-000000000532",
        "00000007-0000-4000-8000-000000000533",
        "00000007-0000-4000-8000-000000000534",
        "00000007-0000-4000-8000-000000000535"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      inventoryCode: "A2.4-H",
      title: "Practice set: A2.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000541",
        "00000007-0000-4000-8000-000000000542",
        "00000007-0000-4000-8000-000000000543",
        "00000007-0000-4000-8000-000000000544",
        "00000007-0000-4000-8000-000000000545"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000056",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      inventoryCode: "A2.4-C",
      title: "Practice set: A2.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000551",
        "00000007-0000-4000-8000-000000000552",
        "00000007-0000-4000-8000-000000000553",
        "00000007-0000-4000-8000-000000000554",
        "00000007-0000-4000-8000-000000000555"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000057",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      inventoryCode: "A2.5-T",
      title: "Practice set: A2.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000561",
        "00000007-0000-4000-8000-000000000562",
        "00000007-0000-4000-8000-000000000563",
        "00000007-0000-4000-8000-000000000564",
        "00000007-0000-4000-8000-000000000565"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000058",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      inventoryCode: "A2.5-D",
      title: "Practice set: A2.5-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000571",
        "00000007-0000-4000-8000-000000000572",
        "00000007-0000-4000-8000-000000000573",
        "00000007-0000-4000-8000-000000000574",
        "00000007-0000-4000-8000-000000000575"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000059",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      inventoryCode: "A2.5-C",
      title: "Practice set: A2.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000581",
        "00000007-0000-4000-8000-000000000582",
        "00000007-0000-4000-8000-000000000583",
        "00000007-0000-4000-8000-000000000584",
        "00000007-0000-4000-8000-000000000585"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000060",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      inventoryCode: "A2.6-T",
      title: "Practice set: A2.6-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000591",
        "00000007-0000-4000-8000-000000000592",
        "00000007-0000-4000-8000-000000000593",
        "00000007-0000-4000-8000-000000000594",
        "00000007-0000-4000-8000-000000000595"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      inventoryCode: "A2.6-T",
      title: "Practice set: A2.6-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000601",
        "00000007-0000-4000-8000-000000000602",
        "00000007-0000-4000-8000-000000000603",
        "00000007-0000-4000-8000-000000000604",
        "00000007-0000-4000-8000-000000000605"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      inventoryCode: "A2.6-T",
      title: "Practice set: A2.6-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000611",
        "00000007-0000-4000-8000-000000000612",
        "00000007-0000-4000-8000-000000000613",
        "00000007-0000-4000-8000-000000000614",
        "00000007-0000-4000-8000-000000000615"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      inventoryCode: "A2.6-D",
      title: "Practice set: A2.6-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000621",
        "00000007-0000-4000-8000-000000000622",
        "00000007-0000-4000-8000-000000000623",
        "00000007-0000-4000-8000-000000000624",
        "00000007-0000-4000-8000-000000000625"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      inventoryCode: "A2.6-C",
      title: "Practice set: A2.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000631",
        "00000007-0000-4000-8000-000000000632",
        "00000007-0000-4000-8000-000000000633",
        "00000007-0000-4000-8000-000000000634",
        "00000007-0000-4000-8000-000000000635"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      inventoryCode: "A2.7-A",
      title: "Practice set: A2.7-A",
      questionIds: [
        "00000007-0000-4000-8000-000000000641",
        "00000007-0000-4000-8000-000000000642",
        "00000007-0000-4000-8000-000000000643"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000066",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      inventoryCode: "A2.7-C",
      title: "Practice set: A2.7-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000651",
        "00000007-0000-4000-8000-000000000652",
        "00000007-0000-4000-8000-000000000653"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000067",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      inventoryCode: "A2.P-Q",
      title: "Practice set: A2.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000000661",
        "00000007-0000-4000-8000-000000000662",
        "00000007-0000-4000-8000-000000000663"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000000361",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.1-T: For $P=(1,2,-1)$ and $Q=(4,-2,1)$, type the exact distance using Maple-style input.",
      promptLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sqrt{29}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.1 Lengths: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The displacement is $(3,-4,2)$, so the distance is $\\sqrt{3^2+(-4)^2+2^2}=\\sqrt{29}$.",
      solutionLatex: "\\sqrt{29}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "definition",
        "A2.1-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000362",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.1-T: Compute the length of $(2,-3,6)$.",
      promptLatex: "\\|(2,-3,6)\\|",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.1 Lengths: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$\\sqrt{2^2+(-3)^2+6^2}=\\sqrt{49}=7$.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "definition",
        "A2.1-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000363",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.1-T: Choose the correct interpretation of point distance.",
      promptLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000363-a",
          label: "A",
          bodyMarkdown:
            "Distance between points is the norm of their displacement vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000363-b",
          label: "B",
          bodyMarkdown:
            "Distance is found by adding the point coordinates before taking a norm."
        },
        {
          id: "00000007-0000-4000-8000-000000000363-c",
          label: "C",
          bodyMarkdown:
            "Distance is a vector pointing from the first point to the second."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000363-a"]
      },
      hints: [
        "Use the A2 method from A2.1 Lengths: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Distance is a scalar, computed as the length of endpoint minus start point.",
      solutionLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "definition",
        "A2.1-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000364",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.1-T: Compute $\\|(3,4,12)\\|$.",
      promptLatex: "\\|(3,4,12)\\|",
      validation: {
        kind: "numeric",
        expected: 13,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.1 Lengths: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$\\sqrt{9+16+144}=13$.",
      solutionLatex: "13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "definition",
        "A2.1-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.1-T: Enter the displacement vector from $P=(1,2,-1)$ to $Q=(4,-2,1)$.",
      promptLatex: "(4,-2,1)-(1,2,-1)",
      validation: {
        kind: "vector",
        expected: [3, -4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.1 Lengths: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$Q-P=(3,-4,2)$.",
      solutionLatex: "(3,-4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "definition",
        "A2.1-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.1-C: For $P=(1,2,-1)$ and $Q=(4,-2,1)$, type the exact distance using Maple-style input.",
      promptLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sqrt{29}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.1 Lengths: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The displacement is $(3,-4,2)$, so the distance is $\\sqrt{3^2+(-4)^2+2^2}=\\sqrt{29}$.",
      solutionLatex: "\\sqrt{29}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "computation",
        "A2.1-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000372",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.1-C: Compute the length of $(2,-3,6)$.",
      promptLatex: "\\|(2,-3,6)\\|",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.1 Lengths: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$\\sqrt{2^2+(-3)^2+6^2}=\\sqrt{49}=7$.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "computation",
        "A2.1-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000373",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.1-C: Choose the correct interpretation of point distance.",
      promptLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000373-a",
          label: "A",
          bodyMarkdown:
            "Distance between points is the norm of their displacement vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000373-b",
          label: "B",
          bodyMarkdown:
            "Distance is found by adding the point coordinates before taking a norm."
        },
        {
          id: "00000007-0000-4000-8000-000000000373-c",
          label: "C",
          bodyMarkdown:
            "Distance is a vector pointing from the first point to the second."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000373-a"]
      },
      hints: [
        "Use the A2 method from A2.1 Lengths: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Distance is a scalar, computed as the length of endpoint minus start point.",
      solutionLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "computation",
        "A2.1-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.1-C: Compute $\\|(3,4,12)\\|$.",
      promptLatex: "\\|(3,4,12)\\|",
      validation: {
        kind: "numeric",
        expected: 13,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.1 Lengths: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$\\sqrt{9+16+144}=13$.",
      solutionLatex: "13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "computation",
        "A2.1-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000375",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.1-C: Enter the displacement vector from $P=(1,2,-1)$ to $Q=(4,-2,1)$.",
      promptLatex: "(4,-2,1)-(1,2,-1)",
      validation: {
        kind: "vector",
        expected: [3, -4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.1 Lengths: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$Q-P=(3,-4,2)$.",
      solutionLatex: "(3,-4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "computation",
        "A2.1-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000381",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.2-T: For $\\mathbf{u}=(1,2,2)$ and $\\mathbf{v}=(2,0,1)$, type $\\cos\\theta$.",
      promptLatex:
        "\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{4}{3\\sqrt{5}}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "$\\mathbf{u}\\cdot\\mathbf{v}=4$, $\\|\\mathbf{u}\\|=3$, and $\\|\\mathbf{v}\\|=\\sqrt5$, so $\\cos\\theta=\\frac{4}{3\\sqrt5}$.",
      solutionLatex: "\\frac{4}{3\\sqrt{5}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000382",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.2-T: Calculate $(3,-1,4)\\cdot(2,5,-2)$.",
      promptLatex: "(3,-1,4)\\cdot(2,5,-2)",
      validation: {
        kind: "numeric",
        expected: -7,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$3\\cdot2+(-1)\\cdot5+4\\cdot(-2)=6-5-8=-7$.",
      solutionLatex: "-7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000383",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.2-T: Choose the correct dot-product angle interpretation.",
      promptLatex: "\\mathbf{u}\\cdot\\mathbf{v}=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000383-a",
          label: "A",
          bodyMarkdown:
            "For non-zero vectors, a zero dot product means the angle is $90^\\circ$."
        },
        {
          id: "00000007-0000-4000-8000-000000000383-b",
          label: "B",
          bodyMarkdown: "A zero dot product means one vector must be the zero vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000383-c",
          label: "C",
          bodyMarkdown: "A positive dot product always means the vectors are parallel."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000383-a"]
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "For non-zero vectors, $\\mathbf{u}\\cdot\\mathbf{v}=0$ is the orthogonality test.",
      solutionLatex: "\\mathbf{u}\\perp\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000384",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.2-T: Fill the key objects in the Cauchy-Schwarz inequality.",
      promptLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000003921",
            promptMarkdown: "Left side of Cauchy-Schwarz.",
            acceptedLatex: ["|\\mathbf{u}\\cdot\\mathbf{v}|"],
            hintMarkdown: "The left side is the absolute value of the dot product."
          },
          {
            id: "00000012-0000-4000-8000-000000003922",
            promptMarkdown: "Right side of Cauchy-Schwarz.",
            acceptedLatex: ["\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|"],
            hintMarkdown: "The right side is the product of the two lengths."
          }
        ]
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Cauchy-Schwarz bounds the absolute dot product by the product of vector lengths.",
      solutionLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000385",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.2-T: Compute $(1,1,0)\\cdot(1,-1,2)$.",
      promptLatex: "(1,1,0)\\cdot(1,-1,2)",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$1-1+0=0$, so the vectors are perpendicular.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.2-D: For $\\mathbf{u}=(1,2,2)$ and $\\mathbf{v}=(2,0,1)$, type $\\cos\\theta$.",
      promptLatex:
        "\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{4}{3\\sqrt{5}}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "$\\mathbf{u}\\cdot\\mathbf{v}=4$, $\\|\\mathbf{u}\\|=3$, and $\\|\\mathbf{v}\\|=\\sqrt5$, so $\\cos\\theta=\\frac{4}{3\\sqrt5}$.",
      solutionLatex: "\\frac{4}{3\\sqrt{5}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.2-D: Calculate $(3,-1,4)\\cdot(2,5,-2)$.",
      promptLatex: "(3,-1,4)\\cdot(2,5,-2)",
      validation: {
        kind: "numeric",
        expected: -7,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$3\\cdot2+(-1)\\cdot5+4\\cdot(-2)=6-5-8=-7$.",
      solutionLatex: "-7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.2-D: Choose the correct dot-product angle interpretation.",
      promptLatex: "\\mathbf{u}\\cdot\\mathbf{v}=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000393-a",
          label: "A",
          bodyMarkdown:
            "For non-zero vectors, a zero dot product means the angle is $90^\\circ$."
        },
        {
          id: "00000007-0000-4000-8000-000000000393-b",
          label: "B",
          bodyMarkdown: "A zero dot product means one vector must be the zero vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000393-c",
          label: "C",
          bodyMarkdown: "A positive dot product always means the vectors are parallel."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000393-a"]
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "For non-zero vectors, $\\mathbf{u}\\cdot\\mathbf{v}=0$ is the orthogonality test.",
      solutionLatex: "\\mathbf{u}\\perp\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000394",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.2-D: Fill the key objects in the Cauchy-Schwarz inequality.",
      promptLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004021",
            promptMarkdown: "Left side of Cauchy-Schwarz.",
            acceptedLatex: ["|\\mathbf{u}\\cdot\\mathbf{v}|"],
            hintMarkdown: "The left side is the absolute value of the dot product."
          },
          {
            id: "00000012-0000-4000-8000-000000004022",
            promptMarkdown: "Right side of Cauchy-Schwarz.",
            acceptedLatex: ["\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|"],
            hintMarkdown: "The right side is the product of the two lengths."
          }
        ]
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Cauchy-Schwarz bounds the absolute dot product by the product of vector lengths.",
      solutionLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000395",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.2-D: Compute $(1,1,0)\\cdot(1,-1,2)$.",
      promptLatex: "(1,1,0)\\cdot(1,-1,2)",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$1-1+0=0$, so the vectors are perpendicular.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.2-H: For $\\mathbf{u}=(1,2,2)$ and $\\mathbf{v}=(2,0,1)$, type $\\cos\\theta$.",
      promptLatex:
        "\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{4}{3\\sqrt{5}}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "$\\mathbf{u}\\cdot\\mathbf{v}=4$, $\\|\\mathbf{u}\\|=3$, and $\\|\\mathbf{v}\\|=\\sqrt5$, so $\\cos\\theta=\\frac{4}{3\\sqrt5}$.",
      solutionLatex: "\\frac{4}{3\\sqrt{5}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      tags: ["A2", "A2.2", "theorem", "A2.2-H", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.2-H: Calculate $(3,-1,4)\\cdot(2,5,-2)$.",
      promptLatex: "(3,-1,4)\\cdot(2,5,-2)",
      validation: {
        kind: "numeric",
        expected: -7,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$3\\cdot2+(-1)\\cdot5+4\\cdot(-2)=6-5-8=-7$.",
      solutionLatex: "-7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      tags: ["A2", "A2.2", "theorem", "A2.2-H", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000403",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.2-H: Choose the correct dot-product angle interpretation.",
      promptLatex: "\\mathbf{u}\\cdot\\mathbf{v}=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000403-a",
          label: "A",
          bodyMarkdown:
            "For non-zero vectors, a zero dot product means the angle is $90^\\circ$."
        },
        {
          id: "00000007-0000-4000-8000-000000000403-b",
          label: "B",
          bodyMarkdown: "A zero dot product means one vector must be the zero vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000403-c",
          label: "C",
          bodyMarkdown: "A positive dot product always means the vectors are parallel."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000403-a"]
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "For non-zero vectors, $\\mathbf{u}\\cdot\\mathbf{v}=0$ is the orthogonality test.",
      solutionLatex: "\\mathbf{u}\\perp\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      tags: ["A2", "A2.2", "theorem", "A2.2-H", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000404",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.2-H: Fill the key objects in the Cauchy-Schwarz inequality.",
      promptLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004121",
            promptMarkdown: "Left side of Cauchy-Schwarz.",
            acceptedLatex: ["|\\mathbf{u}\\cdot\\mathbf{v}|"],
            hintMarkdown: "The left side is the absolute value of the dot product."
          },
          {
            id: "00000012-0000-4000-8000-000000004122",
            promptMarkdown: "Right side of Cauchy-Schwarz.",
            acceptedLatex: ["\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|"],
            hintMarkdown: "The right side is the product of the two lengths."
          }
        ]
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Cauchy-Schwarz bounds the absolute dot product by the product of vector lengths.",
      solutionLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      tags: ["A2", "A2.2", "theorem", "A2.2-H", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000405",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.2-H: Compute $(1,1,0)\\cdot(1,-1,2)$.",
      promptLatex: "(1,1,0)\\cdot(1,-1,2)",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$1-1+0=0$, so the vectors are perpendicular.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      tags: ["A2", "A2.2", "theorem", "A2.2-H", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.2-C: For $\\mathbf{u}=(1,2,2)$ and $\\mathbf{v}=(2,0,1)$, type $\\cos\\theta$.",
      promptLatex:
        "\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{4}{3\\sqrt{5}}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "$\\mathbf{u}\\cdot\\mathbf{v}=4$, $\\|\\mathbf{u}\\|=3$, and $\\|\\mathbf{v}\\|=\\sqrt5$, so $\\cos\\theta=\\frac{4}{3\\sqrt5}$.",
      solutionLatex: "\\frac{4}{3\\sqrt{5}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "computation",
        "A2.2-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.2-C: Calculate $(3,-1,4)\\cdot(2,5,-2)$.",
      promptLatex: "(3,-1,4)\\cdot(2,5,-2)",
      validation: {
        kind: "numeric",
        expected: -7,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$3\\cdot2+(-1)\\cdot5+4\\cdot(-2)=6-5-8=-7$.",
      solutionLatex: "-7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "computation",
        "A2.2-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.2-C: Choose the correct dot-product angle interpretation.",
      promptLatex: "\\mathbf{u}\\cdot\\mathbf{v}=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000413-a",
          label: "A",
          bodyMarkdown:
            "For non-zero vectors, a zero dot product means the angle is $90^\\circ$."
        },
        {
          id: "00000007-0000-4000-8000-000000000413-b",
          label: "B",
          bodyMarkdown: "A zero dot product means one vector must be the zero vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000413-c",
          label: "C",
          bodyMarkdown: "A positive dot product always means the vectors are parallel."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000413-a"]
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "For non-zero vectors, $\\mathbf{u}\\cdot\\mathbf{v}=0$ is the orthogonality test.",
      solutionLatex: "\\mathbf{u}\\perp\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "computation",
        "A2.2-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000414",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.2-C: Fill the key objects in the Cauchy-Schwarz inequality.",
      promptLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004221",
            promptMarkdown: "Left side of Cauchy-Schwarz.",
            acceptedLatex: ["|\\mathbf{u}\\cdot\\mathbf{v}|"],
            hintMarkdown: "The left side is the absolute value of the dot product."
          },
          {
            id: "00000012-0000-4000-8000-000000004222",
            promptMarkdown: "Right side of Cauchy-Schwarz.",
            acceptedLatex: ["\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|"],
            hintMarkdown: "The right side is the product of the two lengths."
          }
        ]
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Cauchy-Schwarz bounds the absolute dot product by the product of vector lengths.",
      solutionLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "computation",
        "A2.2-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000415",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.2-C: Compute $(1,1,0)\\cdot(1,-1,2)$.",
      promptLatex: "(1,1,0)\\cdot(1,-1,2)",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.2 The dot product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$1-1+0=0$, so the vectors are perpendicular.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "computation",
        "A2.2-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Type the vector projection formula for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$.",
      promptLatex: "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Choose the coefficient so the residual is perpendicular to $\\mathbf{b}$.",
      solutionLatex:
        "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Enter $\\operatorname{proj}_{(1,2,0)}(3,0,1)$ as decimal components.",
      promptLatex: "\\operatorname{proj}_{(1,2,0)}(3,0,1)",
      validation: {
        kind: "vector",
        expected: [0.6, 1.2, 0],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The coefficient is $\\frac{(3,0,1)\\cdot(1,2,0)}{(1,2,0)\\cdot(1,2,0)}=\\frac35$, so the projection is $(0.6,1.2,0)$.",
      solutionLatex: "\\left(\\frac35,\\frac65,0\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000423",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.3-T: Choose the correct point-line distance principle.",
      promptLatex:
        "\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000423-a",
          label: "A",
          bodyMarkdown:
            "A point-line distance is the length of the component perpendicular to the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000423-b",
          label: "B",
          bodyMarkdown:
            "A point-line distance is the length of the projection onto the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000423-c",
          label: "C",
          bodyMarkdown:
            "A point-line distance is found by dotting the point coordinates with the line point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000423-a"]
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Remove the parallel component; the remaining perpendicular component gives the distance.",
      solutionLatex:
        "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000424",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Find the distance from $(1,2,2)$ to the line through $(1,0,0)$ with direction $(0,1,0)$.",
      promptLatex: "\\operatorname{dist}((1,2,2),\\mathbf{x}=(1,0,0)+t(0,1,0))",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The offset is $(0,2,2)$, its projection on the line direction is $(0,2,0)$, and the perpendicular part has length 2.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000425",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.3-T: Fill the derivation of the projection coefficient.",
      promptLatex: "(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004331",
            promptMarkdown: "Orthogonality equation for the projection residual.",
            acceptedLatex: ["(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0"],
            hintMarkdown: "The residual must be orthogonal to the direction."
          },
          {
            id: "00000012-0000-4000-8000-000000004332",
            promptMarkdown: "Projection coefficient.",
            acceptedLatex: [
              "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}"
            ],
            hintMarkdown: "Solve the dot-product equation for the scalar coefficient."
          }
        ]
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The projection coefficient is forced by the perpendicular-residual condition.",
      solutionLatex:
        "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Type the vector projection formula for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$.",
      promptLatex: "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Choose the coefficient so the residual is perpendicular to $\\mathbf{b}$.",
      solutionLatex:
        "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Enter $\\operatorname{proj}_{(1,2,0)}(3,0,1)$ as decimal components.",
      promptLatex: "\\operatorname{proj}_{(1,2,0)}(3,0,1)",
      validation: {
        kind: "vector",
        expected: [0.6, 1.2, 0],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The coefficient is $\\frac{(3,0,1)\\cdot(1,2,0)}{(1,2,0)\\cdot(1,2,0)}=\\frac35$, so the projection is $(0.6,1.2,0)$.",
      solutionLatex: "\\left(\\frac35,\\frac65,0\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.3-T: Choose the correct point-line distance principle.",
      promptLatex:
        "\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000433-a",
          label: "A",
          bodyMarkdown:
            "A point-line distance is the length of the component perpendicular to the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000433-b",
          label: "B",
          bodyMarkdown:
            "A point-line distance is the length of the projection onto the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000433-c",
          label: "C",
          bodyMarkdown:
            "A point-line distance is found by dotting the point coordinates with the line point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000433-a"]
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Remove the parallel component; the remaining perpendicular component gives the distance.",
      solutionLatex:
        "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Find the distance from $(1,2,2)$ to the line through $(1,0,0)$ with direction $(0,1,0)$.",
      promptLatex: "\\operatorname{dist}((1,2,2),\\mathbf{x}=(1,0,0)+t(0,1,0))",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The offset is $(0,2,2)$, its projection on the line direction is $(0,2,0)$, and the perpendicular part has length 2.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.3-T: Fill the derivation of the projection coefficient.",
      promptLatex: "(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004431",
            promptMarkdown: "Orthogonality equation for the projection residual.",
            acceptedLatex: ["(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0"],
            hintMarkdown: "The residual must be orthogonal to the direction."
          },
          {
            id: "00000012-0000-4000-8000-000000004432",
            promptMarkdown: "Projection coefficient.",
            acceptedLatex: [
              "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}"
            ],
            hintMarkdown: "Solve the dot-product equation for the scalar coefficient."
          }
        ]
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The projection coefficient is forced by the perpendicular-residual condition.",
      solutionLatex:
        "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Type the vector projection formula for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$.",
      promptLatex: "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Choose the coefficient so the residual is perpendicular to $\\mathbf{b}$.",
      solutionLatex:
        "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Enter $\\operatorname{proj}_{(1,2,0)}(3,0,1)$ as decimal components.",
      promptLatex: "\\operatorname{proj}_{(1,2,0)}(3,0,1)",
      validation: {
        kind: "vector",
        expected: [0.6, 1.2, 0],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The coefficient is $\\frac{(3,0,1)\\cdot(1,2,0)}{(1,2,0)\\cdot(1,2,0)}=\\frac35$, so the projection is $(0.6,1.2,0)$.",
      solutionLatex: "\\left(\\frac35,\\frac65,0\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.3-T: Choose the correct point-line distance principle.",
      promptLatex:
        "\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000443-a",
          label: "A",
          bodyMarkdown:
            "A point-line distance is the length of the component perpendicular to the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000443-b",
          label: "B",
          bodyMarkdown:
            "A point-line distance is the length of the projection onto the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000443-c",
          label: "C",
          bodyMarkdown:
            "A point-line distance is found by dotting the point coordinates with the line point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000443-a"]
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Remove the parallel component; the remaining perpendicular component gives the distance.",
      solutionLatex:
        "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Find the distance from $(1,2,2)$ to the line through $(1,0,0)$ with direction $(0,1,0)$.",
      promptLatex: "\\operatorname{dist}((1,2,2),\\mathbf{x}=(1,0,0)+t(0,1,0))",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The offset is $(0,2,2)$, its projection on the line direction is $(0,2,0)$, and the perpendicular part has length 2.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.3-T: Fill the derivation of the projection coefficient.",
      promptLatex: "(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004531",
            promptMarkdown: "Orthogonality equation for the projection residual.",
            acceptedLatex: ["(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0"],
            hintMarkdown: "The residual must be orthogonal to the direction."
          },
          {
            id: "00000012-0000-4000-8000-000000004532",
            promptMarkdown: "Projection coefficient.",
            acceptedLatex: [
              "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}"
            ],
            hintMarkdown: "Solve the dot-product equation for the scalar coefficient."
          }
        ]
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The projection coefficient is forced by the perpendicular-residual condition.",
      solutionLatex:
        "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Type the vector projection formula for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$.",
      promptLatex: "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Choose the coefficient so the residual is perpendicular to $\\mathbf{b}$.",
      solutionLatex:
        "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Enter $\\operatorname{proj}_{(1,2,0)}(3,0,1)$ as decimal components.",
      promptLatex: "\\operatorname{proj}_{(1,2,0)}(3,0,1)",
      validation: {
        kind: "vector",
        expected: [0.6, 1.2, 0],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The coefficient is $\\frac{(3,0,1)\\cdot(1,2,0)}{(1,2,0)\\cdot(1,2,0)}=\\frac35$, so the projection is $(0.6,1.2,0)$.",
      solutionLatex: "\\left(\\frac35,\\frac65,0\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.3-T: Choose the correct point-line distance principle.",
      promptLatex:
        "\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000453-a",
          label: "A",
          bodyMarkdown:
            "A point-line distance is the length of the component perpendicular to the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000453-b",
          label: "B",
          bodyMarkdown:
            "A point-line distance is the length of the projection onto the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000453-c",
          label: "C",
          bodyMarkdown:
            "A point-line distance is found by dotting the point coordinates with the line point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000453-a"]
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Remove the parallel component; the remaining perpendicular component gives the distance.",
      solutionLatex:
        "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Find the distance from $(1,2,2)$ to the line through $(1,0,0)$ with direction $(0,1,0)$.",
      promptLatex: "\\operatorname{dist}((1,2,2),\\mathbf{x}=(1,0,0)+t(0,1,0))",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The offset is $(0,2,2)$, its projection on the line direction is $(0,2,0)$, and the perpendicular part has length 2.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.3-T: Fill the derivation of the projection coefficient.",
      promptLatex: "(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004631",
            promptMarkdown: "Orthogonality equation for the projection residual.",
            acceptedLatex: ["(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0"],
            hintMarkdown: "The residual must be orthogonal to the direction."
          },
          {
            id: "00000012-0000-4000-8000-000000004632",
            promptMarkdown: "Projection coefficient.",
            acceptedLatex: [
              "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}"
            ],
            hintMarkdown: "Solve the dot-product equation for the scalar coefficient."
          }
        ]
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The projection coefficient is forced by the perpendicular-residual condition.",
      solutionLatex:
        "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.3-D: Type the vector projection formula for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$.",
      promptLatex: "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Choose the coefficient so the residual is perpendicular to $\\mathbf{b}$.",
      solutionLatex:
        "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.3-D: Enter $\\operatorname{proj}_{(1,2,0)}(3,0,1)$ as decimal components.",
      promptLatex: "\\operatorname{proj}_{(1,2,0)}(3,0,1)",
      validation: {
        kind: "vector",
        expected: [0.6, 1.2, 0],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The coefficient is $\\frac{(3,0,1)\\cdot(1,2,0)}{(1,2,0)\\cdot(1,2,0)}=\\frac35$, so the projection is $(0.6,1.2,0)$.",
      solutionLatex: "\\left(\\frac35,\\frac65,0\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.3-D: Choose the correct point-line distance principle.",
      promptLatex:
        "\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000463-a",
          label: "A",
          bodyMarkdown:
            "A point-line distance is the length of the component perpendicular to the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000463-b",
          label: "B",
          bodyMarkdown:
            "A point-line distance is the length of the projection onto the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000463-c",
          label: "C",
          bodyMarkdown:
            "A point-line distance is found by dotting the point coordinates with the line point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000463-a"]
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Remove the parallel component; the remaining perpendicular component gives the distance.",
      solutionLatex:
        "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.3-D: Find the distance from $(1,2,2)$ to the line through $(1,0,0)$ with direction $(0,1,0)$.",
      promptLatex: "\\operatorname{dist}((1,2,2),\\mathbf{x}=(1,0,0)+t(0,1,0))",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The offset is $(0,2,2)$, its projection on the line direction is $(0,2,0)$, and the perpendicular part has length 2.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.3-D: Fill the derivation of the projection coefficient.",
      promptLatex: "(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004731",
            promptMarkdown: "Orthogonality equation for the projection residual.",
            acceptedLatex: ["(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0"],
            hintMarkdown: "The residual must be orthogonal to the direction."
          },
          {
            id: "00000012-0000-4000-8000-000000004732",
            promptMarkdown: "Projection coefficient.",
            acceptedLatex: [
              "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}"
            ],
            hintMarkdown: "Solve the dot-product equation for the scalar coefficient."
          }
        ]
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The projection coefficient is forced by the perpendicular-residual condition.",
      solutionLatex:
        "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A2.3-H: Type the vector projection formula for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$.",
      promptLatex: "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Choose the coefficient so the residual is perpendicular to $\\mathbf{b}$.",
      solutionLatex:
        "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ],
      tags: ["A2", "A2.3", "theorem", "A2.3-H", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "A2.3-H: Enter $\\operatorname{proj}_{(1,2,0)}(3,0,1)$ as decimal components.",
      promptLatex: "\\operatorname{proj}_{(1,2,0)}(3,0,1)",
      validation: {
        kind: "vector",
        expected: [0.6, 1.2, 0],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The coefficient is $\\frac{(3,0,1)\\cdot(1,2,0)}{(1,2,0)\\cdot(1,2,0)}=\\frac35$, so the projection is $(0.6,1.2,0)$.",
      solutionLatex: "\\left(\\frac35,\\frac65,0\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ],
      tags: ["A2", "A2.3", "theorem", "A2.3-H", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A2.3-H: Choose the correct point-line distance principle.",
      promptLatex:
        "\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000473-a",
          label: "A",
          bodyMarkdown:
            "A point-line distance is the length of the component perpendicular to the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000473-b",
          label: "B",
          bodyMarkdown:
            "A point-line distance is the length of the projection onto the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000473-c",
          label: "C",
          bodyMarkdown:
            "A point-line distance is found by dotting the point coordinates with the line point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000473-a"]
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Remove the parallel component; the remaining perpendicular component gives the distance.",
      solutionLatex:
        "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ],
      tags: ["A2", "A2.3", "theorem", "A2.3-H", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.3-C: Type the vector projection formula for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$.",
      promptLatex: "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Choose the coefficient so the residual is perpendicular to $\\mathbf{b}$.",
      solutionLatex:
        "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "computation",
        "A2.3-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.3-C: Enter $\\operatorname{proj}_{(1,2,0)}(3,0,1)$ as decimal components.",
      promptLatex: "\\operatorname{proj}_{(1,2,0)}(3,0,1)",
      validation: {
        kind: "vector",
        expected: [0.6, 1.2, 0],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The coefficient is $\\frac{(3,0,1)\\cdot(1,2,0)}{(1,2,0)\\cdot(1,2,0)}=\\frac35$, so the projection is $(0.6,1.2,0)$.",
      solutionLatex: "\\left(\\frac35,\\frac65,0\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "computation",
        "A2.3-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.3-C: Choose the correct point-line distance principle.",
      promptLatex:
        "\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000483-a",
          label: "A",
          bodyMarkdown:
            "A point-line distance is the length of the component perpendicular to the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000483-b",
          label: "B",
          bodyMarkdown:
            "A point-line distance is the length of the projection onto the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000483-c",
          label: "C",
          bodyMarkdown:
            "A point-line distance is found by dotting the point coordinates with the line point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000483-a"]
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Remove the parallel component; the remaining perpendicular component gives the distance.",
      solutionLatex:
        "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "computation",
        "A2.3-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.3-C: Find the distance from $(1,2,2)$ to the line through $(1,0,0)$ with direction $(0,1,0)$.",
      promptLatex: "\\operatorname{dist}((1,2,2),\\mathbf{x}=(1,0,0)+t(0,1,0))",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The offset is $(0,2,2)$, its projection on the line direction is $(0,2,0)$, and the perpendicular part has length 2.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "computation",
        "A2.3-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.3-C: Fill the derivation of the projection coefficient.",
      promptLatex: "(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004931",
            promptMarkdown: "Orthogonality equation for the projection residual.",
            acceptedLatex: ["(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0"],
            hintMarkdown: "The residual must be orthogonal to the direction."
          },
          {
            id: "00000012-0000-4000-8000-000000004932",
            promptMarkdown: "Projection coefficient.",
            acceptedLatex: [
              "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}"
            ],
            hintMarkdown: "Solve the dot-product equation for the scalar coefficient."
          }
        ]
      },
      hints: [
        "Use the A2 method from A2.3 Orthogonality and projection: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The projection coefficient is forced by the perpendicular-residual condition.",
      solutionLatex:
        "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "computation",
        "A2.3-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Type the anti-commutativity rule for the cross product.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The order of a cross product controls orientation; reversing the order changes the sign.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Enter $(1,2,3)\\times(0,1,4)$.",
      promptLatex: "(1,2,3)\\times(0,1,4)",
      validation: {
        kind: "vector",
        expected: [5, -4, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The component calculation gives $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)=(5,-4,1)$.",
      solutionLatex: "(5,-4,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.4-T: Choose the correct geometric meaning of cross-product magnitude.",
      promptLatex: "\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000493-a",
          label: "A",
          bodyMarkdown:
            "The magnitude of $\\mathbf{u}\\times\\mathbf{v}$ is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000493-b",
          label: "B",
          bodyMarkdown: "The dot product magnitude is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000493-c",
          label: "C",
          bodyMarkdown:
            "The cross product is defined in exactly the same way in every $\\mathbb{R}^n$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000493-a"]
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross-product magnitude is the area scale from the sine of the angle between the vectors.",
      solutionLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000494",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.4-T: Enter the triangle area for side vectors $(1,2,0)$ and $(0,1,2)$ as a decimal.",
      promptLatex: "\\frac12\\|(1,2,0)\\times(0,1,2)\\|",
      validation: {
        kind: "numeric",
        expected: 2.291287847,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross product is $(4,-2,1)$, so the triangle area is $\\frac12\\sqrt{21}\\approx2.291287847$.",
      solutionLatex: "\\frac{\\sqrt{21}}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000495",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Fill the perpendicularity checks for a cross product.",
      promptLatex: "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005041",
            promptMarkdown: "Dot check with the first vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0"],
            hintMarkdown: "The cross product is perpendicular to the first vector."
          },
          {
            id: "00000012-0000-4000-8000-000000005042",
            promptMarkdown: "Dot check with the second vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0"],
            hintMarkdown: "The cross product is perpendicular to the second vector."
          }
        ]
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "A correct cross product is normal to both input vectors.",
      solutionLatex:
        "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "A2.4-T: Type the anti-commutativity rule for the cross product.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The order of a cross product controls orientation; reversing the order changes the sign.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      kind: "vector",
      difficulty: 2,
      promptMarkdown: "A2.4-T: Enter $(1,2,3)\\times(0,1,4)$.",
      promptLatex: "(1,2,3)\\times(0,1,4)",
      validation: {
        kind: "vector",
        expected: [5, -4, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The component calculation gives $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)=(5,-4,1)$.",
      solutionLatex: "(5,-4,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "A2.4-T: Choose the correct geometric meaning of cross-product magnitude.",
      promptLatex: "\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000503-a",
          label: "A",
          bodyMarkdown:
            "The magnitude of $\\mathbf{u}\\times\\mathbf{v}$ is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000503-b",
          label: "B",
          bodyMarkdown: "The dot product magnitude is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000503-c",
          label: "C",
          bodyMarkdown:
            "The cross product is defined in exactly the same way in every $\\mathbb{R}^n$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000503-a"]
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross-product magnitude is the area scale from the sine of the angle between the vectors.",
      solutionLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Type the anti-commutativity rule for the cross product.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The order of a cross product controls orientation; reversing the order changes the sign.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Enter $(1,2,3)\\times(0,1,4)$.",
      promptLatex: "(1,2,3)\\times(0,1,4)",
      validation: {
        kind: "vector",
        expected: [5, -4, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The component calculation gives $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)=(5,-4,1)$.",
      solutionLatex: "(5,-4,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.4-T: Choose the correct geometric meaning of cross-product magnitude.",
      promptLatex: "\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000513-a",
          label: "A",
          bodyMarkdown:
            "The magnitude of $\\mathbf{u}\\times\\mathbf{v}$ is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000513-b",
          label: "B",
          bodyMarkdown: "The dot product magnitude is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000513-c",
          label: "C",
          bodyMarkdown:
            "The cross product is defined in exactly the same way in every $\\mathbb{R}^n$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000513-a"]
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross-product magnitude is the area scale from the sine of the angle between the vectors.",
      solutionLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.4-T: Enter the triangle area for side vectors $(1,2,0)$ and $(0,1,2)$ as a decimal.",
      promptLatex: "\\frac12\\|(1,2,0)\\times(0,1,2)\\|",
      validation: {
        kind: "numeric",
        expected: 2.291287847,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross product is $(4,-2,1)$, so the triangle area is $\\frac12\\sqrt{21}\\approx2.291287847$.",
      solutionLatex: "\\frac{\\sqrt{21}}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Fill the perpendicularity checks for a cross product.",
      promptLatex: "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005241",
            promptMarkdown: "Dot check with the first vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0"],
            hintMarkdown: "The cross product is perpendicular to the first vector."
          },
          {
            id: "00000012-0000-4000-8000-000000005242",
            promptMarkdown: "Dot check with the second vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0"],
            hintMarkdown: "The cross product is perpendicular to the second vector."
          }
        ]
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "A correct cross product is normal to both input vectors.",
      solutionLatex:
        "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Type the anti-commutativity rule for the cross product.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The order of a cross product controls orientation; reversing the order changes the sign.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "application",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Enter $(1,2,3)\\times(0,1,4)$.",
      promptLatex: "(1,2,3)\\times(0,1,4)",
      validation: {
        kind: "vector",
        expected: [5, -4, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The component calculation gives $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)=(5,-4,1)$.",
      solutionLatex: "(5,-4,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "application",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.4-T: Choose the correct geometric meaning of cross-product magnitude.",
      promptLatex: "\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000523-a",
          label: "A",
          bodyMarkdown:
            "The magnitude of $\\mathbf{u}\\times\\mathbf{v}$ is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000523-b",
          label: "B",
          bodyMarkdown: "The dot product magnitude is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000523-c",
          label: "C",
          bodyMarkdown:
            "The cross product is defined in exactly the same way in every $\\mathbb{R}^n$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000523-a"]
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross-product magnitude is the area scale from the sine of the angle between the vectors.",
      solutionLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "application",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.4-T: Enter the triangle area for side vectors $(1,2,0)$ and $(0,1,2)$ as a decimal.",
      promptLatex: "\\frac12\\|(1,2,0)\\times(0,1,2)\\|",
      validation: {
        kind: "numeric",
        expected: 2.291287847,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross product is $(4,-2,1)$, so the triangle area is $\\frac12\\sqrt{21}\\approx2.291287847$.",
      solutionLatex: "\\frac{\\sqrt{21}}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "application",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Fill the perpendicularity checks for a cross product.",
      promptLatex: "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005341",
            promptMarkdown: "Dot check with the first vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0"],
            hintMarkdown: "The cross product is perpendicular to the first vector."
          },
          {
            id: "00000012-0000-4000-8000-000000005342",
            promptMarkdown: "Dot check with the second vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0"],
            hintMarkdown: "The cross product is perpendicular to the second vector."
          }
        ]
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "A correct cross product is normal to both input vectors.",
      solutionLatex:
        "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "application",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A2.4-D: Type the anti-commutativity rule for the cross product.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The order of a cross product controls orientation; reversing the order changes the sign.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A2.4-D: Enter $(1,2,3)\\times(0,1,4)$.",
      promptLatex: "(1,2,3)\\times(0,1,4)",
      validation: {
        kind: "vector",
        expected: [5, -4, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The component calculation gives $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)=(5,-4,1)$.",
      solutionLatex: "(5,-4,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.4-D: Choose the correct geometric meaning of cross-product magnitude.",
      promptLatex: "\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000533-a",
          label: "A",
          bodyMarkdown:
            "The magnitude of $\\mathbf{u}\\times\\mathbf{v}$ is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000533-b",
          label: "B",
          bodyMarkdown: "The dot product magnitude is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000533-c",
          label: "C",
          bodyMarkdown:
            "The cross product is defined in exactly the same way in every $\\mathbb{R}^n$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000533-a"]
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross-product magnitude is the area scale from the sine of the angle between the vectors.",
      solutionLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000534",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.4-D: Enter the triangle area for side vectors $(1,2,0)$ and $(0,1,2)$ as a decimal.",
      promptLatex: "\\frac12\\|(1,2,0)\\times(0,1,2)\\|",
      validation: {
        kind: "numeric",
        expected: 2.291287847,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross product is $(4,-2,1)$, so the triangle area is $\\frac12\\sqrt{21}\\approx2.291287847$.",
      solutionLatex: "\\frac{\\sqrt{21}}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000535",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.4-D: Fill the perpendicularity checks for a cross product.",
      promptLatex: "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005441",
            promptMarkdown: "Dot check with the first vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0"],
            hintMarkdown: "The cross product is perpendicular to the first vector."
          },
          {
            id: "00000012-0000-4000-8000-000000005442",
            promptMarkdown: "Dot check with the second vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0"],
            hintMarkdown: "The cross product is perpendicular to the second vector."
          }
        ]
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "A correct cross product is normal to both input vectors.",
      solutionLatex:
        "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A2.4-H: Type the anti-commutativity rule for the cross product.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The order of a cross product controls orientation; reversing the order changes the sign.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-H", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A2.4-H: Enter $(1,2,3)\\times(0,1,4)$.",
      promptLatex: "(1,2,3)\\times(0,1,4)",
      validation: {
        kind: "vector",
        expected: [5, -4, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The component calculation gives $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)=(5,-4,1)$.",
      solutionLatex: "(5,-4,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-H", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.4-H: Choose the correct geometric meaning of cross-product magnitude.",
      promptLatex: "\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000543-a",
          label: "A",
          bodyMarkdown:
            "The magnitude of $\\mathbf{u}\\times\\mathbf{v}$ is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000543-b",
          label: "B",
          bodyMarkdown: "The dot product magnitude is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000543-c",
          label: "C",
          bodyMarkdown:
            "The cross product is defined in exactly the same way in every $\\mathbb{R}^n$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000543-a"]
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross-product magnitude is the area scale from the sine of the angle between the vectors.",
      solutionLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-H", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.4-H: Enter the triangle area for side vectors $(1,2,0)$ and $(0,1,2)$ as a decimal.",
      promptLatex: "\\frac12\\|(1,2,0)\\times(0,1,2)\\|",
      validation: {
        kind: "numeric",
        expected: 2.291287847,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross product is $(4,-2,1)$, so the triangle area is $\\frac12\\sqrt{21}\\approx2.291287847$.",
      solutionLatex: "\\frac{\\sqrt{21}}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-H", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.4-H: Fill the perpendicularity checks for a cross product.",
      promptLatex: "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005541",
            promptMarkdown: "Dot check with the first vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0"],
            hintMarkdown: "The cross product is perpendicular to the first vector."
          },
          {
            id: "00000012-0000-4000-8000-000000005542",
            promptMarkdown: "Dot check with the second vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0"],
            hintMarkdown: "The cross product is perpendicular to the second vector."
          }
        ]
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "A correct cross product is normal to both input vectors.",
      solutionLatex:
        "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-H", "exam-style", "authored-a2-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A2.4-C: Type the anti-commutativity rule for the cross product.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The order of a cross product controls orientation; reversing the order changes the sign.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "computation",
        "A2.4-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A2.4-C: Enter $(1,2,3)\\times(0,1,4)$.",
      promptLatex: "(1,2,3)\\times(0,1,4)",
      validation: {
        kind: "vector",
        expected: [5, -4, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The component calculation gives $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)=(5,-4,1)$.",
      solutionLatex: "(5,-4,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "computation",
        "A2.4-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.4-C: Choose the correct geometric meaning of cross-product magnitude.",
      promptLatex: "\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000553-a",
          label: "A",
          bodyMarkdown:
            "The magnitude of $\\mathbf{u}\\times\\mathbf{v}$ is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000553-b",
          label: "B",
          bodyMarkdown: "The dot product magnitude is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000553-c",
          label: "C",
          bodyMarkdown:
            "The cross product is defined in exactly the same way in every $\\mathbb{R}^n$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000553-a"]
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross-product magnitude is the area scale from the sine of the angle between the vectors.",
      solutionLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "computation",
        "A2.4-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.4-C: Enter the triangle area for side vectors $(1,2,0)$ and $(0,1,2)$ as a decimal.",
      promptLatex: "\\frac12\\|(1,2,0)\\times(0,1,2)\\|",
      validation: {
        kind: "numeric",
        expected: 2.291287847,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross product is $(4,-2,1)$, so the triangle area is $\\frac12\\sqrt{21}\\approx2.291287847$.",
      solutionLatex: "\\frac{\\sqrt{21}}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "computation",
        "A2.4-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.4-C: Fill the perpendicularity checks for a cross product.",
      promptLatex: "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005641",
            promptMarkdown: "Dot check with the first vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0"],
            hintMarkdown: "The cross product is perpendicular to the first vector."
          },
          {
            id: "00000012-0000-4000-8000-000000005642",
            promptMarkdown: "Dot check with the second vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0"],
            hintMarkdown: "The cross product is perpendicular to the second vector."
          }
        ]
      },
      hints: [
        "Use the A2 method from A2.4 The cross product: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "A correct cross product is normal to both input vectors.",
      solutionLatex:
        "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "computation",
        "A2.4-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.5-T: Type the scalar triple product of $\\mathbf{a}$, $\\mathbf{b}$, and $\\mathbf{c}$.",
      promptLatex: "[\\mathbf{a},\\mathbf{b},\\mathbf{c}]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.5 Scalar triple product and volume: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Dot one vector with the cross product of the other two to get signed volume.",
      solutionLatex: "\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "application",
        "A2.5-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-T: Compute the signed scalar triple product for $(1,0,2)$, $(0,1,1)$, and $(2,1,0)$.",
      promptLatex: "(1,0,2)\\cdot((0,1,1)\\times(2,1,0))",
      validation: {
        kind: "numeric",
        expected: -5,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.5 Scalar triple product and volume: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "$(0,1,1)\\times(2,1,0)=(-1,2,-2)$, and dotting with $(1,0,2)$ gives $-5$.",
      solutionLatex: "-5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "application",
        "A2.5-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.5-T: Choose the correct volume interpretation.",
      promptLatex: "|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000563-a",
          label: "A",
          bodyMarkdown:
            "The absolute value of the scalar triple product is parallelepiped volume."
        },
        {
          id: "00000007-0000-4000-8000-000000000563-b",
          label: "B",
          bodyMarkdown:
            "The scalar triple product is a vector perpendicular to a plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000563-c",
          label: "C",
          bodyMarkdown: "A negative scalar triple product means the volume is negative."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000563-a"]
      },
      hints: [
        "Use the A2 method from A2.5 Scalar triple product and volume: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The sign records orientation; ordinary volume uses absolute value.",
      solutionLatex: "V=|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "application",
        "A2.5-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-T: If the scalar triple product is $-5$, enter the parallelepiped volume.",
      promptLatex: "|-5|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.5 Scalar triple product and volume: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "Volume is the absolute value, so $|-5|=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "application",
        "A2.5-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-T: Compute the scalar triple product for $(1,0,0)$, $(0,1,0)$, and $(2,3,0)$.",
      promptLatex: "(1,0,0)\\cdot((0,1,0)\\times(2,3,0))",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.5 Scalar triple product and volume: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "All three vectors lie in the $xy$-plane, so the scalar triple product is 0.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "application",
        "A2.5-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.5-D: Type the scalar triple product of $\\mathbf{a}$, $\\mathbf{b}$, and $\\mathbf{c}$.",
      promptLatex: "[\\mathbf{a},\\mathbf{b},\\mathbf{c}]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.5 Scalar triple product and volume: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Dot one vector with the cross product of the other two to get signed volume.",
      solutionLatex: "\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "definition",
        "A2.5-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-D: Compute the signed scalar triple product for $(1,0,2)$, $(0,1,1)$, and $(2,1,0)$.",
      promptLatex: "(1,0,2)\\cdot((0,1,1)\\times(2,1,0))",
      validation: {
        kind: "numeric",
        expected: -5,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.5 Scalar triple product and volume: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "$(0,1,1)\\times(2,1,0)=(-1,2,-2)$, and dotting with $(1,0,2)$ gives $-5$.",
      solutionLatex: "-5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "definition",
        "A2.5-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.5-D: Choose the correct volume interpretation.",
      promptLatex: "|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000573-a",
          label: "A",
          bodyMarkdown:
            "The absolute value of the scalar triple product is parallelepiped volume."
        },
        {
          id: "00000007-0000-4000-8000-000000000573-b",
          label: "B",
          bodyMarkdown:
            "The scalar triple product is a vector perpendicular to a plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000573-c",
          label: "C",
          bodyMarkdown: "A negative scalar triple product means the volume is negative."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000573-a"]
      },
      hints: [
        "Use the A2 method from A2.5 Scalar triple product and volume: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The sign records orientation; ordinary volume uses absolute value.",
      solutionLatex: "V=|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "definition",
        "A2.5-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-D: If the scalar triple product is $-5$, enter the parallelepiped volume.",
      promptLatex: "|-5|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.5 Scalar triple product and volume: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "Volume is the absolute value, so $|-5|=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "definition",
        "A2.5-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-D: Compute the scalar triple product for $(1,0,0)$, $(0,1,0)$, and $(2,3,0)$.",
      promptLatex: "(1,0,0)\\cdot((0,1,0)\\times(2,3,0))",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.5 Scalar triple product and volume: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "All three vectors lie in the $xy$-plane, so the scalar triple product is 0.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "definition",
        "A2.5-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.5-C: Type the scalar triple product of $\\mathbf{a}$, $\\mathbf{b}$, and $\\mathbf{c}$.",
      promptLatex: "[\\mathbf{a},\\mathbf{b},\\mathbf{c}]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.5 Scalar triple product and volume: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Dot one vector with the cross product of the other two to get signed volume.",
      solutionLatex: "\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "computation",
        "A2.5-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-C: Compute the signed scalar triple product for $(1,0,2)$, $(0,1,1)$, and $(2,1,0)$.",
      promptLatex: "(1,0,2)\\cdot((0,1,1)\\times(2,1,0))",
      validation: {
        kind: "numeric",
        expected: -5,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.5 Scalar triple product and volume: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "$(0,1,1)\\times(2,1,0)=(-1,2,-2)$, and dotting with $(1,0,2)$ gives $-5$.",
      solutionLatex: "-5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "computation",
        "A2.5-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.5-C: Choose the correct volume interpretation.",
      promptLatex: "|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000583-a",
          label: "A",
          bodyMarkdown:
            "The absolute value of the scalar triple product is parallelepiped volume."
        },
        {
          id: "00000007-0000-4000-8000-000000000583-b",
          label: "B",
          bodyMarkdown:
            "The scalar triple product is a vector perpendicular to a plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000583-c",
          label: "C",
          bodyMarkdown: "A negative scalar triple product means the volume is negative."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000583-a"]
      },
      hints: [
        "Use the A2 method from A2.5 Scalar triple product and volume: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The sign records orientation; ordinary volume uses absolute value.",
      solutionLatex: "V=|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "computation",
        "A2.5-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000584",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-C: If the scalar triple product is $-5$, enter the parallelepiped volume.",
      promptLatex: "|-5|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.5 Scalar triple product and volume: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "Volume is the absolute value, so $|-5|=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "computation",
        "A2.5-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000585",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-C: Compute the scalar triple product for $(1,0,0)$, $(0,1,0)$, and $(2,3,0)$.",
      promptLatex: "(1,0,0)\\cdot((0,1,0)\\times(2,3,0))",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.5 Scalar triple product and volume: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "All three vectors lie in the $xy$-plane, so the scalar triple product is 0.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "computation",
        "A2.5-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Type the Cartesian equation for the plane through $(1,2,0)$ with normal $(3,-1,2)$.",
      promptLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      validation: {
        kind: "latex",
        acceptedLatex: ["3x-y+2z=1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$(3,-1,2)\\cdot((x,y,z)-(1,2,0))=0$ expands to $3x-y+2z=1$.",
      solutionLatex: "3x-y+2z=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Enter a normal vector to the plane spanned by $(1,1,0)$ and $(0,1,2)$.",
      promptLatex: "(1,1,0)\\times(0,1,2)",
      validation: {
        kind: "vector",
        expected: [2, -2, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross product of two in-plane directions is a normal vector.",
      solutionLatex: "(2,-2,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Choose the correct normal-vector reading for a Cartesian plane.",
      promptLatex: "ax+by+cz=d",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000593-a",
          label: "A",
          bodyMarkdown: "The coefficients in $ax+by+cz=d$ form a normal vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000593-b",
          label: "B",
          bodyMarkdown:
            "The coefficients in $ax+by+cz=d$ form a direction vector in the plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000593-c",
          label: "C",
          bodyMarkdown: "A Cartesian plane equation has no normal vector."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000593-a"]
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The normal vector is perpendicular to every direction vector in the plane.",
      solutionLatex: "\\mathbf{n}=(a,b,c)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000594",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Enter the distance from $(1,2,3)$ to $2x-y+2z=4$ as a decimal.",
      promptLatex: "\\operatorname{dist}((1,2,3),2x-y+2z=4)",
      validation: {
        kind: "numeric",
        expected: 0.666666667,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The numerator is $|2-2+6-4|=2$ and the normal length is 3, so the distance is $\\frac23$.",
      solutionLatex: "\\frac{2}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000595",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.6-T: Compute the distance from $(0,1,2)$ to $x+2y+2z=3$.",
      promptLatex: "\\operatorname{dist}((0,1,2),x+2y+2z=3)",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The numerator is $|0+2+4-3|=3$ and the normal length is 3, so the distance is 1.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Type the Cartesian equation for the plane through $(1,2,0)$ with normal $(3,-1,2)$.",
      promptLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      validation: {
        kind: "latex",
        acceptedLatex: ["3x-y+2z=1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$(3,-1,2)\\cdot((x,y,z)-(1,2,0))=0$ expands to $3x-y+2z=1$.",
      solutionLatex: "3x-y+2z=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Enter a normal vector to the plane spanned by $(1,1,0)$ and $(0,1,2)$.",
      promptLatex: "(1,1,0)\\times(0,1,2)",
      validation: {
        kind: "vector",
        expected: [2, -2, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross product of two in-plane directions is a normal vector.",
      solutionLatex: "(2,-2,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Choose the correct normal-vector reading for a Cartesian plane.",
      promptLatex: "ax+by+cz=d",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000603-a",
          label: "A",
          bodyMarkdown: "The coefficients in $ax+by+cz=d$ form a normal vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000603-b",
          label: "B",
          bodyMarkdown:
            "The coefficients in $ax+by+cz=d$ form a direction vector in the plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000603-c",
          label: "C",
          bodyMarkdown: "A Cartesian plane equation has no normal vector."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000603-a"]
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The normal vector is perpendicular to every direction vector in the plane.",
      solutionLatex: "\\mathbf{n}=(a,b,c)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000604",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Enter the distance from $(1,2,3)$ to $2x-y+2z=4$ as a decimal.",
      promptLatex: "\\operatorname{dist}((1,2,3),2x-y+2z=4)",
      validation: {
        kind: "numeric",
        expected: 0.666666667,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The numerator is $|2-2+6-4|=2$ and the normal length is 3, so the distance is $\\frac23$.",
      solutionLatex: "\\frac{2}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000605",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.6-T: Compute the distance from $(0,1,2)$ to $x+2y+2z=3$.",
      promptLatex: "\\operatorname{dist}((0,1,2),x+2y+2z=3)",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The numerator is $|0+2+4-3|=3$ and the normal length is 3, so the distance is 1.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Type the Cartesian equation for the plane through $(1,2,0)$ with normal $(3,-1,2)$.",
      promptLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      validation: {
        kind: "latex",
        acceptedLatex: ["3x-y+2z=1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$(3,-1,2)\\cdot((x,y,z)-(1,2,0))=0$ expands to $3x-y+2z=1$.",
      solutionLatex: "3x-y+2z=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "application",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Enter a normal vector to the plane spanned by $(1,1,0)$ and $(0,1,2)$.",
      promptLatex: "(1,1,0)\\times(0,1,2)",
      validation: {
        kind: "vector",
        expected: [2, -2, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross product of two in-plane directions is a normal vector.",
      solutionLatex: "(2,-2,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "application",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Choose the correct normal-vector reading for a Cartesian plane.",
      promptLatex: "ax+by+cz=d",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000613-a",
          label: "A",
          bodyMarkdown: "The coefficients in $ax+by+cz=d$ form a normal vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000613-b",
          label: "B",
          bodyMarkdown:
            "The coefficients in $ax+by+cz=d$ form a direction vector in the plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000613-c",
          label: "C",
          bodyMarkdown: "A Cartesian plane equation has no normal vector."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000613-a"]
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The normal vector is perpendicular to every direction vector in the plane.",
      solutionLatex: "\\mathbf{n}=(a,b,c)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "application",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000614",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Enter the distance from $(1,2,3)$ to $2x-y+2z=4$ as a decimal.",
      promptLatex: "\\operatorname{dist}((1,2,3),2x-y+2z=4)",
      validation: {
        kind: "numeric",
        expected: 0.666666667,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The numerator is $|2-2+6-4|=2$ and the normal length is 3, so the distance is $\\frac23$.",
      solutionLatex: "\\frac{2}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "application",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000615",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.6-T: Compute the distance from $(0,1,2)$ to $x+2y+2z=3$.",
      promptLatex: "\\operatorname{dist}((0,1,2),x+2y+2z=3)",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The numerator is $|0+2+4-3|=3$ and the normal length is 3, so the distance is 1.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "application",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.6-D: Type the Cartesian equation for the plane through $(1,2,0)$ with normal $(3,-1,2)$.",
      promptLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      validation: {
        kind: "latex",
        acceptedLatex: ["3x-y+2z=1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$(3,-1,2)\\cdot((x,y,z)-(1,2,0))=0$ expands to $3x-y+2z=1$.",
      solutionLatex: "3x-y+2z=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.6-D: Enter a normal vector to the plane spanned by $(1,1,0)$ and $(0,1,2)$.",
      promptLatex: "(1,1,0)\\times(0,1,2)",
      validation: {
        kind: "vector",
        expected: [2, -2, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross product of two in-plane directions is a normal vector.",
      solutionLatex: "(2,-2,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.6-D: Choose the correct normal-vector reading for a Cartesian plane.",
      promptLatex: "ax+by+cz=d",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000623-a",
          label: "A",
          bodyMarkdown: "The coefficients in $ax+by+cz=d$ form a normal vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000623-b",
          label: "B",
          bodyMarkdown:
            "The coefficients in $ax+by+cz=d$ form a direction vector in the plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000623-c",
          label: "C",
          bodyMarkdown: "A Cartesian plane equation has no normal vector."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000623-a"]
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The normal vector is perpendicular to every direction vector in the plane.",
      solutionLatex: "\\mathbf{n}=(a,b,c)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000624",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.6-D: Enter the distance from $(1,2,3)$ to $2x-y+2z=4$ as a decimal.",
      promptLatex: "\\operatorname{dist}((1,2,3),2x-y+2z=4)",
      validation: {
        kind: "numeric",
        expected: 0.666666667,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The numerator is $|2-2+6-4|=2$ and the normal length is 3, so the distance is $\\frac23$.",
      solutionLatex: "\\frac{2}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000625",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.6-D: Compute the distance from $(0,1,2)$ to $x+2y+2z=3$.",
      promptLatex: "\\operatorname{dist}((0,1,2),x+2y+2z=3)",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The numerator is $|0+2+4-3|=3$ and the normal length is 3, so the distance is 1.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.6-C: Type the Cartesian equation for the plane through $(1,2,0)$ with normal $(3,-1,2)$.",
      promptLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      validation: {
        kind: "latex",
        acceptedLatex: ["3x-y+2z=1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "$(3,-1,2)\\cdot((x,y,z)-(1,2,0))=0$ expands to $3x-y+2z=1$.",
      solutionLatex: "3x-y+2z=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "computation",
        "A2.6-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.6-C: Enter a normal vector to the plane spanned by $(1,1,0)$ and $(0,1,2)$.",
      promptLatex: "(1,1,0)\\times(0,1,2)",
      validation: {
        kind: "vector",
        expected: [2, -2, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The cross product of two in-plane directions is a normal vector.",
      solutionLatex: "(2,-2,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "computation",
        "A2.6-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.6-C: Choose the correct normal-vector reading for a Cartesian plane.",
      promptLatex: "ax+by+cz=d",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000633-a",
          label: "A",
          bodyMarkdown: "The coefficients in $ax+by+cz=d$ form a normal vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000633-b",
          label: "B",
          bodyMarkdown:
            "The coefficients in $ax+by+cz=d$ form a direction vector in the plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000633-c",
          label: "C",
          bodyMarkdown: "A Cartesian plane equation has no normal vector."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000633-a"]
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The normal vector is perpendicular to every direction vector in the plane.",
      solutionLatex: "\\mathbf{n}=(a,b,c)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "computation",
        "A2.6-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000634",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.6-C: Enter the distance from $(1,2,3)$ to $2x-y+2z=4$ as a decimal.",
      promptLatex: "\\operatorname{dist}((1,2,3),2x-y+2z=4)",
      validation: {
        kind: "numeric",
        expected: 0.666666667,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The numerator is $|2-2+6-4|=2$ and the normal length is 3, so the distance is $\\frac23$.",
      solutionLatex: "\\frac{2}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "computation",
        "A2.6-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000635",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.6-C: Compute the distance from $(0,1,2)$ to $x+2y+2z=3$.",
      promptLatex: "\\operatorname{dist}((0,1,2),x+2y+2z=3)",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.6 Planes in R^3: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The numerator is $|0+2+4-3|=3$ and the normal length is 3, so the distance is 1.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "computation",
        "A2.6-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A2.7-A: A Maple-style dot-product command should represent which mathematical operation?",
      promptLatex: "\\mathbf{u}\\cdot\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}\\cdot\\mathbf{v}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.7 Geometry and Maple: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Software checks the scalar dot product after the mathematical setup is clear.",
      solutionLatex: "\\mathbf{u}\\cdot\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ],
      tags: [
        "A2",
        "A2.7",
        "application",
        "A2.7-A",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "A2.7-A: Use component arithmetic to check the Maple-style cross product $(1,1,0)\\times(0,1,2)$. Enter the result.",
      promptLatex: "(1,1,0)\\times(0,1,2)",
      validation: {
        kind: "vector",
        expected: [2, -2, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.7 Geometry and Maple: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "The checked cross product is $(2,-2,1)$.",
      solutionLatex: "(2,-2,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ],
      tags: [
        "A2",
        "A2.7",
        "application",
        "A2.7-A",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A2.7-A: Choose the correct role of Maple-style support in A2.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000643-a",
          label: "A",
          bodyMarkdown:
            "Use software as an arithmetic check after selecting dot, cross, triple product, projection, or distance."
        },
        {
          id: "00000007-0000-4000-8000-000000000643-b",
          label: "B",
          bodyMarkdown: "Use software output without writing the vector formula."
        },
        {
          id: "00000007-0000-4000-8000-000000000643-c",
          label: "C",
          bodyMarkdown: "Use dot products for every A2 geometry computation."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000643-a"]
      },
      hints: [
        "Use the A2 method from A2.7 Geometry and Maple: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The exam skill is choosing the right vector product; software can check the arithmetic.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ],
      tags: [
        "A2",
        "A2.7",
        "application",
        "A2.7-A",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A2.7-C: A Maple-style dot-product command should represent which mathematical operation?",
      promptLatex: "\\mathbf{u}\\cdot\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}\\cdot\\mathbf{v}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.7 Geometry and Maple: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Software checks the scalar dot product after the mathematical setup is clear.",
      solutionLatex: "\\mathbf{u}\\cdot\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ],
      tags: [
        "A2",
        "A2.7",
        "computation",
        "A2.7-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "A2.7-C: Use component arithmetic to check the Maple-style cross product $(1,1,0)\\times(0,1,2)$. Enter the result.",
      promptLatex: "(1,1,0)\\times(0,1,2)",
      validation: {
        kind: "vector",
        expected: [2, -2, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.7 Geometry and Maple: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown: "The checked cross product is $(2,-2,1)$.",
      solutionLatex: "(2,-2,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ],
      tags: [
        "A2",
        "A2.7",
        "computation",
        "A2.7-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A2.7-C: Choose the correct role of Maple-style support in A2.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000653-a",
          label: "A",
          bodyMarkdown:
            "Use software as an arithmetic check after selecting dot, cross, triple product, projection, or distance."
        },
        {
          id: "00000007-0000-4000-8000-000000000653-b",
          label: "B",
          bodyMarkdown: "Use software output without writing the vector formula."
        },
        {
          id: "00000007-0000-4000-8000-000000000653-c",
          label: "C",
          bodyMarkdown: "Use dot products for every A2 geometry computation."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000653-a"]
      },
      hints: [
        "Use the A2 method from A2.7 Geometry and Maple: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "The exam skill is choosing the right vector product; software can check the arithmetic.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ],
      tags: [
        "A2",
        "A2.7",
        "computation",
        "A2.7-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A2.P-Q: Type the point-normal setup for a plane through point $\\mathbf{a}$ with normal $\\mathbf{n}$.",
      promptLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
          "(\\mathbf{x}-\\mathbf{a})\\cdot\\mathbf{n}=0"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A2 method from A2.P Problems for Chapter 2: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "A point-normal plane equation says the offset from the point is perpendicular to the normal.",
      solutionLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ],
      tags: [
        "A2",
        "A2.P",
        "computation",
        "A2.P-Q",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "A2.P-Q: A scalar triple product is $-5$. Enter the corresponding volume.",
      promptLatex: "|(1,0,2)\\cdot((0,1,1)\\times(2,1,0))|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A2 method from A2.P Problems for Chapter 2: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "Volume is the absolute value of the signed scalar triple product.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ],
      tags: [
        "A2",
        "A2.P",
        "computation",
        "A2.P-Q",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A2.P-Q: Choose the best A2 product-selection summary.",
      promptLatex:
        "\\mathbf{u}\\cdot\\mathbf{v},\\quad \\mathbf{u}\\times\\mathbf{v},\\quad \\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000663-a",
          label: "A",
          bodyMarkdown:
            "Dot product handles angles and projections; cross product handles normals and areas; scalar triple product handles volume."
        },
        {
          id: "00000007-0000-4000-8000-000000000663-b",
          label: "B",
          bodyMarkdown: "Dot product handles areas and volumes directly."
        },
        {
          id: "00000007-0000-4000-8000-000000000663-c",
          label: "C",
          bodyMarkdown: "Cross product handles projections in $\\mathbb{R}^n$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000663-a"]
      },
      hints: [
        "Use the A2 method from A2.P Problems for Chapter 2: choose dot, projection, cross, scalar triple product, or normal-vector form first.",
        "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
      ],
      solutionMarkdown:
        "A2 exam fluency starts with choosing the correct vector product.",
      solutionLatex:
        "\\text{dot: angles/projections},\\ \\text{cross: normals/areas},\\ \\text{triple: volume}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ],
      tags: [
        "A2",
        "A2.P",
        "computation",
        "A2.P-Q",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000003",
      title: "A2 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000000361",
        "00000007-0000-4000-8000-000000000362",
        "00000007-0000-4000-8000-000000000363",
        "00000007-0000-4000-8000-000000000364",
        "00000007-0000-4000-8000-000000000365",
        "00000007-0000-4000-8000-000000000371"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2",
          note: "A2"
        }
      ],
      tags: ["A2", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000006",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "line-plane-explorer",
      title: "A2: Line and Plane Explorer",
      promptMarkdown:
        "Use the line and plane explorer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2",
          note: "A2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000007",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "scalar-triple-volume",
      title: "A2: Scalar Triple Product and Volume Lab",
      promptMarkdown:
        "Use the scalar triple product and volume lab to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2",
          note: "A2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000008",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "point-plane-distance",
      title: "A2: Point-Plane Distance Lab",
      promptMarkdown:
        "Use the point-plane distance lab to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2",
          note: "A2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "function-inequality-refresher",
      title: "A2: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2",
          note: "A2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000010",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "proof-step-fill",
      title: "A2: Proof Step-Fill Trainer",
      promptMarkdown:
        "Use the proof step-fill trainer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2",
          note: "A2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "maple-sandbox",
      title: "A2: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2",
          note: "A2"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000000361",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000361",
      title: "A2.1-T A2 answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000362",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000362",
      title: "A2.1-T A2 answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000363",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000363",
      title: "A2.1-T A2 answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000364",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000364",
      title: "A2.1-T A2 answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000365",
      title: "A2.1-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000371",
      title: "A2.1-C A2 answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000372",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000372",
      title: "A2.1-C A2 answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000373",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000373",
      title: "A2.1-C A2 answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000374",
      title: "A2.1-C A2 answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000375",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000375",
      title: "A2.1-C A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000381",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000381",
      title: "A2.2-T A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000382",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000382",
      title: "A2.2-T A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000383",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000383",
      title: "A2.2-T A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000384",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000384",
      title: "A2.2-T A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000385",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000385",
      title: "A2.2-T A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000391",
      title: "A2.2-D A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000392",
      title: "A2.2-D A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000393",
      title: "A2.2-D A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000394",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000394",
      title: "A2.2-D A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000395",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000395",
      title: "A2.2-D A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000401",
      title: "A2.2-H A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000402",
      title: "A2.2-H A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000403",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000403",
      title: "A2.2-H A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000404",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000404",
      title: "A2.2-H A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000405",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000405",
      title: "A2.2-H A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000411",
      title: "A2.2-C A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000412",
      title: "A2.2-C A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000413",
      title: "A2.2-C A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000414",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000414",
      title: "A2.2-C A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000415",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000415",
      title: "A2.2-C A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000421",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000422",
      title: "A2.3-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000423",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000423",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000424",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000424",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000425",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000425",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000431",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000432",
      title: "A2.3-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000433",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000434",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000435",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000441",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000442",
      title: "A2.3-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000443",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000444",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000445",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000451",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000452",
      title: "A2.3-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000453",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000454",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000455",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000461",
      title: "A2.3-D A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000462",
      title: "A2.3-D A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000463",
      title: "A2.3-D A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000464",
      title: "A2.3-D A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000465",
      title: "A2.3-D A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000471",
      title: "A2.3-H A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000472",
      title: "A2.3-H A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000473",
      title: "A2.3-H A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000481",
      title: "A2.3-C A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000482",
      title: "A2.3-C A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000483",
      title: "A2.3-C A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000484",
      title: "A2.3-C A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000485",
      title: "A2.3-C A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000491",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000492",
      title: "A2.4-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000493",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000494",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000494",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000495",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000495",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000501",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000502",
      title: "A2.4-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000503",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000511",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000512",
      title: "A2.4-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000513",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000514",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000515",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000521",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000522",
      title: "A2.4-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000523",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000524",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000525",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000531",
      title: "A2.4-D A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000532",
      title: "A2.4-D A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000533",
      title: "A2.4-D A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000534",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000534",
      title: "A2.4-D A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000535",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000535",
      title: "A2.4-D A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000541",
      title: "A2.4-H A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000542",
      title: "A2.4-H A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000543",
      title: "A2.4-H A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000544",
      title: "A2.4-H A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000545",
      title: "A2.4-H A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000551",
      title: "A2.4-C A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000552",
      title: "A2.4-C A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000553",
      title: "A2.4-C A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000554",
      title: "A2.4-C A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000555",
      title: "A2.4-C A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000561",
      title: "A2.5-T A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000562",
      title: "A2.5-T A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000563",
      title: "A2.5-T A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000564",
      title: "A2.5-T A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000565",
      title: "A2.5-T A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000571",
      title: "A2.5-D A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000572",
      title: "A2.5-D A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000573",
      title: "A2.5-D A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000574",
      title: "A2.5-D A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000575",
      title: "A2.5-D A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000581",
      title: "A2.5-C A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000582",
      title: "A2.5-C A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000583",
      title: "A2.5-C A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000584",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000584",
      title: "A2.5-C A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000585",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000585",
      title: "A2.5-C A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000591",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000592",
      title: "A2.6-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000593",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000594",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000594",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000595",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000595",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000601",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000602",
      title: "A2.6-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000603",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000604",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000604",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000605",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000605",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000611",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000612",
      title: "A2.6-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000613",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000614",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000614",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000615",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000615",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000621",
      title: "A2.6-D A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000622",
      title: "A2.6-D A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000623",
      title: "A2.6-D A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000624",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000624",
      title: "A2.6-D A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000625",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000625",
      title: "A2.6-D A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000631",
      title: "A2.6-C A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000632",
      title: "A2.6-C A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000633",
      title: "A2.6-C A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000634",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000634",
      title: "A2.6-C A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000635",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000635",
      title: "A2.6-C A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000641",
      title: "A2.7-A A2 answer help",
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
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000642",
      title: "A2.7-A A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000643",
      title: "A2.7-A A2 answer help",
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
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000651",
      title: "A2.7-C A2 answer help",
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
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000652",
      title: "A2.7-C A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000653",
      title: "A2.7-C A2 answer help",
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
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000661",
      title: "A2.P-Q A2 answer help",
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
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000662",
      title: "A2.P-Q A2 answer help",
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
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000663",
      title: "A2.P-Q A2 answer help",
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
          sectionCode: "A2.P",
          note: "A2.P-Q"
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
    id: "00000008-0000-4000-8000-000000000003",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "a2-boss",
    title: "A2 Boss Fight: Vector Geometry",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000003",
    questionIds: [
      "00000007-0000-4000-8000-000000000361",
      "00000007-0000-4000-8000-000000000362",
      "00000007-0000-4000-8000-000000000363",
      "00000007-0000-4000-8000-000000000364",
      "00000007-0000-4000-8000-000000000365",
      "00000007-0000-4000-8000-000000000371",
      "00000007-0000-4000-8000-000000000372",
      "00000007-0000-4000-8000-000000000373",
      "00000007-0000-4000-8000-000000000374",
      "00000007-0000-4000-8000-000000000375"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000004"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A2",
        note: "A2"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "A2.1-T#037",
      code: "A2.1-T",
      chapterCode: "A2",
      sectionCode: "A2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000361",
        "00000007-0000-4000-8000-000000000362",
        "00000007-0000-4000-8000-000000000363",
        "00000007-0000-4000-8000-000000000364",
        "00000007-0000-4000-8000-000000000365"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000361",
        "00000007-0000-4000-8000-000000000362",
        "00000007-0000-4000-8000-000000000363",
        "00000007-0000-4000-8000-000000000364",
        "00000007-0000-4000-8000-000000000365"
      ]
    },
    {
      leafKey: "A2.1-C#038",
      code: "A2.1-C",
      chapterCode: "A2",
      sectionCode: "A2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000371",
        "00000007-0000-4000-8000-000000000372",
        "00000007-0000-4000-8000-000000000373",
        "00000007-0000-4000-8000-000000000374",
        "00000007-0000-4000-8000-000000000375"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000371",
        "00000007-0000-4000-8000-000000000372",
        "00000007-0000-4000-8000-000000000373",
        "00000007-0000-4000-8000-000000000374",
        "00000007-0000-4000-8000-000000000375"
      ]
    },
    {
      leafKey: "A2.2-T#039",
      code: "A2.2-T",
      chapterCode: "A2",
      sectionCode: "A2.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000381",
        "00000007-0000-4000-8000-000000000382",
        "00000007-0000-4000-8000-000000000383",
        "00000007-0000-4000-8000-000000000384",
        "00000007-0000-4000-8000-000000000385"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000381",
        "00000007-0000-4000-8000-000000000382",
        "00000007-0000-4000-8000-000000000383",
        "00000007-0000-4000-8000-000000000385"
      ]
    },
    {
      leafKey: "A2.2-D#040",
      code: "A2.2-D",
      chapterCode: "A2",
      sectionCode: "A2.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000391",
        "00000007-0000-4000-8000-000000000392",
        "00000007-0000-4000-8000-000000000393",
        "00000007-0000-4000-8000-000000000394",
        "00000007-0000-4000-8000-000000000395"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000391",
        "00000007-0000-4000-8000-000000000392",
        "00000007-0000-4000-8000-000000000393",
        "00000007-0000-4000-8000-000000000395"
      ]
    },
    {
      leafKey: "A2.2-H#041",
      code: "A2.2-H",
      chapterCode: "A2",
      sectionCode: "A2.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000401",
        "00000007-0000-4000-8000-000000000402",
        "00000007-0000-4000-8000-000000000403",
        "00000007-0000-4000-8000-000000000404",
        "00000007-0000-4000-8000-000000000405"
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
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000401",
        "00000007-0000-4000-8000-000000000402",
        "00000007-0000-4000-8000-000000000403",
        "00000007-0000-4000-8000-000000000405"
      ]
    },
    {
      leafKey: "A2.2-C#042",
      code: "A2.2-C",
      chapterCode: "A2",
      sectionCode: "A2.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000411",
        "00000007-0000-4000-8000-000000000412",
        "00000007-0000-4000-8000-000000000413",
        "00000007-0000-4000-8000-000000000414",
        "00000007-0000-4000-8000-000000000415"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000411",
        "00000007-0000-4000-8000-000000000412",
        "00000007-0000-4000-8000-000000000413",
        "00000007-0000-4000-8000-000000000415"
      ]
    },
    {
      leafKey: "A2.3-T#043",
      code: "A2.3-T",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000421",
        "00000007-0000-4000-8000-000000000422",
        "00000007-0000-4000-8000-000000000423",
        "00000007-0000-4000-8000-000000000424",
        "00000007-0000-4000-8000-000000000425"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000421",
        "00000007-0000-4000-8000-000000000422",
        "00000007-0000-4000-8000-000000000423",
        "00000007-0000-4000-8000-000000000424"
      ]
    },
    {
      leafKey: "A2.3-T#044",
      code: "A2.3-T",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000431",
        "00000007-0000-4000-8000-000000000432",
        "00000007-0000-4000-8000-000000000433",
        "00000007-0000-4000-8000-000000000434",
        "00000007-0000-4000-8000-000000000435"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000431",
        "00000007-0000-4000-8000-000000000432",
        "00000007-0000-4000-8000-000000000433",
        "00000007-0000-4000-8000-000000000434"
      ]
    },
    {
      leafKey: "A2.3-T#045",
      code: "A2.3-T",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000441",
        "00000007-0000-4000-8000-000000000442",
        "00000007-0000-4000-8000-000000000443",
        "00000007-0000-4000-8000-000000000444",
        "00000007-0000-4000-8000-000000000445"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000441",
        "00000007-0000-4000-8000-000000000442",
        "00000007-0000-4000-8000-000000000443",
        "00000007-0000-4000-8000-000000000444"
      ]
    },
    {
      leafKey: "A2.3-T#046",
      code: "A2.3-T",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000451",
        "00000007-0000-4000-8000-000000000452",
        "00000007-0000-4000-8000-000000000453",
        "00000007-0000-4000-8000-000000000454",
        "00000007-0000-4000-8000-000000000455"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000451",
        "00000007-0000-4000-8000-000000000452",
        "00000007-0000-4000-8000-000000000453",
        "00000007-0000-4000-8000-000000000454"
      ]
    },
    {
      leafKey: "A2.3-D#047",
      code: "A2.3-D",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000461",
        "00000007-0000-4000-8000-000000000462",
        "00000007-0000-4000-8000-000000000463",
        "00000007-0000-4000-8000-000000000464",
        "00000007-0000-4000-8000-000000000465"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000461",
        "00000007-0000-4000-8000-000000000462",
        "00000007-0000-4000-8000-000000000463",
        "00000007-0000-4000-8000-000000000464"
      ]
    },
    {
      leafKey: "A2.3-H#048",
      code: "A2.3-H",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000471",
        "00000007-0000-4000-8000-000000000472",
        "00000007-0000-4000-8000-000000000473"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "proof-step-fill",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000471",
        "00000007-0000-4000-8000-000000000472",
        "00000007-0000-4000-8000-000000000473"
      ]
    },
    {
      leafKey: "A2.3-C#049",
      code: "A2.3-C",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000481",
        "00000007-0000-4000-8000-000000000482",
        "00000007-0000-4000-8000-000000000483",
        "00000007-0000-4000-8000-000000000484",
        "00000007-0000-4000-8000-000000000485"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000481",
        "00000007-0000-4000-8000-000000000482",
        "00000007-0000-4000-8000-000000000483",
        "00000007-0000-4000-8000-000000000484"
      ]
    },
    {
      leafKey: "A2.4-T#050",
      code: "A2.4-T",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000491",
        "00000007-0000-4000-8000-000000000492",
        "00000007-0000-4000-8000-000000000493",
        "00000007-0000-4000-8000-000000000494",
        "00000007-0000-4000-8000-000000000495"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000491",
        "00000007-0000-4000-8000-000000000492",
        "00000007-0000-4000-8000-000000000493",
        "00000007-0000-4000-8000-000000000494"
      ]
    },
    {
      leafKey: "A2.4-T#051",
      code: "A2.4-T",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000501",
        "00000007-0000-4000-8000-000000000502",
        "00000007-0000-4000-8000-000000000503"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "proof-step-fill",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000501",
        "00000007-0000-4000-8000-000000000502",
        "00000007-0000-4000-8000-000000000503"
      ]
    },
    {
      leafKey: "A2.4-T#052",
      code: "A2.4-T",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000511",
        "00000007-0000-4000-8000-000000000512",
        "00000007-0000-4000-8000-000000000513",
        "00000007-0000-4000-8000-000000000514",
        "00000007-0000-4000-8000-000000000515"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000511",
        "00000007-0000-4000-8000-000000000512",
        "00000007-0000-4000-8000-000000000513",
        "00000007-0000-4000-8000-000000000514"
      ]
    },
    {
      leafKey: "A2.4-T#053",
      code: "A2.4-T",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000521",
        "00000007-0000-4000-8000-000000000522",
        "00000007-0000-4000-8000-000000000523",
        "00000007-0000-4000-8000-000000000524",
        "00000007-0000-4000-8000-000000000525"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000521",
        "00000007-0000-4000-8000-000000000522",
        "00000007-0000-4000-8000-000000000523",
        "00000007-0000-4000-8000-000000000524"
      ]
    },
    {
      leafKey: "A2.4-D#054",
      code: "A2.4-D",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000531",
        "00000007-0000-4000-8000-000000000532",
        "00000007-0000-4000-8000-000000000533",
        "00000007-0000-4000-8000-000000000534",
        "00000007-0000-4000-8000-000000000535"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000531",
        "00000007-0000-4000-8000-000000000532",
        "00000007-0000-4000-8000-000000000533",
        "00000007-0000-4000-8000-000000000534"
      ]
    },
    {
      leafKey: "A2.4-H#055",
      code: "A2.4-H",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000541",
        "00000007-0000-4000-8000-000000000542",
        "00000007-0000-4000-8000-000000000543",
        "00000007-0000-4000-8000-000000000544",
        "00000007-0000-4000-8000-000000000545"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "proof-step-fill",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000541",
        "00000007-0000-4000-8000-000000000542",
        "00000007-0000-4000-8000-000000000543",
        "00000007-0000-4000-8000-000000000544"
      ]
    },
    {
      leafKey: "A2.4-C#056",
      code: "A2.4-C",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000551",
        "00000007-0000-4000-8000-000000000552",
        "00000007-0000-4000-8000-000000000553",
        "00000007-0000-4000-8000-000000000554",
        "00000007-0000-4000-8000-000000000555"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000551",
        "00000007-0000-4000-8000-000000000552",
        "00000007-0000-4000-8000-000000000553",
        "00000007-0000-4000-8000-000000000554"
      ]
    },
    {
      leafKey: "A2.5-T#057",
      code: "A2.5-T",
      chapterCode: "A2",
      sectionCode: "A2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000561",
        "00000007-0000-4000-8000-000000000562",
        "00000007-0000-4000-8000-000000000563",
        "00000007-0000-4000-8000-000000000564",
        "00000007-0000-4000-8000-000000000565"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq", "numeric", "numeric"],
      questionCount: 5,
      widgetKey: "scalar-triple-volume",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000561",
        "00000007-0000-4000-8000-000000000562",
        "00000007-0000-4000-8000-000000000563",
        "00000007-0000-4000-8000-000000000564",
        "00000007-0000-4000-8000-000000000565"
      ]
    },
    {
      leafKey: "A2.5-D#058",
      code: "A2.5-D",
      chapterCode: "A2",
      sectionCode: "A2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000571",
        "00000007-0000-4000-8000-000000000572",
        "00000007-0000-4000-8000-000000000573",
        "00000007-0000-4000-8000-000000000574",
        "00000007-0000-4000-8000-000000000575"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq", "numeric", "numeric"],
      questionCount: 5,
      widgetKey: "scalar-triple-volume",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000571",
        "00000007-0000-4000-8000-000000000572",
        "00000007-0000-4000-8000-000000000573",
        "00000007-0000-4000-8000-000000000574",
        "00000007-0000-4000-8000-000000000575"
      ]
    },
    {
      leafKey: "A2.5-C#059",
      code: "A2.5-C",
      chapterCode: "A2",
      sectionCode: "A2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000581",
        "00000007-0000-4000-8000-000000000582",
        "00000007-0000-4000-8000-000000000583",
        "00000007-0000-4000-8000-000000000584",
        "00000007-0000-4000-8000-000000000585"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq", "numeric", "numeric"],
      questionCount: 5,
      widgetKey: "scalar-triple-volume",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000581",
        "00000007-0000-4000-8000-000000000582",
        "00000007-0000-4000-8000-000000000583",
        "00000007-0000-4000-8000-000000000584",
        "00000007-0000-4000-8000-000000000585"
      ]
    },
    {
      leafKey: "A2.6-T#060",
      code: "A2.6-T",
      chapterCode: "A2",
      sectionCode: "A2.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000591",
        "00000007-0000-4000-8000-000000000592",
        "00000007-0000-4000-8000-000000000593",
        "00000007-0000-4000-8000-000000000594",
        "00000007-0000-4000-8000-000000000595"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "numeric"],
      questionCount: 5,
      widgetKey: "point-plane-distance",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000591",
        "00000007-0000-4000-8000-000000000592",
        "00000007-0000-4000-8000-000000000593",
        "00000007-0000-4000-8000-000000000594",
        "00000007-0000-4000-8000-000000000595"
      ]
    },
    {
      leafKey: "A2.6-T#061",
      code: "A2.6-T",
      chapterCode: "A2",
      sectionCode: "A2.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000601",
        "00000007-0000-4000-8000-000000000602",
        "00000007-0000-4000-8000-000000000603",
        "00000007-0000-4000-8000-000000000604",
        "00000007-0000-4000-8000-000000000605"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "numeric"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000601",
        "00000007-0000-4000-8000-000000000602",
        "00000007-0000-4000-8000-000000000603",
        "00000007-0000-4000-8000-000000000604",
        "00000007-0000-4000-8000-000000000605"
      ]
    },
    {
      leafKey: "A2.6-T#062",
      code: "A2.6-T",
      chapterCode: "A2",
      sectionCode: "A2.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000611",
        "00000007-0000-4000-8000-000000000612",
        "00000007-0000-4000-8000-000000000613",
        "00000007-0000-4000-8000-000000000614",
        "00000007-0000-4000-8000-000000000615"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "numeric"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000611",
        "00000007-0000-4000-8000-000000000612",
        "00000007-0000-4000-8000-000000000613",
        "00000007-0000-4000-8000-000000000614",
        "00000007-0000-4000-8000-000000000615"
      ]
    },
    {
      leafKey: "A2.6-D#063",
      code: "A2.6-D",
      chapterCode: "A2",
      sectionCode: "A2.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000621",
        "00000007-0000-4000-8000-000000000622",
        "00000007-0000-4000-8000-000000000623",
        "00000007-0000-4000-8000-000000000624",
        "00000007-0000-4000-8000-000000000625"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "numeric"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000621",
        "00000007-0000-4000-8000-000000000622",
        "00000007-0000-4000-8000-000000000623",
        "00000007-0000-4000-8000-000000000624",
        "00000007-0000-4000-8000-000000000625"
      ]
    },
    {
      leafKey: "A2.6-C#064",
      code: "A2.6-C",
      chapterCode: "A2",
      sectionCode: "A2.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000631",
        "00000007-0000-4000-8000-000000000632",
        "00000007-0000-4000-8000-000000000633",
        "00000007-0000-4000-8000-000000000634",
        "00000007-0000-4000-8000-000000000635"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "numeric"],
      questionCount: 5,
      widgetKey: "point-plane-distance",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000631",
        "00000007-0000-4000-8000-000000000632",
        "00000007-0000-4000-8000-000000000633",
        "00000007-0000-4000-8000-000000000634",
        "00000007-0000-4000-8000-000000000635"
      ]
    },
    {
      leafKey: "A2.7-A#065",
      code: "A2.7-A",
      chapterCode: "A2",
      sectionCode: "A2.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000641",
        "00000007-0000-4000-8000-000000000642",
        "00000007-0000-4000-8000-000000000643"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000641",
        "00000007-0000-4000-8000-000000000642",
        "00000007-0000-4000-8000-000000000643"
      ]
    },
    {
      leafKey: "A2.7-C#066",
      code: "A2.7-C",
      chapterCode: "A2",
      sectionCode: "A2.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000651",
        "00000007-0000-4000-8000-000000000652",
        "00000007-0000-4000-8000-000000000653"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000651",
        "00000007-0000-4000-8000-000000000652",
        "00000007-0000-4000-8000-000000000653"
      ]
    },
    {
      leafKey: "A2.P-Q#067",
      code: "A2.P-Q",
      chapterCode: "A2",
      sectionCode: "A2.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000661",
        "00000007-0000-4000-8000-000000000662",
        "00000007-0000-4000-8000-000000000663"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000661",
        "00000007-0000-4000-8000-000000000662",
        "00000007-0000-4000-8000-000000000663"
      ]
    }
  ]
};
