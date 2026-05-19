import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000002",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A1",
    strand: "algebra",
    title: "Introduction to Vectors",
    order: 2,
    topicIds: ["00000002-0000-4000-8000-000000000002"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A1",
        note: "A1"
      }
    ],
    summary: "Full-course study track for Introduction to Vectors."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000002",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A1",
    strand: "algebra",
    course: "shared",
    title: "Introduction to Vectors",
    summary:
      "scalar versus vector quantities; magnitude and direction; geometric vector notation. geometric vectors as the notes' first model of vectors before the algebraic R^n definition. two-dimensional vector quantities, bearings, component resol...",
    order: 2,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000001"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000004",
      "00000003-0000-4000-8000-000000000005",
      "00000003-0000-4000-8000-000000000006",
      "00000003-0000-4000-8000-000000000007",
      "00000003-0000-4000-8000-000000000008",
      "00000003-0000-4000-8000-000000000009",
      "00000003-0000-4000-8000-000000000010",
      "00000003-0000-4000-8000-000000000011",
      "00000003-0000-4000-8000-000000000012",
      "00000003-0000-4000-8000-000000000013",
      "00000003-0000-4000-8000-000000000014",
      "00000003-0000-4000-8000-000000000015",
      "00000003-0000-4000-8000-000000000016",
      "00000003-0000-4000-8000-000000000017",
      "00000003-0000-4000-8000-000000000018",
      "00000003-0000-4000-8000-000000000019",
      "00000003-0000-4000-8000-000000000020",
      "00000003-0000-4000-8000-000000000021",
      "00000003-0000-4000-8000-000000000022",
      "00000003-0000-4000-8000-000000000023",
      "00000003-0000-4000-8000-000000000024",
      "00000003-0000-4000-8000-000000000025",
      "00000003-0000-4000-8000-000000000026",
      "00000003-0000-4000-8000-000000000027",
      "00000003-0000-4000-8000-000000000028",
      "00000003-0000-4000-8000-000000000029",
      "00000003-0000-4000-8000-000000000030",
      "00000003-0000-4000-8000-000000000031",
      "00000003-0000-4000-8000-000000000032",
      "00000003-0000-4000-8000-000000000033",
      "00000003-0000-4000-8000-000000000034",
      "00000003-0000-4000-8000-000000000035",
      "00000003-0000-4000-8000-000000000036"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A1",
        note: "A1"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.1-T",
      title: "Topic: scalar versus vector quantities",
      order: 4,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000031",
        "00000007-0000-4000-8000-000000000032",
        "00000007-0000-4000-8000-000000000033",
        "00000007-0000-4000-8000-000000000034",
        "00000007-0000-4000-8000-000000000035"
      ],
      lessonMarkdown:
        "What this means:\nA scalar quantity is described by size only, such as mass, temperature, or distance. A vector quantity needs both size and direction, such as displacement, velocity, force, or an electric field. In MATH1A the notation $\\mathbf{a}$ represents the vector and $\\|\\mathbf{a}\\|$ represents its magnitude.\n\nThe exam habit is to separate the object from its size: $\\mathbf{a}$ is not the same thing as $\\|\\mathbf{a}\\|$. A displacement of 5 metres east and a displacement of 5 metres north have the same magnitude but are different vectors.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.1-T",
      title:
        "Subtopic: geometric vectors as the notes' first model of vectors before the algebraic R^n d...",
      order: 5,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000041",
        "00000007-0000-4000-8000-000000000042",
        "00000007-0000-4000-8000-000000000043",
        "00000007-0000-4000-8000-000000000044",
        "00000007-0000-4000-8000-000000000045"
      ],
      lessonMarkdown:
        "What this means:\nThe first model of a vector in the notes is geometric: a directed line segment with length and direction. It is a free vector, so moving the arrow without rotating or stretching it does not change the vector. Two geometric vectors are equal exactly when they have the same magnitude and direction.\n\nThis viewpoint is the bridge to proofs. If $\\overrightarrow{AB}=\\overrightarrow{CD}$, then the arrows are parallel, have the same length, and point in the same direction.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000006",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.1-T",
      title:
        "Subtopic: two-dimensional vector quantities, bearings, component resolution, and displaceme...",
      order: 6,
      contentType: "application",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000051",
        "00000007-0000-4000-8000-000000000052",
        "00000007-0000-4000-8000-000000000053",
        "00000007-0000-4000-8000-000000000054",
        "00000007-0000-4000-8000-000000000055"
      ],
      lessonMarkdown:
        "What this means:\nTwo-dimensional vector problems often start from a distance and a bearing. With $\\mathbf{i}$ east and $\\mathbf{j}$ north, a distance $d$ on bearing $\\theta$ has components\n\n$$d(\\sin\\theta\\,\\mathbf{i}+\\cos\\theta\\,\\mathbf{j})$$\n\nbecause bearings are measured clockwise from north. If the angle is measured from the positive east axis instead, swap the sine/cosine convention to the standard Cartesian form.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000007",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.1-D",
      title: "Definitions: zero vector",
      order: 7,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000061",
        "00000007-0000-4000-8000-000000000062",
        "00000007-0000-4000-8000-000000000063",
        "00000007-0000-4000-8000-000000000064",
        "00000007-0000-4000-8000-000000000065"
      ],
      lessonMarkdown:
        "What this means:\nThe zero vector $\\mathbf{0}$ has magnitude 0 and no preferred direction. Vector addition is the head-to-tail rule, and the parallelogram rule is the same addition drawn with a common tail. The negative vector $-\\mathbf{a}$ has the same magnitude as $\\mathbf{a}$ but the opposite direction. Subtraction means adding the negative:\n\n$$\\mathbf{a}-\\mathbf{b}=\\mathbf{a}+(-\\mathbf{b})$$\n\nScalar multiplication changes length by $|\\lambda|$ and reverses direction when $\\lambda<0$.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000008",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.1-C",
      title: "Worked examples: simplify vector expressions",
      order: 8,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000071",
        "00000007-0000-4000-8000-000000000072",
        "00000007-0000-4000-8000-000000000073",
        "00000007-0000-4000-8000-000000000074",
        "00000007-0000-4000-8000-000000000075"
      ],
      lessonMarkdown:
        "What this means:\nThe worked examples in this section train a repeatable proof pattern: name the relevant points, rewrite arrows using head-to-tail addition, and compare scalar multiples when proving parallelism or segment ratios. The essential identity is\n\n$$\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$$\n\nFor medians and fixed-ratio division, introduce midpoint or ratio points with vector equations rather than relying on a diagram.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.2-T",
      title: "Topic: coordinate vectors in R^2 and R^n",
      order: 9,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000081",
        "00000007-0000-4000-8000-000000000082",
        "00000007-0000-4000-8000-000000000083",
        "00000007-0000-4000-8000-000000000084",
        "00000007-0000-4000-8000-000000000085"
      ],
      lessonMarkdown:
        "What this means:\nA coordinate vector records a vector by its components. In $\\mathbb{R}^n$, write $\\mathbf{u}=(u_1,u_2,\\ldots,u_n)$, usually as a column when doing linear algebra. Algebraic operations happen component by component:\n\n$$\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)$$\n\nand\n\n$$\\lambda\\mathbf{u}=(\\lambda u_1,\\ldots,\\lambda u_n).$$\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000010",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.2-T",
      title:
        "Subtopic: vectors in R^2 and agreement between coordinate vectors and geometric vectors",
      order: 10,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000091",
        "00000007-0000-4000-8000-000000000092",
        "00000007-0000-4000-8000-000000000093",
        "00000007-0000-4000-8000-000000000094",
        "00000007-0000-4000-8000-000000000095"
      ],
      lessonMarkdown:
        "What this means:\nIn $\\mathbb{R}^2$, coordinate vectors and geometric vectors describe the same operations in different languages. Adding components matches the head-to-tail geometric rule, and scalar multiplication matches stretching or reversing the arrow.\n\nIf $\\mathbf{u}=(a,b)$ and $\\mathbf{v}=(\\alpha,\\beta)$, then\n\n$$\\mathbf{u}+\\mathbf{v}=(a+\\alpha,b+\\beta).$$\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.2-T",
      title:
        "Subtopic: vectors in R^n, including higher-dimensional coordinates and component notation",
      order: 11,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000101",
        "00000007-0000-4000-8000-000000000102",
        "00000007-0000-4000-8000-000000000103",
        "00000007-0000-4000-8000-000000000104",
        "00000007-0000-4000-8000-000000000105"
      ],
      lessonMarkdown:
        "What this means:\n$\\mathbb{R}^n$ is the set of ordered $n$-tuples of real numbers:\n\n$$\\mathbb{R}^n=\\{(x_1,\\ldots,x_n):x_i\\in\\mathbb{R}\\}.$$\n\nFor $n>3$ the vector may not have a physical picture, but all component operations still work. The dimension is part of the object: $(1,2,3)$ is in $\\mathbb{R}^3$, not $\\mathbb{R}^2$ or $\\mathbb{R}^4$.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.2-D",
      title: "Definitions: R^n",
      order: 12,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000111",
        "00000007-0000-4000-8000-000000000112",
        "00000007-0000-4000-8000-000000000113",
        "00000007-0000-4000-8000-000000000114",
        "00000007-0000-4000-8000-000000000115"
      ],
      lessonMarkdown:
        "What this means:\nThe zero vector in $\\mathbb{R}^n$ is $\\mathbf{0}=(0,\\ldots,0)$. Vector equality is component equality:\n\n$$\\mathbf{u}=\\mathbf{v}\\iff u_i=v_i\\text{ for all }i.$$\n\nAddition, subtraction, and scalar multiplication are defined componentwise. This is why vector equations in $\\mathbb{R}^n$ often become several simultaneous scalar equations.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.2-H",
      title:
        "Theorem/proposition family: algebraic component operations agree with geometric vector operations in R^2",
      order: 13,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000121",
        "00000007-0000-4000-8000-000000000122",
        "00000007-0000-4000-8000-000000000123"
      ],
      lessonMarkdown:
        "What this means:\nThe usual addition and scalar multiplication laws hold in $\\mathbb{R}^n$ because each component is a real number. Examples include commutativity, associativity, distributivity, and compatibility with scalar products:\n\n$$\\lambda(\\mathbf{u}+\\mathbf{v})=\\lambda\\mathbf{u}+\\lambda\\mathbf{v}.$$\n\nA proof normally says: compare the $i$th components on both sides.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.2-C",
      title: "Worked examples: identify elements of R^n",
      order: 14,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000131",
        "00000007-0000-4000-8000-000000000132",
        "00000007-0000-4000-8000-000000000133",
        "00000007-0000-4000-8000-000000000134",
        "00000007-0000-4000-8000-000000000135"
      ],
      lessonMarkdown:
        "What this means:\nThe worked examples in this section are about fluency: identify dimensions, line up matching components, and simplify one component at a time. Keep columns or ordered tuples aligned so the first component of one vector is never accidentally combined with the second component of another.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.3-T",
      title: "Topic: analytic geometry in two, three, and n dimensions",
      order: 15,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000141",
        "00000007-0000-4000-8000-000000000142",
        "00000007-0000-4000-8000-000000000143",
        "00000007-0000-4000-8000-000000000144",
        "00000007-0000-4000-8000-000000000145"
      ],
      lessonMarkdown:
        "What this means:\nAnalytic geometry represents points by coordinates and uses vectors to describe displacement between points. If point $P$ has position vector $\\mathbf{p}$ and point $Q$ has position vector $\\mathbf{q}$, then\n\n$$\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}.$$\n\nThe order matters: $\\overrightarrow{PQ}$ starts at $P$ and ends at $Q$.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000016",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.3-T",
      title:
        "Subtopic: two-dimensional analytic geometry with coordinates and displacement vectors",
      order: 16,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000151",
        "00000007-0000-4000-8000-000000000152",
        "00000007-0000-4000-8000-000000000153",
        "00000007-0000-4000-8000-000000000154",
        "00000007-0000-4000-8000-000000000155"
      ],
      lessonMarkdown:
        "What this means:\nIn two dimensions, analytic geometry replaces ruler-and-compass reasoning with coordinate arithmetic. For $A=(x_A,y_A)$ and $B=(x_B,y_B)$,\n\n$$\\overrightarrow{AB}=(x_B-x_A,y_B-y_A).$$\n\nThis gives the direction and displacement of a segment and is the starting point for midpoint, parallelism, and line questions.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000017",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.3-T",
      title:
        "Subtopic: three-dimensional analytic geometry with position vectors and coordinate displace...",
      order: 17,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000161",
        "00000007-0000-4000-8000-000000000162",
        "00000007-0000-4000-8000-000000000163",
        "00000007-0000-4000-8000-000000000164",
        "00000007-0000-4000-8000-000000000165"
      ],
      lessonMarkdown:
        "What this means:\nIn three dimensions, a point $P=(x,y,z)$ has position vector $\\mathbf{p}=(x,y,z)$ from the origin. Displacement is still endpoint minus start point, but it now has three components. This is the setup for 3D lines and planes later in the chapter.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000018",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.3-T",
      title:
        "Subtopic: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length...",
      order: 18,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000171",
        "00000007-0000-4000-8000-000000000172",
        "00000007-0000-4000-8000-000000000173",
        "00000007-0000-4000-8000-000000000174",
        "00000007-0000-4000-8000-000000000175"
      ],
      lessonMarkdown:
        "What this means:\nIn $\\mathbb{R}^n$, the standard basis vectors $\\mathbf{e}_1,\\ldots,\\mathbf{e}_n$ have one component equal to 1 and the rest 0. Any vector can be written as $x_1\\mathbf{e}_1+\\cdots+x_n\\mathbf{e}_n$. The length formula is\n\n$$\\|\\mathbf{x}\\|=\\sqrt{x_1^2+\\cdots+x_n^2}$$\n\nand the distance between points $P$ and $Q$ is $\\|\\mathbf{q}-\\mathbf{p}\\|$.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000019",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.3-D",
      title: "Definitions: parallel non-zero vectors",
      order: 19,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000181",
        "00000007-0000-4000-8000-000000000182",
        "00000007-0000-4000-8000-000000000183",
        "00000007-0000-4000-8000-000000000184",
        "00000007-0000-4000-8000-000000000185"
      ],
      lessonMarkdown:
        "What this means:\nTwo non-zero vectors are parallel when one is a scalar multiple of the other:\n\n$$\\mathbf{u}=\\lambda\\mathbf{v}$$\n\nfor some non-zero scalar $\\lambda$. The norm $\\|\\mathbf{u}\\|$ is the vector's length, and distance is the norm of a displacement vector. Standard basis vectors let you write components as a linear combination of coordinate directions.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000020",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.3-C",
      title: "Worked examples: test parallelism",
      order: 20,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000191",
        "00000007-0000-4000-8000-000000000192",
        "00000007-0000-4000-8000-000000000193",
        "00000007-0000-4000-8000-000000000194",
        "00000007-0000-4000-8000-000000000195"
      ],
      lessonMarkdown:
        "What this means:\nThe computation pattern is: form the displacement vector, then apply the relevant test. For distance, use\n\n$$d(P,Q)=\\sqrt{(q_1-p_1)^2+\\cdots+(q_n-p_n)^2}.$$\n\nFor parallelism, compare scalar multiples. For standard basis expansion, attach each component to the matching basis vector.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.4-T",
      title:
        "Topic: lines through the origin, translated lines, parametric vector form, Cartesian for...",
      order: 21,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000201",
        "00000007-0000-4000-8000-000000000202",
        "00000007-0000-4000-8000-000000000203",
        "00000007-0000-4000-8000-000000000204",
        "00000007-0000-4000-8000-000000000205"
      ],
      lessonMarkdown:
        "What this means:\nA line through the origin in direction $\\mathbf{d}\\ne\\mathbf{0}$ is the set of all scalar multiples of $\\mathbf{d}$. A translated line uses a point $\\mathbf{a}$ on the line:\n\n$$\\mathbf{x}=\\mathbf{a}+t\\mathbf{d},\\quad t\\in\\mathbb{R}.$$\n\nHere $\\mathbf{d}$ is a direction vector, not a normal vector.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.4-T",
      title:
        "Subtopic: lines in R^2, including parametric vector form and Cartesian form conversion",
      order: 22,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000211",
        "00000007-0000-4000-8000-000000000212",
        "00000007-0000-4000-8000-000000000213",
        "00000007-0000-4000-8000-000000000214",
        "00000007-0000-4000-8000-000000000215"
      ],
      lessonMarkdown:
        "What this means:\nIn $\\mathbb{R}^2$, the parametric vector form\n\n$$(x,y)=\\mathbf{a}+t(d_1,d_2)$$\n\ncan often be converted to a Cartesian equation by eliminating $t$. If $d_1\\ne0$ and $d_2\\ne0$, solve $t$ from each component and equate. If a direction component is zero, the line may be vertical or horizontal.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.4-T",
      title:
        "Subtopic: lines in R^3, including parametric vector equations and Cartesian/symmetric descr...",
      order: 23,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000221",
        "00000007-0000-4000-8000-000000000222",
        "00000007-0000-4000-8000-000000000223",
        "00000007-0000-4000-8000-000000000224",
        "00000007-0000-4000-8000-000000000225"
      ],
      lessonMarkdown:
        "What this means:\nA 3D line still has the form $\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}$. When all direction components are non-zero, it may be written in symmetric form:\n\n$$\\frac{x-a_1}{d_1}=\\frac{y-a_2}{d_2}=\\frac{z-a_3}{d_3}.$$\n\nIf a component of $\\mathbf{d}$ is zero, keep the corresponding coordinate equation separate instead of dividing by zero.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.4-T",
      title:
        "Subtopic: lines through two given points in R^n, using point-difference direction vectors",
      order: 24,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000231",
        "00000007-0000-4000-8000-000000000232",
        "00000007-0000-4000-8000-000000000233",
        "00000007-0000-4000-8000-000000000234",
        "00000007-0000-4000-8000-000000000235"
      ],
      lessonMarkdown:
        "What this means:\nThe line through distinct points $P$ and $Q$ uses one point and the displacement between them as direction:\n\n$$\\mathbf{x}=\\mathbf{p}+t(\\mathbf{q}-\\mathbf{p}),\\quad t\\in\\mathbb{R}.$$\n\nThis works in $\\mathbb{R}^2$, $\\mathbb{R}^3$, and $\\mathbb{R}^n$.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.4-D",
      title: "Definitions: span of a non-zero vector",
      order: 25,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000241",
        "00000007-0000-4000-8000-000000000242",
        "00000007-0000-4000-8000-000000000243",
        "00000007-0000-4000-8000-000000000244",
        "00000007-0000-4000-8000-000000000245"
      ],
      lessonMarkdown:
        "What this means:\nFor a non-zero vector $\\mathbf{d}$,\n\n$$\\operatorname{span}\\{\\mathbf{d}\\}=\\{t\\mathbf{d}:t\\in\\mathbb{R}\\}$$\n\nis the line through the origin in direction $\\mathbf{d}$. A general line is a translate of that span: $\\mathbf{a}+\\operatorname{span}\\{\\mathbf{d}\\}$.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000026",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.4-C",
      title: "Worked examples: draw spanned lines in R^2",
      order: 26,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000251",
        "00000007-0000-4000-8000-000000000252",
        "00000007-0000-4000-8000-000000000253",
        "00000007-0000-4000-8000-000000000254",
        "00000007-0000-4000-8000-000000000255"
      ],
      lessonMarkdown:
        "What this means:\nLine examples usually ask you to draw, convert, build from two points, test parallelism, or test intersection. For two parametric lines, set them equal with different parameters:\n\n$$\\mathbf{a}+s\\mathbf{d}_1=\\mathbf{b}+t\\mathbf{d}_2.$$\n\nThen solve the resulting scalar equations. Same direction up to a scalar means parallel; a common solution means intersection.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000027",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.5-T",
      title: "Topic: planes through the origin and translated planes",
      order: 27,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000261",
        "00000007-0000-4000-8000-000000000262",
        "00000007-0000-4000-8000-000000000263",
        "00000007-0000-4000-8000-000000000264",
        "00000007-0000-4000-8000-000000000265"
      ],
      lessonMarkdown:
        "What this means:\nA plane is built from two non-zero, non-parallel direction vectors. Through the origin it is all combinations $s\\mathbf{u}+t\\mathbf{v}$. Through a point $\\mathbf{a}$ it is\n\n$$\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v},\\quad s,t\\in\\mathbb{R}.$$\n\nThe two spanning vectors must not be parallel, otherwise the set is only a line.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000028",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.5-T",
      title:
        "Subtopic: linear combination and span as the language for constructing planes",
      order: 28,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000271",
        "00000007-0000-4000-8000-000000000272",
        "00000007-0000-4000-8000-000000000273",
        "00000007-0000-4000-8000-000000000274",
        "00000007-0000-4000-8000-000000000275"
      ],
      lessonMarkdown:
        "What this means:\nA linear combination of $\\mathbf{u}$ and $\\mathbf{v}$ is any vector $s\\mathbf{u}+t\\mathbf{v}$. Their span is the set of all such combinations:\n\n$$\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}=\\{s\\mathbf{u}+t\\mathbf{v}:s,t\\in\\mathbb{R}\\}.$$\n\nSpan language is how the notes construct planes before introducing normal vectors.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000029",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.5-T",
      title: "Subtopic: parametric vector form of a plane",
      order: 29,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000281",
        "00000007-0000-4000-8000-000000000282",
        "00000007-0000-4000-8000-000000000283",
        "00000007-0000-4000-8000-000000000284",
        "00000007-0000-4000-8000-000000000285"
      ],
      lessonMarkdown:
        "What this means:\nThe parametric vector form of a plane in $\\mathbb{R}^3$ is\n\n$$(x,y,z)=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}.$$\n\nThe point $\\mathbf{a}$ anchors the plane. The vectors $\\mathbf{u}$ and $\\mathbf{v}$ give two independent directions within it. Parameters $s$ and $t$ move around the plane.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000030",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.5-T",
      title: "Subtopic: Cartesian form of a plane in R^3",
      order: 30,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000291",
        "00000007-0000-4000-8000-000000000292",
        "00000007-0000-4000-8000-000000000293",
        "00000007-0000-4000-8000-000000000294",
        "00000007-0000-4000-8000-000000000295"
      ],
      lessonMarkdown:
        "What this means:\nA Cartesian plane in $\\mathbb{R}^3$ has the form\n\n$$ax+by+cz=d.$$\n\nThe vector $(a,b,c)$ is normal to the plane, which means it is perpendicular to every direction vector in the plane. In A1, you often find this form by eliminating parameters from a parametric equation.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.5-D",
      title: "Definitions: linear combination",
      order: 31,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000301",
        "00000007-0000-4000-8000-000000000302",
        "00000007-0000-4000-8000-000000000303",
        "00000007-0000-4000-8000-000000000304",
        "00000007-0000-4000-8000-000000000305"
      ],
      lessonMarkdown:
        "What this means:\nA linear combination has the form $s\\mathbf{u}+t\\mathbf{v}$. The span of two vectors is the set of all such combinations. If the two vectors are non-zero and non-parallel, their span is a plane through the origin; adding a fixed point translates that plane.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.5-H",
      title:
        "Theorem: in R^3, the span of two non-zero non-parallel vectors is a plane through the origin",
      order: 32,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000311",
        "00000007-0000-4000-8000-000000000312",
        "00000007-0000-4000-8000-000000000313"
      ],
      lessonMarkdown:
        "What this means:\nIn $\\mathbb{R}^3$, the span of two non-zero non-parallel vectors is a plane through the origin. Non-parallel means the two vectors provide genuinely different directions, so $s\\mathbf{u}+t\\mathbf{v}$ sweeps out a two-dimensional surface rather than a line.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.5-C",
      title: "Worked examples: express vectors as linear combinations",
      order: 33,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000321",
        "00000007-0000-4000-8000-000000000322",
        "00000007-0000-4000-8000-000000000323",
        "00000007-0000-4000-8000-000000000324",
        "00000007-0000-4000-8000-000000000325"
      ],
      lessonMarkdown:
        "What this means:\nPlane examples ask you to express vectors as linear combinations, test membership in a span, build parametric planes, and convert to Cartesian equations. The exam workflow is: identify the point, identify two independent directions, write $\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}$, then eliminate parameters only if a Cartesian form is requested.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.6-A",
      title:
        "Application: Maple vector syntax for creating vectors, vector operations, lines, and planes",
      order: 34,
      contentType: "application",
      interactivityCandidate: "drag",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000331",
        "00000007-0000-4000-8000-000000000332",
        "00000007-0000-4000-8000-000000000333"
      ],
      lessonMarkdown:
        "What this means:\nThe notes use Maple to support vector calculations. In this local app, Maple-style practice means translating the mathematical operation into a structured command and checking the result against the rendered mathematics. For example, create vectors, add them, multiply by scalars, and use line or plane data as point-plus-direction objects.\n\nThe mathematics remains the same: compute $\\mathbf{u}+\\mathbf{v}$ componentwise, and use software only to reduce arithmetic errors.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.6-C",
      title:
        "Worked examples: use Maple-style commands to calculate vector arithmetic and geometry outputs",
      order: 35,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000341",
        "00000007-0000-4000-8000-000000000342",
        "00000007-0000-4000-8000-000000000343"
      ],
      lessonMarkdown:
        "What this means:\nMaple-assisted examples in A1 are best read as calculation checks for vector arithmetic, line equations, and plane equations. You still need to identify the mathematical object first: a line uses $\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}$ and a plane uses $\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}$.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000036",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.P-Q",
      title:
        "Practice categories: vector arithmetic, geometry proofs, R^n operations, line equations, plane equatio...",
      order: 36,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000351",
        "00000007-0000-4000-8000-000000000352",
        "00000007-0000-4000-8000-000000000353"
      ],
      lessonMarkdown:
        "What this means:\nChapter 1 practice mixes vector arithmetic, geometric proofs, $\\mathbb{R}^n$ operations, line equations, plane equations, and Maple-assisted checks. Treat each problem by first naming its type. Arithmetic problems need component alignment; proof problems need vector identities; line problems need one point and one direction; plane problems need one point and two independent directions.\n\nA strong A1 solution shows setup, not just a final vector.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000004",
      inventoryCode: "A1.1-T",
      kind: "definition",
      title: "A1.1 Scalar and Vector Quantities",
      bodyMarkdown:
        "What this means:\nA scalar quantity is described by size only, such as mass, temperature, or distance. A vector quantity needs both size and direction, such as displacement, velocity, force, or an electric field. In MATH1A the notation $\\mathbf{a}$ represents the vector and $\\|\\mathbf{a}\\|$ represents its magnitude.\n\nThe exam habit is to separate the object from its size: $\\mathbf{a}$ is not the same thing as $\\|\\mathbf{a}\\|$. A displacement of 5 metres east and a displacement of 5 metres north have the same magnitude but are different vectors.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\|\\mathbf{a}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000031",
        "00000007-0000-4000-8000-000000000032",
        "00000007-0000-4000-8000-000000000033",
        "00000007-0000-4000-8000-000000000034",
        "00000007-0000-4000-8000-000000000035"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000005",
      inventoryCode: "A1.1-T",
      kind: "definition",
      title: "A1.1 Geometric Vectors",
      bodyMarkdown:
        "What this means:\nThe first model of a vector in the notes is geometric: a directed line segment with length and direction. It is a free vector, so moving the arrow without rotating or stretching it does not change the vector. Two geometric vectors are equal exactly when they have the same magnitude and direction.\n\nThis viewpoint is the bridge to proofs. If $\\overrightarrow{AB}=\\overrightarrow{CD}$, then the arrows are parallel, have the same length, and point in the same direction.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\overrightarrow{AB}=\\overrightarrow{CD}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000041",
        "00000007-0000-4000-8000-000000000042",
        "00000007-0000-4000-8000-000000000043",
        "00000007-0000-4000-8000-000000000044",
        "00000007-0000-4000-8000-000000000045"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000006",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000006",
      inventoryCode: "A1.1-T",
      kind: "application",
      title: "A1.1 Two-Dimensional Displacement and Bearings",
      bodyMarkdown:
        "What this means:\nTwo-dimensional vector problems often start from a distance and a bearing. With $\\mathbf{i}$ east and $\\mathbf{j}$ north, a distance $d$ on bearing $\\theta$ has components\n\n$$d(\\sin\\theta\\,\\mathbf{i}+\\cos\\theta\\,\\mathbf{j})$$\n\nbecause bearings are measured clockwise from north. If the angle is measured from the positive east axis instead, swap the sine/cosine convention to the standard Cartesian form.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "d(\\sin\\theta\\,\\mathbf{i}+\\cos\\theta\\,\\mathbf{j})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000051",
        "00000007-0000-4000-8000-000000000052",
        "00000007-0000-4000-8000-000000000053",
        "00000007-0000-4000-8000-000000000054",
        "00000007-0000-4000-8000-000000000055"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000007",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000007",
      inventoryCode: "A1.1-D",
      kind: "definition",
      title: "A1.1 Basic Vector Operations",
      bodyMarkdown:
        "What this means:\nThe zero vector $\\mathbf{0}$ has magnitude 0 and no preferred direction. Vector addition is the head-to-tail rule, and the parallelogram rule is the same addition drawn with a common tail. The negative vector $-\\mathbf{a}$ has the same magnitude as $\\mathbf{a}$ but the opposite direction. Subtraction means adding the negative:\n\n$$\\mathbf{a}-\\mathbf{b}=\\mathbf{a}+(-\\mathbf{b})$$\n\nScalar multiplication changes length by $|\\lambda|$ and reverses direction when $\\lambda<0$.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{a}-\\mathbf{b}=\\mathbf{a}+(-\\mathbf{b})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000061",
        "00000007-0000-4000-8000-000000000062",
        "00000007-0000-4000-8000-000000000063",
        "00000007-0000-4000-8000-000000000064",
        "00000007-0000-4000-8000-000000000065"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000008",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000008",
      inventoryCode: "A1.1-C",
      kind: "computation",
      title: "A1.1 Geometric Vector Proof Patterns",
      bodyMarkdown:
        "What this means:\nThe worked examples in this section train a repeatable proof pattern: name the relevant points, rewrite arrows using head-to-tail addition, and compare scalar multiples when proving parallelism or segment ratios. The essential identity is\n\n$$\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$$\n\nFor medians and fixed-ratio division, introduce midpoint or ratio points with vector equations rather than relying on a diagram.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000000071",
        "00000007-0000-4000-8000-000000000072",
        "00000007-0000-4000-8000-000000000073",
        "00000007-0000-4000-8000-000000000074",
        "00000007-0000-4000-8000-000000000075"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000009",
      inventoryCode: "A1.2-T",
      kind: "definition",
      title: "A1.2 Coordinate Vectors in $\\mathbb{R}^2$ and $\\mathbb{R}^n$",
      bodyMarkdown:
        "What this means:\nA coordinate vector records a vector by its components. In $\\mathbb{R}^n$, write $\\mathbf{u}=(u_1,u_2,\\ldots,u_n)$, usually as a column when doing linear algebra. Algebraic operations happen component by component:\n\n$$\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)$$\n\nand\n\n$$\\lambda\\mathbf{u}=(\\lambda u_1,\\ldots,\\lambda u_n).$$\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000081",
        "00000007-0000-4000-8000-000000000082",
        "00000007-0000-4000-8000-000000000083",
        "00000007-0000-4000-8000-000000000084",
        "00000007-0000-4000-8000-000000000085"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000010",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000010",
      inventoryCode: "A1.2-T",
      kind: "definition",
      title: "A1.2 Agreement Between Geometry and Coordinates",
      bodyMarkdown:
        "What this means:\nIn $\\mathbb{R}^2$, coordinate vectors and geometric vectors describe the same operations in different languages. Adding components matches the head-to-tail geometric rule, and scalar multiplication matches stretching or reversing the arrow.\n\nIf $\\mathbf{u}=(a,b)$ and $\\mathbf{v}=(\\alpha,\\beta)$, then\n\n$$\\mathbf{u}+\\mathbf{v}=(a+\\alpha,b+\\beta).$$\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "(a,b)+(\\alpha,\\beta)=(a+\\alpha,b+\\beta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000091",
        "00000007-0000-4000-8000-000000000092",
        "00000007-0000-4000-8000-000000000093",
        "00000007-0000-4000-8000-000000000094",
        "00000007-0000-4000-8000-000000000095"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000011",
      inventoryCode: "A1.2-T",
      kind: "definition",
      title: "A1.2 Vectors in $\\mathbb{R}^n$",
      bodyMarkdown:
        "What this means:\n$\\mathbb{R}^n$ is the set of ordered $n$-tuples of real numbers:\n\n$$\\mathbb{R}^n=\\{(x_1,\\ldots,x_n):x_i\\in\\mathbb{R}\\}.$$\n\nFor $n>3$ the vector may not have a physical picture, but all component operations still work. The dimension is part of the object: $(1,2,3)$ is in $\\mathbb{R}^3$, not $\\mathbb{R}^2$ or $\\mathbb{R}^4$.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbb{R}^n=\\{(x_1,\\ldots,x_n):x_i\\in\\mathbb{R}\\}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000000101",
        "00000007-0000-4000-8000-000000000102",
        "00000007-0000-4000-8000-000000000103",
        "00000007-0000-4000-8000-000000000104",
        "00000007-0000-4000-8000-000000000105"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000012",
      inventoryCode: "A1.2-D",
      kind: "definition",
      title: "A1.2 Definitions in $\\mathbb{R}^n$",
      bodyMarkdown:
        "What this means:\nThe zero vector in $\\mathbb{R}^n$ is $\\mathbf{0}=(0,\\ldots,0)$. Vector equality is component equality:\n\n$$\\mathbf{u}=\\mathbf{v}\\iff u_i=v_i\\text{ for all }i.$$\n\nAddition, subtraction, and scalar multiplication are defined componentwise. This is why vector equations in $\\mathbb{R}^n$ often become several simultaneous scalar equations.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{u}=\\mathbf{v}\\iff u_i=v_i\\text{ for all }i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000111",
        "00000007-0000-4000-8000-000000000112",
        "00000007-0000-4000-8000-000000000113",
        "00000007-0000-4000-8000-000000000114",
        "00000007-0000-4000-8000-000000000115"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000013",
      inventoryCode: "A1.2-H",
      kind: "theorem",
      title: "A1.2 Algebraic Laws for Vector Operations",
      bodyMarkdown:
        "What this means:\nThe usual addition and scalar multiplication laws hold in $\\mathbb{R}^n$ because each component is a real number. Examples include commutativity, associativity, distributivity, and compatibility with scalar products:\n\n$$\\lambda(\\mathbf{u}+\\mathbf{v})=\\lambda\\mathbf{u}+\\lambda\\mathbf{v}.$$\n\nA proof normally says: compare the $i$th components on both sides.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\lambda(\\mathbf{u}+\\mathbf{v})=\\lambda\\mathbf{u}+\\lambda\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000000121",
        "00000007-0000-4000-8000-000000000122",
        "00000007-0000-4000-8000-000000000123"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000014",
      inventoryCode: "A1.2-C",
      kind: "computation",
      title: "A1.2 Component Arithmetic Examples",
      bodyMarkdown:
        "What this means:\nThe worked examples in this section are about fluency: identify dimensions, line up matching components, and simplify one component at a time. Keep columns or ordered tuples aligned so the first component of one vector is never accidentally combined with the second component of another.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "3\\mathbf{u}-2\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000131",
        "00000007-0000-4000-8000-000000000132",
        "00000007-0000-4000-8000-000000000133",
        "00000007-0000-4000-8000-000000000134",
        "00000007-0000-4000-8000-000000000135"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000015",
      inventoryCode: "A1.3-T",
      kind: "definition",
      title: "A1.3 Position Vectors and Displacement",
      bodyMarkdown:
        "What this means:\nAnalytic geometry represents points by coordinates and uses vectors to describe displacement between points. If point $P$ has position vector $\\mathbf{p}$ and point $Q$ has position vector $\\mathbf{q}$, then\n\n$$\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}.$$\n\nThe order matters: $\\overrightarrow{PQ}$ starts at $P$ and ends at $Q$.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000141",
        "00000007-0000-4000-8000-000000000142",
        "00000007-0000-4000-8000-000000000143",
        "00000007-0000-4000-8000-000000000144",
        "00000007-0000-4000-8000-000000000145"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000016",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000016",
      inventoryCode: "A1.3-T",
      kind: "definition",
      title: "A1.3 Analytic Geometry in Two Dimensions",
      bodyMarkdown:
        "What this means:\nIn two dimensions, analytic geometry replaces ruler-and-compass reasoning with coordinate arithmetic. For $A=(x_A,y_A)$ and $B=(x_B,y_B)$,\n\n$$\\overrightarrow{AB}=(x_B-x_A,y_B-y_A).$$\n\nThis gives the direction and displacement of a segment and is the starting point for midpoint, parallelism, and line questions.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\overrightarrow{AB}=(x_B-x_A,y_B-y_A)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000000151",
        "00000007-0000-4000-8000-000000000152",
        "00000007-0000-4000-8000-000000000153",
        "00000007-0000-4000-8000-000000000154",
        "00000007-0000-4000-8000-000000000155"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000017",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000017",
      inventoryCode: "A1.3-T",
      kind: "definition",
      title: "A1.3 Analytic Geometry in Three Dimensions",
      bodyMarkdown:
        "What this means:\nIn three dimensions, a point $P=(x,y,z)$ has position vector $\\mathbf{p}=(x,y,z)$ from the origin. Displacement is still endpoint minus start point, but it now has three components. This is the setup for 3D lines and planes later in the chapter.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{p}=(x,y,z)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000161",
        "00000007-0000-4000-8000-000000000162",
        "00000007-0000-4000-8000-000000000163",
        "00000007-0000-4000-8000-000000000164",
        "00000007-0000-4000-8000-000000000165"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000018",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000018",
      inventoryCode: "A1.3-T",
      kind: "definition",
      title: "A1.3 $\\mathbb{R}^n$, Basis Vectors, Length, and Distance",
      bodyMarkdown:
        "What this means:\nIn $\\mathbb{R}^n$, the standard basis vectors $\\mathbf{e}_1,\\ldots,\\mathbf{e}_n$ have one component equal to 1 and the rest 0. Any vector can be written as $x_1\\mathbf{e}_1+\\cdots+x_n\\mathbf{e}_n$. The length formula is\n\n$$\\|\\mathbf{x}\\|=\\sqrt{x_1^2+\\cdots+x_n^2}$$\n\nand the distance between points $P$ and $Q$ is $\\|\\mathbf{q}-\\mathbf{p}\\|$.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\|\\mathbf{x}\\|=\\sqrt{x_1^2+\\cdots+x_n^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000000171",
        "00000007-0000-4000-8000-000000000172",
        "00000007-0000-4000-8000-000000000173",
        "00000007-0000-4000-8000-000000000174",
        "00000007-0000-4000-8000-000000000175"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000019",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000019",
      inventoryCode: "A1.3-D",
      kind: "definition",
      title: "A1.3 Parallelism, Basis, Norm, and Distance Definitions",
      bodyMarkdown:
        "What this means:\nTwo non-zero vectors are parallel when one is a scalar multiple of the other:\n\n$$\\mathbf{u}=\\lambda\\mathbf{v}$$\n\nfor some non-zero scalar $\\lambda$. The norm $\\|\\mathbf{u}\\|$ is the vector's length, and distance is the norm of a displacement vector. Standard basis vectors let you write components as a linear combination of coordinate directions.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{u}=\\lambda\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000181",
        "00000007-0000-4000-8000-000000000182",
        "00000007-0000-4000-8000-000000000183",
        "00000007-0000-4000-8000-000000000184",
        "00000007-0000-4000-8000-000000000185"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000020",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000020",
      inventoryCode: "A1.3-C",
      kind: "computation",
      title: "A1.3 Analytic Geometry Computations",
      bodyMarkdown:
        "What this means:\nThe computation pattern is: form the displacement vector, then apply the relevant test. For distance, use\n\n$$d(P,Q)=\\sqrt{(q_1-p_1)^2+\\cdots+(q_n-p_n)^2}.$$\n\nFor parallelism, compare scalar multiples. For standard basis expansion, attach each component to the matching basis vector.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "d(P,Q)=\\sqrt{(q_1-p_1)^2+\\cdots+(q_n-p_n)^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000191",
        "00000007-0000-4000-8000-000000000192",
        "00000007-0000-4000-8000-000000000193",
        "00000007-0000-4000-8000-000000000194",
        "00000007-0000-4000-8000-000000000195"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000021",
      inventoryCode: "A1.4-T",
      kind: "definition",
      title: "A1.4 Lines Through the Origin and Translated Lines",
      bodyMarkdown:
        "What this means:\nA line through the origin in direction $\\mathbf{d}\\ne\\mathbf{0}$ is the set of all scalar multiples of $\\mathbf{d}$. A translated line uses a point $\\mathbf{a}$ on the line:\n\n$$\\mathbf{x}=\\mathbf{a}+t\\mathbf{d},\\quad t\\in\\mathbb{R}.$$\n\nHere $\\mathbf{d}$ is a direction vector, not a normal vector.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000201",
        "00000007-0000-4000-8000-000000000202",
        "00000007-0000-4000-8000-000000000203",
        "00000007-0000-4000-8000-000000000204",
        "00000007-0000-4000-8000-000000000205"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000022",
      inventoryCode: "A1.4-T",
      kind: "definition",
      title: "A1.4 Lines in $\\mathbb{R}^2$",
      bodyMarkdown:
        "What this means:\nIn $\\mathbb{R}^2$, the parametric vector form\n\n$$(x,y)=\\mathbf{a}+t(d_1,d_2)$$\n\ncan often be converted to a Cartesian equation by eliminating $t$. If $d_1\\ne0$ and $d_2\\ne0$, solve $t$ from each component and equate. If a direction component is zero, the line may be vertical or horizontal.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "(x,y)=\\mathbf{a}+t(d_1,d_2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000211",
        "00000007-0000-4000-8000-000000000212",
        "00000007-0000-4000-8000-000000000213",
        "00000007-0000-4000-8000-000000000214",
        "00000007-0000-4000-8000-000000000215"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000023",
      inventoryCode: "A1.4-T",
      kind: "definition",
      title: "A1.4 Lines in $\\mathbb{R}^3$",
      bodyMarkdown:
        "What this means:\nA 3D line still has the form $\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}$. When all direction components are non-zero, it may be written in symmetric form:\n\n$$\\frac{x-a_1}{d_1}=\\frac{y-a_2}{d_2}=\\frac{z-a_3}{d_3}.$$\n\nIf a component of $\\mathbf{d}$ is zero, keep the corresponding coordinate equation separate instead of dividing by zero.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{x-a_1}{d_1}=\\frac{y-a_2}{d_2}=\\frac{z-a_3}{d_3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000221",
        "00000007-0000-4000-8000-000000000222",
        "00000007-0000-4000-8000-000000000223",
        "00000007-0000-4000-8000-000000000224",
        "00000007-0000-4000-8000-000000000225"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000024",
      inventoryCode: "A1.4-T",
      kind: "definition",
      title: "A1.4 Lines Through Two Points in $\\mathbb{R}^n$",
      bodyMarkdown:
        "What this means:\nThe line through distinct points $P$ and $Q$ uses one point and the displacement between them as direction:\n\n$$\\mathbf{x}=\\mathbf{p}+t(\\mathbf{q}-\\mathbf{p}),\\quad t\\in\\mathbb{R}.$$\n\nThis works in $\\mathbb{R}^2$, $\\mathbb{R}^3$, and $\\mathbb{R}^n$.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{x}=\\mathbf{p}+t(\\mathbf{q}-\\mathbf{p})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000231",
        "00000007-0000-4000-8000-000000000232",
        "00000007-0000-4000-8000-000000000233",
        "00000007-0000-4000-8000-000000000234",
        "00000007-0000-4000-8000-000000000235"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000025",
      inventoryCode: "A1.4-D",
      kind: "definition",
      title: "A1.4 Span and the Definition of a Line",
      bodyMarkdown:
        "What this means:\nFor a non-zero vector $\\mathbf{d}$,\n\n$$\\operatorname{span}\\{\\mathbf{d}\\}=\\{t\\mathbf{d}:t\\in\\mathbb{R}\\}$$\n\nis the line through the origin in direction $\\mathbf{d}$. A general line is a translate of that span: $\\mathbf{a}+\\operatorname{span}\\{\\mathbf{d}\\}$.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\operatorname{span}\\{\\mathbf{d}\\}=\\{t\\mathbf{d}:t\\in\\mathbb{R}\\}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000241",
        "00000007-0000-4000-8000-000000000242",
        "00000007-0000-4000-8000-000000000243",
        "00000007-0000-4000-8000-000000000244",
        "00000007-0000-4000-8000-000000000245"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000026",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000026",
      inventoryCode: "A1.4-C",
      kind: "computation",
      title: "A1.4 Line Computation Examples",
      bodyMarkdown:
        "What this means:\nLine examples usually ask you to draw, convert, build from two points, test parallelism, or test intersection. For two parametric lines, set them equal with different parameters:\n\n$$\\mathbf{a}+s\\mathbf{d}_1=\\mathbf{b}+t\\mathbf{d}_2.$$\n\nThen solve the resulting scalar equations. Same direction up to a scalar means parallel; a common solution means intersection.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{a}+s\\mathbf{d}_1=\\mathbf{b}+t\\mathbf{d}_2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000251",
        "00000007-0000-4000-8000-000000000252",
        "00000007-0000-4000-8000-000000000253",
        "00000007-0000-4000-8000-000000000254",
        "00000007-0000-4000-8000-000000000255"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000027",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000027",
      inventoryCode: "A1.5-T",
      kind: "definition",
      title: "A1.5 Planes Through the Origin and Translated Planes",
      bodyMarkdown:
        "What this means:\nA plane is built from two non-zero, non-parallel direction vectors. Through the origin it is all combinations $s\\mathbf{u}+t\\mathbf{v}$. Through a point $\\mathbf{a}$ it is\n\n$$\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v},\\quad s,t\\in\\mathbb{R}.$$\n\nThe two spanning vectors must not be parallel, otherwise the set is only a line.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000261",
        "00000007-0000-4000-8000-000000000262",
        "00000007-0000-4000-8000-000000000263",
        "00000007-0000-4000-8000-000000000264",
        "00000007-0000-4000-8000-000000000265"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000028",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000028",
      inventoryCode: "A1.5-T",
      kind: "definition",
      title: "A1.5 Linear Combinations and Span",
      bodyMarkdown:
        "What this means:\nA linear combination of $\\mathbf{u}$ and $\\mathbf{v}$ is any vector $s\\mathbf{u}+t\\mathbf{v}$. Their span is the set of all such combinations:\n\n$$\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}=\\{s\\mathbf{u}+t\\mathbf{v}:s,t\\in\\mathbb{R}\\}.$$\n\nSpan language is how the notes construct planes before introducing normal vectors.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}=\\{s\\mathbf{u}+t\\mathbf{v}:s,t\\in\\mathbb{R}\\}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000271",
        "00000007-0000-4000-8000-000000000272",
        "00000007-0000-4000-8000-000000000273",
        "00000007-0000-4000-8000-000000000274",
        "00000007-0000-4000-8000-000000000275"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000029",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000029",
      inventoryCode: "A1.5-T",
      kind: "definition",
      title: "A1.5 Parametric Vector Form of a Plane",
      bodyMarkdown:
        "What this means:\nThe parametric vector form of a plane in $\\mathbb{R}^3$ is\n\n$$(x,y,z)=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}.$$\n\nThe point $\\mathbf{a}$ anchors the plane. The vectors $\\mathbf{u}$ and $\\mathbf{v}$ give two independent directions within it. Parameters $s$ and $t$ move around the plane.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "(x,y,z)=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000281",
        "00000007-0000-4000-8000-000000000282",
        "00000007-0000-4000-8000-000000000283",
        "00000007-0000-4000-8000-000000000284",
        "00000007-0000-4000-8000-000000000285"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000030",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000030",
      inventoryCode: "A1.5-T",
      kind: "definition",
      title: "A1.5 Cartesian Plane Form in $\\mathbb{R}^3$",
      bodyMarkdown:
        "What this means:\nA Cartesian plane in $\\mathbb{R}^3$ has the form\n\n$$ax+by+cz=d.$$\n\nThe vector $(a,b,c)$ is normal to the plane, which means it is perpendicular to every direction vector in the plane. In A1, you often find this form by eliminating parameters from a parametric equation.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "ax+by+cz=d",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000291",
        "00000007-0000-4000-8000-000000000292",
        "00000007-0000-4000-8000-000000000293",
        "00000007-0000-4000-8000-000000000294",
        "00000007-0000-4000-8000-000000000295"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000031",
      inventoryCode: "A1.5-D",
      kind: "definition",
      title: "A1.5 Plane Definitions",
      bodyMarkdown:
        "What this means:\nA linear combination has the form $s\\mathbf{u}+t\\mathbf{v}$. The span of two vectors is the set of all such combinations. If the two vectors are non-zero and non-parallel, their span is a plane through the origin; adding a fixed point translates that plane.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "s\\mathbf{u}+t\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000301",
        "00000007-0000-4000-8000-000000000302",
        "00000007-0000-4000-8000-000000000303",
        "00000007-0000-4000-8000-000000000304",
        "00000007-0000-4000-8000-000000000305"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000032",
      inventoryCode: "A1.5-H",
      kind: "theorem",
      title: "A1.5 Span of Two Non-Parallel Vectors",
      bodyMarkdown:
        "What this means:\nIn $\\mathbb{R}^3$, the span of two non-zero non-parallel vectors is a plane through the origin. Non-parallel means the two vectors provide genuinely different directions, so $s\\mathbf{u}+t\\mathbf{v}$ sweeps out a two-dimensional surface rather than a line.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000311",
        "00000007-0000-4000-8000-000000000312",
        "00000007-0000-4000-8000-000000000313"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000033",
      inventoryCode: "A1.5-C",
      kind: "computation",
      title: "A1.5 Plane Computation Examples",
      bodyMarkdown:
        "What this means:\nPlane examples ask you to express vectors as linear combinations, test membership in a span, build parametric planes, and convert to Cartesian equations. The exam workflow is: identify the point, identify two independent directions, write $\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}$, then eliminate parameters only if a Cartesian form is requested.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000321",
        "00000007-0000-4000-8000-000000000322",
        "00000007-0000-4000-8000-000000000323",
        "00000007-0000-4000-8000-000000000324",
        "00000007-0000-4000-8000-000000000325"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      inventoryCode: "A1.6-A",
      kind: "application",
      title: "A1.6 Maple-Style Vector Workflow",
      bodyMarkdown:
        "What this means:\nThe notes use Maple to support vector calculations. In this local app, Maple-style practice means translating the mathematical operation into a structured command and checking the result against the rendered mathematics. For example, create vectors, add them, multiply by scalars, and use line or plane data as point-plus-direction objects.\n\nThe mathematics remains the same: compute $\\mathbf{u}+\\mathbf{v}$ componentwise, and use software only to reduce arithmetic errors.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000331",
        "00000007-0000-4000-8000-000000000332",
        "00000007-0000-4000-8000-000000000333"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      inventoryCode: "A1.6-C",
      kind: "computation",
      title: "A1.6 Maple-Assisted Geometry Examples",
      bodyMarkdown:
        "What this means:\nMaple-assisted examples in A1 are best read as calculation checks for vector arithmetic, line equations, and plane equations. You still need to identify the mathematical object first: a line uses $\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}$ and a plane uses $\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}$.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000341",
        "00000007-0000-4000-8000-000000000342",
        "00000007-0000-4000-8000-000000000343"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000036",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      inventoryCode: "A1.P-Q",
      kind: "computation",
      title: "A1 Practice Strategy",
      bodyMarkdown:
        "What this means:\nChapter 1 practice mixes vector arithmetic, geometric proofs, $\\mathbb{R}^n$ operations, line equations, plane equations, and Maple-assisted checks. Treat each problem by first naming its type. Arithmetic problems need component alignment; proof problems need vector identities; line problems need one point and one direction; plane problems need one point and two independent directions.\n\nA strong A1 solution shows setup, not just a final vector.\n\nWhy this matters:\nVectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.\n\nSmall example to anchor it:\nIf $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.\n\nCommon trap:\nConfusing a vector with its magnitude.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{u}+\\mathbf{v}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000351",
        "00000007-0000-4000-8000-000000000352",
        "00000007-0000-4000-8000-000000000353"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000004",
      inventoryCode: "A1.1-T",
      title: "Classify and compute a displacement vector",
      promptMarkdown:
        "Goal: A student walks 3 metres east and then 4 metres north. Identify the vector quantity and its magnitude. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: scalar versus vector quantities; magnitude and direction; geometric vector notation.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Choose axes with $\\mathbf{i}$ east and $\\mathbf{j}$ north.",
        "The displacement vector is $\\mathbf{d}=3\\mathbf{i}+4\\mathbf{j}$.",
        "Its magnitude is $\\|\\mathbf{d}\\|=\\sqrt{3^2+4^2}=5$.",
        "The distance walked is 7 metres, but the displacement magnitude is 5 metres.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "The exam move is to write the vector first, then compute its magnitude. Do not replace the vector by its magnitude too early.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000005",
      inventoryCode: "A1.1-T",
      title: "Use the free-vector model",
      promptMarkdown:
        "Goal: In a parallelogram $ABCD$, explain why $\\overrightarrow{AB}=\\overrightarrow{DC}$ and $\\overrightarrow{AD}=\\overrightarrow{BC}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: geometric vectors as the notes' first model of vectors before the algebraic R^n definition.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Opposite sides of a parallelogram are parallel and equal in length.",
        "The arrows $\\overrightarrow{AB}$ and $\\overrightarrow{DC}$ point in the same direction along opposite sides.",
        "The arrows $\\overrightarrow{AD}$ and $\\overrightarrow{BC}$ also point in the same direction.",
        "Equal length plus same direction gives equality of geometric vectors.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "For geometric vector proofs, cite direction and magnitude, not where the arrow happens to be drawn.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000006",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000006",
      inventoryCode: "A1.1-T",
      title: "Resolve a bearing into components",
      promptMarkdown:
        "Goal: A displacement is 10 km on a bearing of $060^\\circ$. Resolve it into east and north components. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: two-dimensional vector quantities, bearings, component resolution, and displacement applications.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Bearing is measured from north, so the east component uses $\\sin 60^\\circ$.",
        "The north component uses $\\cos 60^\\circ$.",
        "$\\mathbf{d}=10\\sin60^\\circ\\,\\mathbf{i}+10\\cos60^\\circ\\,\\mathbf{j}$.",
        "Thus $\\mathbf{d}=5\\sqrt{3}\\,\\mathbf{i}+5\\mathbf{j}$ km.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "The common trap is using the usual $x$-axis angle formula when the problem gives a bearing.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000007",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000007",
      inventoryCode: "A1.1-D",
      title: "Simplify a vector expression",
      promptMarkdown:
        "Goal: Simplify $2(\\mathbf{a}-\\mathbf{b})+3\\mathbf{b}-\\mathbf{a}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Expand scalar multiples: $2\\mathbf{a}-2\\mathbf{b}+3\\mathbf{b}-\\mathbf{a}$.",
        "Collect $\\mathbf{a}$ terms: $2\\mathbf{a}-\\mathbf{a}=\\mathbf{a}$.",
        "Collect $\\mathbf{b}$ terms: $-2\\mathbf{b}+3\\mathbf{b}=\\mathbf{b}$.",
        "The expression simplifies to $\\mathbf{a}+\\mathbf{b}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "Treat vector symbols algebraically, but keep the geometric meaning of signs and scalar multiples in mind.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000008",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000008",
      inventoryCode: "A1.1-C",
      title: "Prove triangle medians are concurrent",
      promptMarkdown:
        "Goal: Let triangle vertices have position vectors $\\mathbf{a}$, $\\mathbf{b}$, and $\\mathbf{c}$. Show that the medians meet at one point. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The midpoint of the side from $\\mathbf{b}$ to $\\mathbf{c}$ has position vector $\\frac{1}{2}(\\mathbf{b}+\\mathbf{c})$.",
        "A point on the median from $\\mathbf{a}$ is $\\mathbf{a}+t\\left(\\frac{\\mathbf{b}+\\mathbf{c}}{2}-\\mathbf{a}\\right)$.",
        "Set $t=\\frac{2}{3}$ to get $\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})$.",
        "The same calculation from each vertex gives the same point.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "The centroid has position vector $\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})$, and the vector calculation proves concurrence.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000009",
      inventoryCode: "A1.2-T",
      title: "Add coordinate vectors",
      promptMarkdown:
        "Goal: Let $\\mathbf{u}=(2,-1,4)$ and $\\mathbf{v}=(-3,5,0)$. Find $\\mathbf{u}+\\mathbf{v}$ and $2\\mathbf{u}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Add matching components: $\\mathbf{u}+\\mathbf{v}=(2-3,-1+5,4+0)$.",
        "So $\\mathbf{u}+\\mathbf{v}=(-1,4,4)$.",
        "Multiply each component by 2: $2\\mathbf{u}=(4,-2,8)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "Coordinate vector arithmetic is valid only between vectors of the same dimension.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000010",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000010",
      inventoryCode: "A1.2-T",
      title: "Connect a diagram to components",
      promptMarkdown:
        "Goal: A vector moves 2 units right and 1 unit up, then 3 units left and 4 units up. Find the resultant coordinate vector. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: vectors in R^2 and agreement between coordinate vectors and geometric vectors.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The first vector is $(2,1)$.",
        "The second vector is $(-3,4)$.",
        "Add components: $(2,1)+(-3,4)=(-1,5)$.",
        "The same result is obtained by drawing the arrows head-to-tail.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "The coordinate calculation is the algebraic version of the geometric head-to-tail rule.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000011",
      inventoryCode: "A1.2-T",
      title: "Identify dimensions",
      promptMarkdown:
        "Goal: State the dimension of $(1,0,-2,4)$ and decide whether it can be added to $(3,1,-1)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: vectors in R^n, including higher-dimensional coordinates and component notation.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The vector $(1,0,-2,4)$ has four components, so it is in $\\mathbb{R}^4$.",
        "The vector $(3,1,-1)$ has three components, so it is in $\\mathbb{R}^3$.",
        "Vectors can be added only when their dimensions match.",
        "Therefore the sum is not defined.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "Always check the dimension before performing component arithmetic.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000012",
      inventoryCode: "A1.2-D",
      title: "Use component equality",
      promptMarkdown:
        "Goal: If $(x,2,z)=(3,y,-1)$, find $x$, $y$, and $z$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Equal vectors have equal corresponding components.",
        "First components: $x=3$.",
        "Second components: $2=y$, so $y=2$.",
        "Third components: $z=-1$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "Component equality is one of the fastest ways to turn vector notation into solvable equations.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000013",
      inventoryCode: "A1.2-H",
      title: "Prove distributivity componentwise",
      promptMarkdown:
        "Goal: Show that $\\lambda(\\mathbf{u}+\\mathbf{v})=\\lambda\\mathbf{u}+\\lambda\\mathbf{v}$ in $\\mathbb{R}^n$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: algebraic component operations agree with geometric vector operations in R^2; vector addition and scalar multiplication laws in R^n.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Write $\\mathbf{u}=(u_1,\\ldots,u_n)$ and $\\mathbf{v}=(v_1,\\ldots,v_n)$.",
        "The $i$th component of $\\lambda(\\mathbf{u}+\\mathbf{v})$ is $\\lambda(u_i+v_i)$.",
        "By real-number distributivity, $\\lambda(u_i+v_i)=\\lambda u_i+\\lambda v_i$.",
        "That is the $i$th component of $\\lambda\\mathbf{u}+\\lambda\\mathbf{v}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "Since all corresponding components match, the two vectors are equal.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000014",
      inventoryCode: "A1.2-C",
      title: "Compute a linear combination",
      promptMarkdown:
        "Goal: For $\\mathbf{u}=(1,-2,3)$ and $\\mathbf{v}=(4,0,-1)$, calculate $3\\mathbf{u}-2\\mathbf{v}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute $3\\mathbf{u}=(3,-6,9)$.",
        "Compute $2\\mathbf{v}=(8,0,-2)$.",
        "Subtract componentwise: $(3,-6,9)-(8,0,-2)$.",
        "The result is $(-5,-6,11)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "Most mistakes in these examples are alignment mistakes, so write intermediate vectors explicitly.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000015",
      inventoryCode: "A1.3-T",
      title: "Find a coordinate displacement",
      promptMarkdown:
        "Goal: Let $P=(1,-2,3)$ and $Q=(4,0,-1)$. Find $\\overrightarrow{PQ}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Write the endpoint vector minus the start-point vector.",
        "$\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}$.",
        "$\\overrightarrow{PQ}=(4,0,-1)-(1,-2,3)$.",
        "Therefore $\\overrightarrow{PQ}=(3,2,-4)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "Endpoint minus start point is the key convention for displacement.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000016",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000016",
      inventoryCode: "A1.3-T",
      title: "Compute a 2D displacement",
      promptMarkdown:
        "Goal: Find $\\overrightarrow{AB}$ for $A=(-2,5)$ and $B=(3,1)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: two-dimensional analytic geometry with coordinates and displacement vectors.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Subtract the coordinates of $A$ from the coordinates of $B$.",
        "$\\overrightarrow{AB}=(3-(-2),1-5)$.",
        "So $\\overrightarrow{AB}=(5,-4)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "The vector points 5 units in the positive $x$ direction and 4 units down.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000017",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000017",
      inventoryCode: "A1.3-T",
      title: "Use a 3D position vector",
      promptMarkdown:
        "Goal: Point $P$ has position vector $(2,-1,4)$ and $\\overrightarrow{PQ}=(-3,5,1)$. Find $Q$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: three-dimensional analytic geometry with position vectors and coordinate displacement.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}$.",
        "Rearrange to $\\mathbf{q}=\\mathbf{p}+\\overrightarrow{PQ}$.",
        "$\\mathbf{q}=(2,-1,4)+(-3,5,1)$.",
        "Thus $Q=(-1,4,5)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "Adding a displacement vector to a start point gives the endpoint.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000018",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000018",
      inventoryCode: "A1.3-T",
      title: "Compute length in $\\mathbb{R}^4$",
      promptMarkdown:
        "Goal: Find the length of $\\mathbf{x}=(1,-2,2,4)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Square the components and add them.",
        "$\\|\\mathbf{x}\\|=\\sqrt{1^2+(-2)^2+2^2+4^2}$.",
        "$\\|\\mathbf{x}\\|=\\sqrt{1+4+4+16}=\\sqrt{25}$.",
        "So $\\|\\mathbf{x}\\|=5$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown: "The same length formula works in every dimension.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000019",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000019",
      inventoryCode: "A1.3-D",
      title: "Test parallelism",
      promptMarkdown:
        "Goal: Decide whether $(2,-4,6)$ and $(-1,2,-3)$ are parallel. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Check whether one vector is a scalar multiple of the other.",
        "$(2,-4,6)=-2(-1,2,-3)$.",
        "The same scalar $-2$ works for every component.",
        "Therefore the vectors are parallel.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "A single scalar must explain every component; matching only one component is not enough.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000020",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000020",
      inventoryCode: "A1.3-C",
      title: "Compute distance between points",
      promptMarkdown:
        "Goal: Find the distance between $P=(1,2,-2)$ and $Q=(5,-1,4)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute the displacement $\\overrightarrow{PQ}=Q-P=(4,-3,6)$.",
        "Use the norm of the displacement.",
        "$d(P,Q)=\\sqrt{4^2+(-3)^2+6^2}$.",
        "So $d(P,Q)=\\sqrt{61}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "Distance is a scalar; the displacement vector keeps the direction information.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000021",
      inventoryCode: "A1.4-T",
      title: "Write a translated line",
      promptMarkdown:
        "Goal: Write the line through $(1,2,0)$ with direction $(3,-1,4)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use point plus scalar multiple of direction.",
        "$\\mathbf{x}=(1,2,0)+t(3,-1,4)$.",
        "In components: $x=1+3t$, $y=2-t$, $z=4t$.",
        "The parameter $t$ ranges over all real numbers.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "A valid vector equation for a line always includes one point and one non-zero direction vector.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000022",
      inventoryCode: "A1.4-T",
      title: "Convert a 2D parametric line",
      promptMarkdown:
        "Goal: Convert $(x,y)=(1,2)+t(3,-6)$ to Cartesian form. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: lines in R^2, including parametric vector form and Cartesian form conversion.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "From $x=1+3t$, get $t=\\frac{x-1}{3}$.",
        "From $y=2-6t$, get $t=\\frac{2-y}{6}$.",
        "Equate parameters: $\\frac{x-1}{3}=\\frac{2-y}{6}$.",
        "Simplify to $2x+y=4$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "Eliminating the parameter turns the vector description into a Cartesian equation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000023",
      inventoryCode: "A1.4-T",
      title: "Write symmetric equations safely",
      promptMarkdown:
        "Goal: Write symmetric information for $\\mathbf{x}=(2,-1,5)+t(4,0,-2)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Component equations are $x=2+4t$, $y=-1$, and $z=5-2t$.",
        "Because the second direction component is 0, do not divide by it.",
        "Use $\\frac{x-2}{4}=\\frac{z-5}{-2}$ together with $y=-1$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown: "The common trap is writing a symmetric denominator of 0.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000024",
      inventoryCode: "A1.4-T",
      title: "Find a line through two points",
      promptMarkdown:
        "Goal: Write the line through $P=(1,0,2,3)$ and $Q=(4,-2,2,5)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: lines through two given points in R^n, using point-difference direction vectors.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute the direction $\\mathbf{q}-\\mathbf{p}=(3,-2,0,2)$.",
        "Use the point $P$ as the base point.",
        "$\\mathbf{x}=(1,0,2,3)+t(3,-2,0,2)$.",
        "Any non-zero scalar multiple of the direction would describe the same line.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "The formula point plus parameter times point-difference is the safest line-through-two-points method.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000025",
      inventoryCode: "A1.4-D",
      title: "Describe a span",
      promptMarkdown:
        "Goal: Describe $\\operatorname{span}\\{(2,-1)\\}$ geometrically and as a Cartesian equation. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The span is all vectors $(x,y)=t(2,-1)$.",
        "So $x=2t$ and $y=-t$.",
        "Eliminate $t$ using $t=\\frac{x}{2}$.",
        "Then $y=-\\frac{x}{2}$, or $x+2y=0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "A one-vector span is a line through the origin when the vector is non-zero.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000026",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000026",
      inventoryCode: "A1.4-C",
      title: "Test whether two lines intersect",
      promptMarkdown:
        "Goal: Test intersection for $L_1:(x,y)=(1,2)+s(2,1)$ and $L_2:(x,y)=(5,0)+t(-1,2)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Set components equal: $1+2s=5-t$ and $2+s=2t$.",
        "From the second equation, $s=2t-2$.",
        "Substitute into the first: $1+2(2t-2)=5-t$.",
        "This gives $5t=8$, so $t=\\frac{8}{5}$ and $s=\\frac{6}{5}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "The lines intersect because the same parameter values satisfy both component equations.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000027",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000027",
      inventoryCode: "A1.5-T",
      title: "Write a parametric plane",
      promptMarkdown:
        "Goal: Write a plane through $(1,0,2)$ with spanning directions $(1,1,0)$ and $(0,2,-1)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use point plus two independent direction vectors.",
        "$\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)$.",
        "The component equations are $x=1+s$, $y=s+2t$, and $z=2-t$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "A plane's parametric vector form needs two parameters, not one.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000028",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000028",
      inventoryCode: "A1.5-T",
      title: "Test membership in a span",
      promptMarkdown:
        "Goal: Decide whether $(5,1,0)$ lies in $\\operatorname{span}\\{(1,1,0),(2,-1,0)\\}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: linear combination and span as the language for constructing planes.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Solve $s(1,1,0)+t(2,-1,0)=(5,1,0)$.",
        "Component equations are $s+2t=5$ and $s-t=1$.",
        "Subtract equations to get $3t=4$, so $t=\\frac{4}{3}$.",
        "Then $s=1+t=\\frac{7}{3}$, so the vector is in the span.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "Span membership is a system of scalar equations for the combination coefficients.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000029",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000029",
      inventoryCode: "A1.5-T",
      title: "Check a point on a parametric plane",
      promptMarkdown:
        "Goal: Check whether $(3,5,1)$ lies on $(x,y,z)=(1,1,2)+s(1,0,-1)+t(0,2,1)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: parametric vector form of a plane.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Set $(3,5,1)=(1+s,1+2t,2-s+t)$.",
        "From $1+s=3$, get $s=2$.",
        "From $1+2t=5$, get $t=2$.",
        "Check the third component: $2-2+2=2$, not 1.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "The point is not on the plane because all component equations must hold at the same parameter values.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000030",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000030",
      inventoryCode: "A1.5-T",
      title: "Eliminate parameters for a plane",
      promptMarkdown:
        "Goal: Convert $(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,1)$ to Cartesian form. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Cartesian form of a plane in R^3.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Component equations are $x=1+s$, $y=s+2t$, and $z=2+t$.",
        "From $x=1+s$, get $s=x-1$.",
        "From $z=2+t$, get $t=z-2$.",
        "Substitute into $y=s+2t$ to get $y=x-1+2z-4$, so $x-y+2z=5$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "Parameter elimination is a reliable A1 method for Cartesian plane equations.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000031",
      inventoryCode: "A1.5-D",
      title: "Identify a plane or a line",
      promptMarkdown:
        "Goal: Does $\\operatorname{span}\\{(1,2,3),(2,4,6)\\}$ form a plane? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: linear combination; span of two vectors; plane through the origin; parametric vector form of a plane.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Check whether the two vectors are parallel.",
        "$(2,4,6)=2(1,2,3)$.",
        "The vectors are parallel, so they do not give two independent directions.",
        "Their span is a line through the origin, not a plane.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "To form a plane from two vectors, they must be non-zero and non-parallel.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000032",
      inventoryCode: "A1.5-H",
      title: "Use the theorem to classify a span",
      promptMarkdown:
        "Goal: Classify $\\operatorname{span}\\{(1,0,2),(0,1,3)\\}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: in R^3, the span of two non-zero non-parallel vectors is a plane through the origin.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Both vectors are non-zero.",
        "They are not scalar multiples, so they are not parallel.",
        "By the theorem, their span is a plane through the origin.",
        "A parametric description is $(x,y,z)=s(1,0,2)+t(0,1,3)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "State the non-zero and non-parallel hypotheses before applying the plane theorem.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000033",
      inventoryCode: "A1.5-C",
      title: "Build and convert a plane",
      promptMarkdown:
        "Goal: Find a parametric plane through $A=(1,1,0)$, $B=(3,2,1)$, and $C=(0,4,2)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $A$ as the base point.",
        "Direction vectors are $\\overrightarrow{AB}=(2,1,1)$ and $\\overrightarrow{AC}=(-1,3,2)$.",
        "The parametric plane is $\\mathbf{x}=(1,1,0)+s(2,1,1)+t(-1,3,2)$.",
        "The two directions are not scalar multiples, so they define a plane.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "Three non-collinear points define a plane by supplying one point and two independent directions.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      inventoryCode: "A1.6-A",
      title: "Check vector arithmetic with a Maple-style command",
      promptMarkdown:
        "Goal: Use a Maple-style workflow to verify $(1,2,3)+2(0,-1,4)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Maple vector syntax for creating vectors, vector operations, lines, and planes.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "First compute mathematically: $2(0,-1,4)=(0,-2,8)$.",
        "Add components: $(1,2,3)+(0,-2,8)=(1,0,11)$.",
        "A Maple-style command should create the two vectors and apply the same scalar and addition operations.",
        "Use the software output as a check, not as a replacement for the setup.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "The expected result is $(1,0,11)$, and the command workflow should match the component calculation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      inventoryCode: "A1.6-C",
      title: "Use software to check a line-through-points problem",
      promptMarkdown:
        "Goal: Find the line through $P=(2,1,0)$ and $Q=(5,-1,4)$, then describe what a Maple-style check should verify. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: use Maple-style commands to calculate vector arithmetic and geometry outputs.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute the direction $\\mathbf{q}-\\mathbf{p}=(3,-2,4)$.",
        "Write the line $\\mathbf{x}=(2,1,0)+t(3,-2,4)$.",
        "A Maple-style check should confirm the direction subtraction and the component equations.",
        "Substituting $t=1$ should return $Q$, which checks the setup.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "Software checks arithmetic; the exam marks come from choosing the correct point and direction.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000036",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      inventoryCode: "A1.P-Q",
      title: "Choose the correct A1 method",
      promptMarkdown:
        "Goal: A problem asks for the plane through three points. What is the first method choice? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: vector arithmetic, geometry proofs, R^n operations, line equations, plane equations, Maple-assisted vector questions.",
        "Write the formal anchor before calculating: $\\mathbf{u}+\\mathbf{v}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "A plane through three points needs one base point and two directions.",
        "Choose one point, say $A$, as the base point.",
        "Compute $\\overrightarrow{AB}$ and $\\overrightarrow{AC}$.",
        "Write $\\mathbf{x}=\\mathbf{a}+s\\overrightarrow{AB}+t\\overrightarrow{AC}$, then check the two directions are not parallel.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Confusing a vector with its magnitude."
      ],
      conclusionMarkdown:
        "The first decision is the object type: three non-collinear points define a parametric plane.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000004",
      inventoryCode: "A1.1-T",
      title: "Practice set: A1.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000031",
        "00000007-0000-4000-8000-000000000032",
        "00000007-0000-4000-8000-000000000033",
        "00000007-0000-4000-8000-000000000034",
        "00000007-0000-4000-8000-000000000035"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000005",
      inventoryCode: "A1.1-T",
      title: "Practice set: A1.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000041",
        "00000007-0000-4000-8000-000000000042",
        "00000007-0000-4000-8000-000000000043",
        "00000007-0000-4000-8000-000000000044",
        "00000007-0000-4000-8000-000000000045"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000006",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000006",
      inventoryCode: "A1.1-T",
      title: "Practice set: A1.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000051",
        "00000007-0000-4000-8000-000000000052",
        "00000007-0000-4000-8000-000000000053",
        "00000007-0000-4000-8000-000000000054",
        "00000007-0000-4000-8000-000000000055"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000007",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000007",
      inventoryCode: "A1.1-D",
      title: "Practice set: A1.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000061",
        "00000007-0000-4000-8000-000000000062",
        "00000007-0000-4000-8000-000000000063",
        "00000007-0000-4000-8000-000000000064",
        "00000007-0000-4000-8000-000000000065"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000008",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000008",
      inventoryCode: "A1.1-C",
      title: "Practice set: A1.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000071",
        "00000007-0000-4000-8000-000000000072",
        "00000007-0000-4000-8000-000000000073",
        "00000007-0000-4000-8000-000000000074",
        "00000007-0000-4000-8000-000000000075"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000009",
      inventoryCode: "A1.2-T",
      title: "Practice set: A1.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000081",
        "00000007-0000-4000-8000-000000000082",
        "00000007-0000-4000-8000-000000000083",
        "00000007-0000-4000-8000-000000000084",
        "00000007-0000-4000-8000-000000000085"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000010",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000010",
      inventoryCode: "A1.2-T",
      title: "Practice set: A1.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000091",
        "00000007-0000-4000-8000-000000000092",
        "00000007-0000-4000-8000-000000000093",
        "00000007-0000-4000-8000-000000000094",
        "00000007-0000-4000-8000-000000000095"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000011",
      inventoryCode: "A1.2-T",
      title: "Practice set: A1.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000101",
        "00000007-0000-4000-8000-000000000102",
        "00000007-0000-4000-8000-000000000103",
        "00000007-0000-4000-8000-000000000104",
        "00000007-0000-4000-8000-000000000105"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000012",
      inventoryCode: "A1.2-D",
      title: "Practice set: A1.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000111",
        "00000007-0000-4000-8000-000000000112",
        "00000007-0000-4000-8000-000000000113",
        "00000007-0000-4000-8000-000000000114",
        "00000007-0000-4000-8000-000000000115"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000013",
      inventoryCode: "A1.2-H",
      title: "Practice set: A1.2-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000121",
        "00000007-0000-4000-8000-000000000122",
        "00000007-0000-4000-8000-000000000123"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000014",
      inventoryCode: "A1.2-C",
      title: "Practice set: A1.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000131",
        "00000007-0000-4000-8000-000000000132",
        "00000007-0000-4000-8000-000000000133",
        "00000007-0000-4000-8000-000000000134",
        "00000007-0000-4000-8000-000000000135"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000015",
      inventoryCode: "A1.3-T",
      title: "Practice set: A1.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000141",
        "00000007-0000-4000-8000-000000000142",
        "00000007-0000-4000-8000-000000000143",
        "00000007-0000-4000-8000-000000000144",
        "00000007-0000-4000-8000-000000000145"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000016",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000016",
      inventoryCode: "A1.3-T",
      title: "Practice set: A1.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000151",
        "00000007-0000-4000-8000-000000000152",
        "00000007-0000-4000-8000-000000000153",
        "00000007-0000-4000-8000-000000000154",
        "00000007-0000-4000-8000-000000000155"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000017",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000017",
      inventoryCode: "A1.3-T",
      title: "Practice set: A1.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000161",
        "00000007-0000-4000-8000-000000000162",
        "00000007-0000-4000-8000-000000000163",
        "00000007-0000-4000-8000-000000000164",
        "00000007-0000-4000-8000-000000000165"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000018",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000018",
      inventoryCode: "A1.3-T",
      title: "Practice set: A1.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000171",
        "00000007-0000-4000-8000-000000000172",
        "00000007-0000-4000-8000-000000000173",
        "00000007-0000-4000-8000-000000000174",
        "00000007-0000-4000-8000-000000000175"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000019",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000019",
      inventoryCode: "A1.3-D",
      title: "Practice set: A1.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000181",
        "00000007-0000-4000-8000-000000000182",
        "00000007-0000-4000-8000-000000000183",
        "00000007-0000-4000-8000-000000000184",
        "00000007-0000-4000-8000-000000000185"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000020",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000020",
      inventoryCode: "A1.3-C",
      title: "Practice set: A1.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000191",
        "00000007-0000-4000-8000-000000000192",
        "00000007-0000-4000-8000-000000000193",
        "00000007-0000-4000-8000-000000000194",
        "00000007-0000-4000-8000-000000000195"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000021",
      inventoryCode: "A1.4-T",
      title: "Practice set: A1.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000201",
        "00000007-0000-4000-8000-000000000202",
        "00000007-0000-4000-8000-000000000203",
        "00000007-0000-4000-8000-000000000204",
        "00000007-0000-4000-8000-000000000205"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000022",
      inventoryCode: "A1.4-T",
      title: "Practice set: A1.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000211",
        "00000007-0000-4000-8000-000000000212",
        "00000007-0000-4000-8000-000000000213",
        "00000007-0000-4000-8000-000000000214",
        "00000007-0000-4000-8000-000000000215"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000023",
      inventoryCode: "A1.4-T",
      title: "Practice set: A1.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000221",
        "00000007-0000-4000-8000-000000000222",
        "00000007-0000-4000-8000-000000000223",
        "00000007-0000-4000-8000-000000000224",
        "00000007-0000-4000-8000-000000000225"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000024",
      inventoryCode: "A1.4-T",
      title: "Practice set: A1.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000231",
        "00000007-0000-4000-8000-000000000232",
        "00000007-0000-4000-8000-000000000233",
        "00000007-0000-4000-8000-000000000234",
        "00000007-0000-4000-8000-000000000235"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000025",
      inventoryCode: "A1.4-D",
      title: "Practice set: A1.4-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000241",
        "00000007-0000-4000-8000-000000000242",
        "00000007-0000-4000-8000-000000000243",
        "00000007-0000-4000-8000-000000000244",
        "00000007-0000-4000-8000-000000000245"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000026",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000026",
      inventoryCode: "A1.4-C",
      title: "Practice set: A1.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000251",
        "00000007-0000-4000-8000-000000000252",
        "00000007-0000-4000-8000-000000000253",
        "00000007-0000-4000-8000-000000000254",
        "00000007-0000-4000-8000-000000000255"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000027",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000027",
      inventoryCode: "A1.5-T",
      title: "Practice set: A1.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000261",
        "00000007-0000-4000-8000-000000000262",
        "00000007-0000-4000-8000-000000000263",
        "00000007-0000-4000-8000-000000000264",
        "00000007-0000-4000-8000-000000000265"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000028",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000028",
      inventoryCode: "A1.5-T",
      title: "Practice set: A1.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000271",
        "00000007-0000-4000-8000-000000000272",
        "00000007-0000-4000-8000-000000000273",
        "00000007-0000-4000-8000-000000000274",
        "00000007-0000-4000-8000-000000000275"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000029",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000029",
      inventoryCode: "A1.5-T",
      title: "Practice set: A1.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000281",
        "00000007-0000-4000-8000-000000000282",
        "00000007-0000-4000-8000-000000000283",
        "00000007-0000-4000-8000-000000000284",
        "00000007-0000-4000-8000-000000000285"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000030",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000030",
      inventoryCode: "A1.5-T",
      title: "Practice set: A1.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000291",
        "00000007-0000-4000-8000-000000000292",
        "00000007-0000-4000-8000-000000000293",
        "00000007-0000-4000-8000-000000000294",
        "00000007-0000-4000-8000-000000000295"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000031",
      inventoryCode: "A1.5-D",
      title: "Practice set: A1.5-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000301",
        "00000007-0000-4000-8000-000000000302",
        "00000007-0000-4000-8000-000000000303",
        "00000007-0000-4000-8000-000000000304",
        "00000007-0000-4000-8000-000000000305"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000032",
      inventoryCode: "A1.5-H",
      title: "Practice set: A1.5-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000311",
        "00000007-0000-4000-8000-000000000312",
        "00000007-0000-4000-8000-000000000313"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000033",
      inventoryCode: "A1.5-C",
      title: "Practice set: A1.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000321",
        "00000007-0000-4000-8000-000000000322",
        "00000007-0000-4000-8000-000000000323",
        "00000007-0000-4000-8000-000000000324",
        "00000007-0000-4000-8000-000000000325"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      inventoryCode: "A1.6-A",
      title: "Practice set: A1.6-A",
      questionIds: [
        "00000007-0000-4000-8000-000000000331",
        "00000007-0000-4000-8000-000000000332",
        "00000007-0000-4000-8000-000000000333"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      inventoryCode: "A1.6-C",
      title: "Practice set: A1.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000341",
        "00000007-0000-4000-8000-000000000342",
        "00000007-0000-4000-8000-000000000343"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000036",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      inventoryCode: "A1.P-Q",
      title: "Practice set: A1.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000000351",
        "00000007-0000-4000-8000-000000000352",
        "00000007-0000-4000-8000-000000000353"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000000031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000004",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.1-T: Simplify $2(\\mathbf{a}-\\mathbf{b})+3\\mathbf{b}-\\mathbf{a}$. Type the simplified vector expression using Maple-style input.",
      promptLatex: "2(\\mathbf{a}-\\mathbf{b})+3\\mathbf{b}-\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{a}+\\mathbf{b}", "\\mathbf{b}+\\mathbf{a}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Expand to $2\\mathbf{a}-2\\mathbf{b}+3\\mathbf{b}-\\mathbf{a}$, then collect like vector terms to get $\\mathbf{a}+\\mathbf{b}$.",
      solutionLatex: "\\mathbf{a}+\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "definition",
        "A1.1-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000004",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.1-T: A displacement is 3 metres east and 4 metres north. Enter its component vector.",
      promptLatex: "3\\mathbf{i}+4\\mathbf{j}",
      validation: {
        kind: "vector",
        expected: [3, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "With east as the first component and north as the second, the displacement is $(3,4)$.",
      solutionLatex: "(3,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "definition",
        "A1.1-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000004",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.1-T: Choose the statement that correctly separates a vector from its magnitude.",
      promptLatex: "\\|\\mathbf{a}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000033-a",
          label: "A",
          bodyMarkdown: "A vector quantity needs both magnitude and direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000033-b",
          label: "B",
          bodyMarkdown: "A vector is completely determined by its magnitude."
        },
        {
          id: "00000007-0000-4000-8000-000000000033-c",
          label: "C",
          bodyMarkdown: "A vector must always start at the origin."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000033-a"]
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "$\\mathbf{a}$ is the directed vector, while $\\|\\mathbf{a}\\|$ is only its size.",
      solutionLatex: "\\mathbf{a}\\ne\\|\\mathbf{a}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "definition",
        "A1.1-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000004",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A1.1-T: Fill the key expressions in the vector proof that the triangle medians meet at the centroid.",
      promptLatex: "\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000000411",
            promptMarkdown:
              "Position vector of the midpoint of the side joining $\\mathbf{b}$ and $\\mathbf{c}$.",
            acceptedLatex: [
              "\\frac{1}{2}(\\mathbf{b}+\\mathbf{c})",
              "(\\mathbf{b}+\\mathbf{c})/2"
            ],
            hintMarkdown:
              "The midpoint of the side from $\\mathbf{b}$ to $\\mathbf{c}$ averages the endpoints."
          },
          {
            id: "00000012-0000-4000-8000-000000000412",
            promptMarkdown: "Position vector of the common centroid.",
            acceptedLatex: [
              "\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
              "(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})/3"
            ],
            hintMarkdown:
              "Move two-thirds of the way from a vertex to the opposite midpoint."
          }
        ]
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Each median contains the point $\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})$, so the medians are concurrent.",
      solutionLatex: "\\mathbf{g}=\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "definition",
        "A1.1-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000004",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.1-T: A path moves 5 units east, 2 units west, and 1 unit north. Enter the net displacement vector.",
      promptLatex: "5\\mathbf{i}-2\\mathbf{i}+\\mathbf{j}",
      validation: {
        kind: "vector",
        expected: [3, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "East-west components combine to $5-2=3$, and the north component is 1, so the net vector is $(3,1)$.",
      solutionLatex: "(3,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "definition",
        "A1.1-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000005",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.1-T: Simplify $2(\\mathbf{a}-\\mathbf{b})+3\\mathbf{b}-\\mathbf{a}$. Type the simplified vector expression using Maple-style input.",
      promptLatex: "2(\\mathbf{a}-\\mathbf{b})+3\\mathbf{b}-\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{a}+\\mathbf{b}", "\\mathbf{b}+\\mathbf{a}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Expand to $2\\mathbf{a}-2\\mathbf{b}+3\\mathbf{b}-\\mathbf{a}$, then collect like vector terms to get $\\mathbf{a}+\\mathbf{b}$.",
      solutionLatex: "\\mathbf{a}+\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "definition",
        "A1.1-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000005",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.1-T: A displacement is 3 metres east and 4 metres north. Enter its component vector.",
      promptLatex: "3\\mathbf{i}+4\\mathbf{j}",
      validation: {
        kind: "vector",
        expected: [3, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "With east as the first component and north as the second, the displacement is $(3,4)$.",
      solutionLatex: "(3,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "definition",
        "A1.1-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000005",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.1-T: Choose the statement that correctly separates a vector from its magnitude.",
      promptLatex: "\\|\\mathbf{a}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000043-a",
          label: "A",
          bodyMarkdown: "A vector quantity needs both magnitude and direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000043-b",
          label: "B",
          bodyMarkdown: "A vector is completely determined by its magnitude."
        },
        {
          id: "00000007-0000-4000-8000-000000000043-c",
          label: "C",
          bodyMarkdown: "A vector must always start at the origin."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000043-a"]
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "$\\mathbf{a}$ is the directed vector, while $\\|\\mathbf{a}\\|$ is only its size.",
      solutionLatex: "\\mathbf{a}\\ne\\|\\mathbf{a}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "definition",
        "A1.1-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000005",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A1.1-T: Fill the key expressions in the vector proof that the triangle medians meet at the centroid.",
      promptLatex: "\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000000511",
            promptMarkdown:
              "Position vector of the midpoint of the side joining $\\mathbf{b}$ and $\\mathbf{c}$.",
            acceptedLatex: [
              "\\frac{1}{2}(\\mathbf{b}+\\mathbf{c})",
              "(\\mathbf{b}+\\mathbf{c})/2"
            ],
            hintMarkdown:
              "The midpoint of the side from $\\mathbf{b}$ to $\\mathbf{c}$ averages the endpoints."
          },
          {
            id: "00000012-0000-4000-8000-000000000512",
            promptMarkdown: "Position vector of the common centroid.",
            acceptedLatex: [
              "\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
              "(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})/3"
            ],
            hintMarkdown:
              "Move two-thirds of the way from a vertex to the opposite midpoint."
          }
        ]
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Each median contains the point $\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})$, so the medians are concurrent.",
      solutionLatex: "\\mathbf{g}=\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "definition",
        "A1.1-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000005",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.1-T: A path moves 5 units east, 2 units west, and 1 unit north. Enter the net displacement vector.",
      promptLatex: "5\\mathbf{i}-2\\mathbf{i}+\\mathbf{j}",
      validation: {
        kind: "vector",
        expected: [3, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "East-west components combine to $5-2=3$, and the north component is 1, so the net vector is $(3,1)$.",
      solutionLatex: "(3,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "definition",
        "A1.1-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000006",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.1-T: Simplify $2(\\mathbf{a}-\\mathbf{b})+3\\mathbf{b}-\\mathbf{a}$. Type the simplified vector expression using Maple-style input.",
      promptLatex: "2(\\mathbf{a}-\\mathbf{b})+3\\mathbf{b}-\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{a}+\\mathbf{b}", "\\mathbf{b}+\\mathbf{a}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Expand to $2\\mathbf{a}-2\\mathbf{b}+3\\mathbf{b}-\\mathbf{a}$, then collect like vector terms to get $\\mathbf{a}+\\mathbf{b}$.",
      solutionLatex: "\\mathbf{a}+\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "application",
        "A1.1-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000006",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.1-T: A displacement is 3 metres east and 4 metres north. Enter its component vector.",
      promptLatex: "3\\mathbf{i}+4\\mathbf{j}",
      validation: {
        kind: "vector",
        expected: [3, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "With east as the first component and north as the second, the displacement is $(3,4)$.",
      solutionLatex: "(3,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "application",
        "A1.1-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000006",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.1-T: Choose the statement that correctly separates a vector from its magnitude.",
      promptLatex: "\\|\\mathbf{a}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000053-a",
          label: "A",
          bodyMarkdown: "A vector quantity needs both magnitude and direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000053-b",
          label: "B",
          bodyMarkdown: "A vector is completely determined by its magnitude."
        },
        {
          id: "00000007-0000-4000-8000-000000000053-c",
          label: "C",
          bodyMarkdown: "A vector must always start at the origin."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000053-a"]
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "$\\mathbf{a}$ is the directed vector, while $\\|\\mathbf{a}\\|$ is only its size.",
      solutionLatex: "\\mathbf{a}\\ne\\|\\mathbf{a}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "application",
        "A1.1-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000006",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A1.1-T: Fill the key expressions in the vector proof that the triangle medians meet at the centroid.",
      promptLatex: "\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000000611",
            promptMarkdown:
              "Position vector of the midpoint of the side joining $\\mathbf{b}$ and $\\mathbf{c}$.",
            acceptedLatex: [
              "\\frac{1}{2}(\\mathbf{b}+\\mathbf{c})",
              "(\\mathbf{b}+\\mathbf{c})/2"
            ],
            hintMarkdown:
              "The midpoint of the side from $\\mathbf{b}$ to $\\mathbf{c}$ averages the endpoints."
          },
          {
            id: "00000012-0000-4000-8000-000000000612",
            promptMarkdown: "Position vector of the common centroid.",
            acceptedLatex: [
              "\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
              "(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})/3"
            ],
            hintMarkdown:
              "Move two-thirds of the way from a vertex to the opposite midpoint."
          }
        ]
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Each median contains the point $\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})$, so the medians are concurrent.",
      solutionLatex: "\\mathbf{g}=\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "application",
        "A1.1-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000006",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.1-T: A path moves 5 units east, 2 units west, and 1 unit north. Enter the net displacement vector.",
      promptLatex: "5\\mathbf{i}-2\\mathbf{i}+\\mathbf{j}",
      validation: {
        kind: "vector",
        expected: [3, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "East-west components combine to $5-2=3$, and the north component is 1, so the net vector is $(3,1)$.",
      solutionLatex: "(3,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "application",
        "A1.1-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000007",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.1-D: Simplify $2(\\mathbf{a}-\\mathbf{b})+3\\mathbf{b}-\\mathbf{a}$. Type the simplified vector expression using Maple-style input.",
      promptLatex: "2(\\mathbf{a}-\\mathbf{b})+3\\mathbf{b}-\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{a}+\\mathbf{b}", "\\mathbf{b}+\\mathbf{a}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Expand to $2\\mathbf{a}-2\\mathbf{b}+3\\mathbf{b}-\\mathbf{a}$, then collect like vector terms to get $\\mathbf{a}+\\mathbf{b}$.",
      solutionLatex: "\\mathbf{a}+\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "definition",
        "A1.1-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000007",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.1-D: A displacement is 3 metres east and 4 metres north. Enter its component vector.",
      promptLatex: "3\\mathbf{i}+4\\mathbf{j}",
      validation: {
        kind: "vector",
        expected: [3, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "With east as the first component and north as the second, the displacement is $(3,4)$.",
      solutionLatex: "(3,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "definition",
        "A1.1-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000007",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.1-D: Choose the statement that correctly separates a vector from its magnitude.",
      promptLatex: "\\|\\mathbf{a}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000063-a",
          label: "A",
          bodyMarkdown: "A vector quantity needs both magnitude and direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000063-b",
          label: "B",
          bodyMarkdown: "A vector is completely determined by its magnitude."
        },
        {
          id: "00000007-0000-4000-8000-000000000063-c",
          label: "C",
          bodyMarkdown: "A vector must always start at the origin."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000063-a"]
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "$\\mathbf{a}$ is the directed vector, while $\\|\\mathbf{a}\\|$ is only its size.",
      solutionLatex: "\\mathbf{a}\\ne\\|\\mathbf{a}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "definition",
        "A1.1-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000007",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A1.1-D: Fill the key expressions in the vector proof that the triangle medians meet at the centroid.",
      promptLatex: "\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000000711",
            promptMarkdown:
              "Position vector of the midpoint of the side joining $\\mathbf{b}$ and $\\mathbf{c}$.",
            acceptedLatex: [
              "\\frac{1}{2}(\\mathbf{b}+\\mathbf{c})",
              "(\\mathbf{b}+\\mathbf{c})/2"
            ],
            hintMarkdown:
              "The midpoint of the side from $\\mathbf{b}$ to $\\mathbf{c}$ averages the endpoints."
          },
          {
            id: "00000012-0000-4000-8000-000000000712",
            promptMarkdown: "Position vector of the common centroid.",
            acceptedLatex: [
              "\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
              "(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})/3"
            ],
            hintMarkdown:
              "Move two-thirds of the way from a vertex to the opposite midpoint."
          }
        ]
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Each median contains the point $\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})$, so the medians are concurrent.",
      solutionLatex: "\\mathbf{g}=\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "definition",
        "A1.1-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000007",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.1-D: A path moves 5 units east, 2 units west, and 1 unit north. Enter the net displacement vector.",
      promptLatex: "5\\mathbf{i}-2\\mathbf{i}+\\mathbf{j}",
      validation: {
        kind: "vector",
        expected: [3, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "East-west components combine to $5-2=3$, and the north component is 1, so the net vector is $(3,1)$.",
      solutionLatex: "(3,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "definition",
        "A1.1-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000008",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.1-C: Simplify $2(\\mathbf{a}-\\mathbf{b})+3\\mathbf{b}-\\mathbf{a}$. Type the simplified vector expression using Maple-style input.",
      promptLatex: "2(\\mathbf{a}-\\mathbf{b})+3\\mathbf{b}-\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{a}+\\mathbf{b}", "\\mathbf{b}+\\mathbf{a}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Expand to $2\\mathbf{a}-2\\mathbf{b}+3\\mathbf{b}-\\mathbf{a}$, then collect like vector terms to get $\\mathbf{a}+\\mathbf{b}$.",
      solutionLatex: "\\mathbf{a}+\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "computation",
        "A1.1-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000008",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.1-C: A displacement is 3 metres east and 4 metres north. Enter its component vector.",
      promptLatex: "3\\mathbf{i}+4\\mathbf{j}",
      validation: {
        kind: "vector",
        expected: [3, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "With east as the first component and north as the second, the displacement is $(3,4)$.",
      solutionLatex: "(3,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "computation",
        "A1.1-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000008",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.1-C: Choose the statement that correctly separates a vector from its magnitude.",
      promptLatex: "\\|\\mathbf{a}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000073-a",
          label: "A",
          bodyMarkdown: "A vector quantity needs both magnitude and direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000073-b",
          label: "B",
          bodyMarkdown: "A vector is completely determined by its magnitude."
        },
        {
          id: "00000007-0000-4000-8000-000000000073-c",
          label: "C",
          bodyMarkdown: "A vector must always start at the origin."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000073-a"]
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "$\\mathbf{a}$ is the directed vector, while $\\|\\mathbf{a}\\|$ is only its size.",
      solutionLatex: "\\mathbf{a}\\ne\\|\\mathbf{a}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "computation",
        "A1.1-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000008",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A1.1-C: Fill the key expressions in the vector proof that the triangle medians meet at the centroid.",
      promptLatex: "\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000000811",
            promptMarkdown:
              "Position vector of the midpoint of the side joining $\\mathbf{b}$ and $\\mathbf{c}$.",
            acceptedLatex: [
              "\\frac{1}{2}(\\mathbf{b}+\\mathbf{c})",
              "(\\mathbf{b}+\\mathbf{c})/2"
            ],
            hintMarkdown:
              "The midpoint of the side from $\\mathbf{b}$ to $\\mathbf{c}$ averages the endpoints."
          },
          {
            id: "00000012-0000-4000-8000-000000000812",
            promptMarkdown: "Position vector of the common centroid.",
            acceptedLatex: [
              "\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
              "(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})/3"
            ],
            hintMarkdown:
              "Move two-thirds of the way from a vertex to the opposite midpoint."
          }
        ]
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Each median contains the point $\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})$, so the medians are concurrent.",
      solutionLatex: "\\mathbf{g}=\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "computation",
        "A1.1-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000008",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.1-C: A path moves 5 units east, 2 units west, and 1 unit north. Enter the net displacement vector.",
      promptLatex: "5\\mathbf{i}-2\\mathbf{i}+\\mathbf{j}",
      validation: {
        kind: "vector",
        expected: [3, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.1 Vector quantities: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "East-west components combine to $5-2=3$, and the north component is 1, so the net vector is $(3,1)$.",
      solutionLatex: "(3,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ],
      tags: [
        "A1",
        "A1.1",
        "computation",
        "A1.1-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000009",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.2-T: For $\\mathbf{u}=(1,-2,3)$ and $\\mathbf{v}=(4,0,-1)$, type $3\\mathbf{u}-2\\mathbf{v}$ using angle-bracket vector input.",
      promptLatex: "3(1,-2,3)-2(4,0,-1)",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-5,-6,11)", "\\left(-5,-6,11\\right)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "$3\\mathbf{u}=(3,-6,9)$ and $2\\mathbf{v}=(8,0,-2)$, so $3\\mathbf{u}-2\\mathbf{v}=(-5,-6,11)$.",
      solutionLatex: "(-5,-6,11)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000009",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A1.2-T: Enter the component vector $(2,-1,4)+(-3,5,0)$.",
      promptLatex: "(2,-1,4)+(-3,5,0)",
      validation: {
        kind: "vector",
        expected: [-1, 4, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "Add matching components: $(2-3,-1+5,4+0)=(-1,4,4)$.",
      solutionLatex: "(-1,4,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000009",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.2-T: Choose the correct rule for vector addition in $\\mathbb{R}^n$.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000083-a",
          label: "A",
          bodyMarkdown:
            "Vectors in $\\mathbb{R}^n$ are added component by component, and the dimensions must match."
        },
        {
          id: "00000007-0000-4000-8000-000000000083-b",
          label: "B",
          bodyMarkdown:
            "Vectors can be added whenever their lengths have the same magnitude."
        },
        {
          id: "00000007-0000-4000-8000-000000000083-c",
          label: "C",
          bodyMarkdown:
            "To add vectors in $\\mathbb{R}^n$, multiply corresponding components."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000083-a"]
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Addition is defined componentwise and only between vectors with the same number of components.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000009",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A1.2-T: Fill the componentwise proof of distributivity in $\\mathbb{R}^n$.",
      promptLatex:
        "\\lambda(\\mathbf{u}+\\mathbf{v})=\\lambda\\mathbf{u}+\\lambda\\mathbf{v}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000000921",
            promptMarkdown:
              "The $i$th component of $\\lambda(\\mathbf{u}+\\mathbf{v})$.",
            acceptedLatex: ["\\lambda(u_i+v_i)"],
            hintMarkdown:
              "Look at the $i$th component after adding $\\mathbf{u}$ and $\\mathbf{v}$."
          },
          {
            id: "00000012-0000-4000-8000-000000000922",
            promptMarkdown:
              "The equivalent $i$th component after distributing $\\lambda$.",
            acceptedLatex: ["\\lambda u_i+\\lambda v_i"],
            hintMarkdown: "Use distributivity of real numbers on the component."
          }
        ]
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Corresponding components match for every $i$, so the vectors are equal.",
      solutionLatex: "\\lambda(u_i+v_i)=\\lambda u_i+\\lambda v_i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000009",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A1.2-T: Enter $2(2,-1,4)$.",
      promptLatex: "2(2,-1,4)",
      validation: {
        kind: "vector",
        expected: [4, -2, 8],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Scalar multiplication multiplies every component, giving $(4,-2,8)$.",
      solutionLatex: "(4,-2,8)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000010",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.2-T: For $\\mathbf{u}=(1,-2,3)$ and $\\mathbf{v}=(4,0,-1)$, type $3\\mathbf{u}-2\\mathbf{v}$ using angle-bracket vector input.",
      promptLatex: "3(1,-2,3)-2(4,0,-1)",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-5,-6,11)", "\\left(-5,-6,11\\right)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "$3\\mathbf{u}=(3,-6,9)$ and $2\\mathbf{v}=(8,0,-2)$, so $3\\mathbf{u}-2\\mathbf{v}=(-5,-6,11)$.",
      solutionLatex: "(-5,-6,11)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000010",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A1.2-T: Enter the component vector $(2,-1,4)+(-3,5,0)$.",
      promptLatex: "(2,-1,4)+(-3,5,0)",
      validation: {
        kind: "vector",
        expected: [-1, 4, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "Add matching components: $(2-3,-1+5,4+0)=(-1,4,4)$.",
      solutionLatex: "(-1,4,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000010",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.2-T: Choose the correct rule for vector addition in $\\mathbb{R}^n$.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000093-a",
          label: "A",
          bodyMarkdown:
            "Vectors in $\\mathbb{R}^n$ are added component by component, and the dimensions must match."
        },
        {
          id: "00000007-0000-4000-8000-000000000093-b",
          label: "B",
          bodyMarkdown:
            "Vectors can be added whenever their lengths have the same magnitude."
        },
        {
          id: "00000007-0000-4000-8000-000000000093-c",
          label: "C",
          bodyMarkdown:
            "To add vectors in $\\mathbb{R}^n$, multiply corresponding components."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000093-a"]
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Addition is defined componentwise and only between vectors with the same number of components.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000010",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A1.2-T: Fill the componentwise proof of distributivity in $\\mathbb{R}^n$.",
      promptLatex:
        "\\lambda(\\mathbf{u}+\\mathbf{v})=\\lambda\\mathbf{u}+\\lambda\\mathbf{v}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000001021",
            promptMarkdown:
              "The $i$th component of $\\lambda(\\mathbf{u}+\\mathbf{v})$.",
            acceptedLatex: ["\\lambda(u_i+v_i)"],
            hintMarkdown:
              "Look at the $i$th component after adding $\\mathbf{u}$ and $\\mathbf{v}$."
          },
          {
            id: "00000012-0000-4000-8000-000000001022",
            promptMarkdown:
              "The equivalent $i$th component after distributing $\\lambda$.",
            acceptedLatex: ["\\lambda u_i+\\lambda v_i"],
            hintMarkdown: "Use distributivity of real numbers on the component."
          }
        ]
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Corresponding components match for every $i$, so the vectors are equal.",
      solutionLatex: "\\lambda(u_i+v_i)=\\lambda u_i+\\lambda v_i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000010",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A1.2-T: Enter $2(2,-1,4)$.",
      promptLatex: "2(2,-1,4)",
      validation: {
        kind: "vector",
        expected: [4, -2, 8],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Scalar multiplication multiplies every component, giving $(4,-2,8)$.",
      solutionLatex: "(4,-2,8)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000011",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.2-T: For $\\mathbf{u}=(1,-2,3)$ and $\\mathbf{v}=(4,0,-1)$, type $3\\mathbf{u}-2\\mathbf{v}$ using angle-bracket vector input.",
      promptLatex: "3(1,-2,3)-2(4,0,-1)",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-5,-6,11)", "\\left(-5,-6,11\\right)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "$3\\mathbf{u}=(3,-6,9)$ and $2\\mathbf{v}=(8,0,-2)$, so $3\\mathbf{u}-2\\mathbf{v}=(-5,-6,11)$.",
      solutionLatex: "(-5,-6,11)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000011",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A1.2-T: Enter the component vector $(2,-1,4)+(-3,5,0)$.",
      promptLatex: "(2,-1,4)+(-3,5,0)",
      validation: {
        kind: "vector",
        expected: [-1, 4, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "Add matching components: $(2-3,-1+5,4+0)=(-1,4,4)$.",
      solutionLatex: "(-1,4,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000011",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.2-T: Choose the correct rule for vector addition in $\\mathbb{R}^n$.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000103-a",
          label: "A",
          bodyMarkdown:
            "Vectors in $\\mathbb{R}^n$ are added component by component, and the dimensions must match."
        },
        {
          id: "00000007-0000-4000-8000-000000000103-b",
          label: "B",
          bodyMarkdown:
            "Vectors can be added whenever their lengths have the same magnitude."
        },
        {
          id: "00000007-0000-4000-8000-000000000103-c",
          label: "C",
          bodyMarkdown:
            "To add vectors in $\\mathbb{R}^n$, multiply corresponding components."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000103-a"]
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Addition is defined componentwise and only between vectors with the same number of components.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000011",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A1.2-T: Fill the componentwise proof of distributivity in $\\mathbb{R}^n$.",
      promptLatex:
        "\\lambda(\\mathbf{u}+\\mathbf{v})=\\lambda\\mathbf{u}+\\lambda\\mathbf{v}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000001121",
            promptMarkdown:
              "The $i$th component of $\\lambda(\\mathbf{u}+\\mathbf{v})$.",
            acceptedLatex: ["\\lambda(u_i+v_i)"],
            hintMarkdown:
              "Look at the $i$th component after adding $\\mathbf{u}$ and $\\mathbf{v}$."
          },
          {
            id: "00000012-0000-4000-8000-000000001122",
            promptMarkdown:
              "The equivalent $i$th component after distributing $\\lambda$.",
            acceptedLatex: ["\\lambda u_i+\\lambda v_i"],
            hintMarkdown: "Use distributivity of real numbers on the component."
          }
        ]
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Corresponding components match for every $i$, so the vectors are equal.",
      solutionLatex: "\\lambda(u_i+v_i)=\\lambda u_i+\\lambda v_i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000011",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A1.2-T: Enter $2(2,-1,4)$.",
      promptLatex: "2(2,-1,4)",
      validation: {
        kind: "vector",
        expected: [4, -2, 8],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Scalar multiplication multiplies every component, giving $(4,-2,8)$.",
      solutionLatex: "(4,-2,8)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000012",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.2-D: For $\\mathbf{u}=(1,-2,3)$ and $\\mathbf{v}=(4,0,-1)$, type $3\\mathbf{u}-2\\mathbf{v}$ using angle-bracket vector input.",
      promptLatex: "3(1,-2,3)-2(4,0,-1)",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-5,-6,11)", "\\left(-5,-6,11\\right)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "$3\\mathbf{u}=(3,-6,9)$ and $2\\mathbf{v}=(8,0,-2)$, so $3\\mathbf{u}-2\\mathbf{v}=(-5,-6,11)$.",
      solutionLatex: "(-5,-6,11)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000012",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A1.2-D: Enter the component vector $(2,-1,4)+(-3,5,0)$.",
      promptLatex: "(2,-1,4)+(-3,5,0)",
      validation: {
        kind: "vector",
        expected: [-1, 4, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "Add matching components: $(2-3,-1+5,4+0)=(-1,4,4)$.",
      solutionLatex: "(-1,4,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000012",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.2-D: Choose the correct rule for vector addition in $\\mathbb{R}^n$.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000113-a",
          label: "A",
          bodyMarkdown:
            "Vectors in $\\mathbb{R}^n$ are added component by component, and the dimensions must match."
        },
        {
          id: "00000007-0000-4000-8000-000000000113-b",
          label: "B",
          bodyMarkdown:
            "Vectors can be added whenever their lengths have the same magnitude."
        },
        {
          id: "00000007-0000-4000-8000-000000000113-c",
          label: "C",
          bodyMarkdown:
            "To add vectors in $\\mathbb{R}^n$, multiply corresponding components."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000113-a"]
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Addition is defined componentwise and only between vectors with the same number of components.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000012",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A1.2-D: Fill the componentwise proof of distributivity in $\\mathbb{R}^n$.",
      promptLatex:
        "\\lambda(\\mathbf{u}+\\mathbf{v})=\\lambda\\mathbf{u}+\\lambda\\mathbf{v}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000001221",
            promptMarkdown:
              "The $i$th component of $\\lambda(\\mathbf{u}+\\mathbf{v})$.",
            acceptedLatex: ["\\lambda(u_i+v_i)"],
            hintMarkdown:
              "Look at the $i$th component after adding $\\mathbf{u}$ and $\\mathbf{v}$."
          },
          {
            id: "00000012-0000-4000-8000-000000001222",
            promptMarkdown:
              "The equivalent $i$th component after distributing $\\lambda$.",
            acceptedLatex: ["\\lambda u_i+\\lambda v_i"],
            hintMarkdown: "Use distributivity of real numbers on the component."
          }
        ]
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Corresponding components match for every $i$, so the vectors are equal.",
      solutionLatex: "\\lambda(u_i+v_i)=\\lambda u_i+\\lambda v_i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000012",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A1.2-D: Enter $2(2,-1,4)$.",
      promptLatex: "2(2,-1,4)",
      validation: {
        kind: "vector",
        expected: [4, -2, 8],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Scalar multiplication multiplies every component, giving $(4,-2,8)$.",
      solutionLatex: "(4,-2,8)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "definition",
        "A1.2-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000013",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A1.2-H: For $\\mathbf{u}=(1,-2,3)$ and $\\mathbf{v}=(4,0,-1)$, type $3\\mathbf{u}-2\\mathbf{v}$ using angle-bracket vector input.",
      promptLatex: "3(1,-2,3)-2(4,0,-1)",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-5,-6,11)", "\\left(-5,-6,11\\right)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "$3\\mathbf{u}=(3,-6,9)$ and $2\\mathbf{v}=(8,0,-2)$, so $3\\mathbf{u}-2\\mathbf{v}=(-5,-6,11)$.",
      solutionLatex: "(-5,-6,11)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ],
      tags: ["A1", "A1.2", "theorem", "A1.2-H", "exam-style", "authored-a1-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000013",
      kind: "vector",
      difficulty: 2,
      promptMarkdown: "A1.2-H: Enter the component vector $(2,-1,4)+(-3,5,0)$.",
      promptLatex: "(2,-1,4)+(-3,5,0)",
      validation: {
        kind: "vector",
        expected: [-1, 4, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "Add matching components: $(2-3,-1+5,4+0)=(-1,4,4)$.",
      solutionLatex: "(-1,4,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ],
      tags: ["A1", "A1.2", "theorem", "A1.2-H", "exam-style", "authored-a1-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000013",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "A1.2-H: Choose the correct rule for vector addition in $\\mathbb{R}^n$.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000123-a",
          label: "A",
          bodyMarkdown:
            "Vectors in $\\mathbb{R}^n$ are added component by component, and the dimensions must match."
        },
        {
          id: "00000007-0000-4000-8000-000000000123-b",
          label: "B",
          bodyMarkdown:
            "Vectors can be added whenever their lengths have the same magnitude."
        },
        {
          id: "00000007-0000-4000-8000-000000000123-c",
          label: "C",
          bodyMarkdown:
            "To add vectors in $\\mathbb{R}^n$, multiply corresponding components."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000123-a"]
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Addition is defined componentwise and only between vectors with the same number of components.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ],
      tags: ["A1", "A1.2", "theorem", "A1.2-H", "exam-style", "authored-a1-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000014",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.2-C: For $\\mathbf{u}=(1,-2,3)$ and $\\mathbf{v}=(4,0,-1)$, type $3\\mathbf{u}-2\\mathbf{v}$ using angle-bracket vector input.",
      promptLatex: "3(1,-2,3)-2(4,0,-1)",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-5,-6,11)", "\\left(-5,-6,11\\right)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "$3\\mathbf{u}=(3,-6,9)$ and $2\\mathbf{v}=(8,0,-2)$, so $3\\mathbf{u}-2\\mathbf{v}=(-5,-6,11)$.",
      solutionLatex: "(-5,-6,11)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "computation",
        "A1.2-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000014",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A1.2-C: Enter the component vector $(2,-1,4)+(-3,5,0)$.",
      promptLatex: "(2,-1,4)+(-3,5,0)",
      validation: {
        kind: "vector",
        expected: [-1, 4, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "Add matching components: $(2-3,-1+5,4+0)=(-1,4,4)$.",
      solutionLatex: "(-1,4,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "computation",
        "A1.2-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000014",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.2-C: Choose the correct rule for vector addition in $\\mathbb{R}^n$.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000133-a",
          label: "A",
          bodyMarkdown:
            "Vectors in $\\mathbb{R}^n$ are added component by component, and the dimensions must match."
        },
        {
          id: "00000007-0000-4000-8000-000000000133-b",
          label: "B",
          bodyMarkdown:
            "Vectors can be added whenever their lengths have the same magnitude."
        },
        {
          id: "00000007-0000-4000-8000-000000000133-c",
          label: "C",
          bodyMarkdown:
            "To add vectors in $\\mathbb{R}^n$, multiply corresponding components."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000133-a"]
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Addition is defined componentwise and only between vectors with the same number of components.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "computation",
        "A1.2-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000014",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A1.2-C: Fill the componentwise proof of distributivity in $\\mathbb{R}^n$.",
      promptLatex:
        "\\lambda(\\mathbf{u}+\\mathbf{v})=\\lambda\\mathbf{u}+\\lambda\\mathbf{v}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000001421",
            promptMarkdown:
              "The $i$th component of $\\lambda(\\mathbf{u}+\\mathbf{v})$.",
            acceptedLatex: ["\\lambda(u_i+v_i)"],
            hintMarkdown:
              "Look at the $i$th component after adding $\\mathbf{u}$ and $\\mathbf{v}$."
          },
          {
            id: "00000012-0000-4000-8000-000000001422",
            promptMarkdown:
              "The equivalent $i$th component after distributing $\\lambda$.",
            acceptedLatex: ["\\lambda u_i+\\lambda v_i"],
            hintMarkdown: "Use distributivity of real numbers on the component."
          }
        ]
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Corresponding components match for every $i$, so the vectors are equal.",
      solutionLatex: "\\lambda(u_i+v_i)=\\lambda u_i+\\lambda v_i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "computation",
        "A1.2-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000014",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A1.2-C: Enter $2(2,-1,4)$.",
      promptLatex: "2(2,-1,4)",
      validation: {
        kind: "vector",
        expected: [4, -2, 8],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.2 Vector quantities and R^n: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Scalar multiplication multiplies every component, giving $(4,-2,8)$.",
      solutionLatex: "(4,-2,8)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ],
      tags: [
        "A1",
        "A1.2",
        "computation",
        "A1.2-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000015",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.3-T: If $P$ has position vector $\\mathbf{p}$ and $Q$ has position vector $\\mathbf{q}$, type the formula for $\\overrightarrow{PQ}$.",
      promptLatex: "\\overrightarrow{PQ}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{q}-\\mathbf{p}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Displacement is endpoint minus start point, so $\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}$.",
      solutionLatex: "\\mathbf{q}-\\mathbf{p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000015",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.3-T: For $P=(1,-2,3)$ and $Q=(4,0,-1)$, enter $\\overrightarrow{PQ}$.",
      promptLatex: "(4,0,-1)-(1,-2,3)",
      validation: {
        kind: "vector",
        expected: [3, 2, -4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{PQ}=Q-P=(4,0,-1)-(1,-2,3)=(3,2,-4)$.",
      solutionLatex: "(3,2,-4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000015",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.3-T: Choose the correct analytic-geometry convention for displacement.",
      promptLatex: "\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000143-a",
          label: "A",
          bodyMarkdown:
            "The displacement from $P$ to $Q$ is endpoint minus start point."
        },
        {
          id: "00000007-0000-4000-8000-000000000143-b",
          label: "B",
          bodyMarkdown: "The displacement from $P$ to $Q$ is $\\mathbf{p}-\\mathbf{q}$."
        },
        {
          id: "00000007-0000-4000-8000-000000000143-c",
          label: "C",
          bodyMarkdown: "Distance and displacement are the same object."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000143-a"]
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "The vector points from the start point to the endpoint, so the endpoint coordinates come first.",
      solutionLatex: "\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000015",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A1.3-T: Compute the length of $(1,-2,2,4)$.",
      promptLatex: "\\|(1,-2,2,4)\\|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "The length is $\\sqrt{1+4+4+16}=\\sqrt{25}=5$.",
      solutionLatex: "\\sqrt{1^2+(-2)^2+2^2+4^2}=5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000015",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.3-T: Enter the displacement from $P=(1,2,-2)$ to $Q=(5,-1,4)$.",
      promptLatex: "(5,-1,4)-(1,2,-2)",
      validation: {
        kind: "vector",
        expected: [4, -3, 6],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$Q-P=(5-1,-1-2,4-(-2))=(4,-3,6)$.",
      solutionLatex: "(4,-3,6)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000016",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.3-T: If $P$ has position vector $\\mathbf{p}$ and $Q$ has position vector $\\mathbf{q}$, type the formula for $\\overrightarrow{PQ}$.",
      promptLatex: "\\overrightarrow{PQ}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{q}-\\mathbf{p}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Displacement is endpoint minus start point, so $\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}$.",
      solutionLatex: "\\mathbf{q}-\\mathbf{p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000016",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.3-T: For $P=(1,-2,3)$ and $Q=(4,0,-1)$, enter $\\overrightarrow{PQ}$.",
      promptLatex: "(4,0,-1)-(1,-2,3)",
      validation: {
        kind: "vector",
        expected: [3, 2, -4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{PQ}=Q-P=(4,0,-1)-(1,-2,3)=(3,2,-4)$.",
      solutionLatex: "(3,2,-4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000016",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.3-T: Choose the correct analytic-geometry convention for displacement.",
      promptLatex: "\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000153-a",
          label: "A",
          bodyMarkdown:
            "The displacement from $P$ to $Q$ is endpoint minus start point."
        },
        {
          id: "00000007-0000-4000-8000-000000000153-b",
          label: "B",
          bodyMarkdown: "The displacement from $P$ to $Q$ is $\\mathbf{p}-\\mathbf{q}$."
        },
        {
          id: "00000007-0000-4000-8000-000000000153-c",
          label: "C",
          bodyMarkdown: "Distance and displacement are the same object."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000153-a"]
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "The vector points from the start point to the endpoint, so the endpoint coordinates come first.",
      solutionLatex: "\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000016",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A1.3-T: Compute the length of $(1,-2,2,4)$.",
      promptLatex: "\\|(1,-2,2,4)\\|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "The length is $\\sqrt{1+4+4+16}=\\sqrt{25}=5$.",
      solutionLatex: "\\sqrt{1^2+(-2)^2+2^2+4^2}=5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000016",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.3-T: Enter the displacement from $P=(1,2,-2)$ to $Q=(5,-1,4)$.",
      promptLatex: "(5,-1,4)-(1,2,-2)",
      validation: {
        kind: "vector",
        expected: [4, -3, 6],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$Q-P=(5-1,-1-2,4-(-2))=(4,-3,6)$.",
      solutionLatex: "(4,-3,6)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000017",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.3-T: If $P$ has position vector $\\mathbf{p}$ and $Q$ has position vector $\\mathbf{q}$, type the formula for $\\overrightarrow{PQ}$.",
      promptLatex: "\\overrightarrow{PQ}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{q}-\\mathbf{p}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Displacement is endpoint minus start point, so $\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}$.",
      solutionLatex: "\\mathbf{q}-\\mathbf{p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000017",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.3-T: For $P=(1,-2,3)$ and $Q=(4,0,-1)$, enter $\\overrightarrow{PQ}$.",
      promptLatex: "(4,0,-1)-(1,-2,3)",
      validation: {
        kind: "vector",
        expected: [3, 2, -4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{PQ}=Q-P=(4,0,-1)-(1,-2,3)=(3,2,-4)$.",
      solutionLatex: "(3,2,-4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000017",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.3-T: Choose the correct analytic-geometry convention for displacement.",
      promptLatex: "\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000163-a",
          label: "A",
          bodyMarkdown:
            "The displacement from $P$ to $Q$ is endpoint minus start point."
        },
        {
          id: "00000007-0000-4000-8000-000000000163-b",
          label: "B",
          bodyMarkdown: "The displacement from $P$ to $Q$ is $\\mathbf{p}-\\mathbf{q}$."
        },
        {
          id: "00000007-0000-4000-8000-000000000163-c",
          label: "C",
          bodyMarkdown: "Distance and displacement are the same object."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000163-a"]
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "The vector points from the start point to the endpoint, so the endpoint coordinates come first.",
      solutionLatex: "\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000017",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A1.3-T: Compute the length of $(1,-2,2,4)$.",
      promptLatex: "\\|(1,-2,2,4)\\|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "The length is $\\sqrt{1+4+4+16}=\\sqrt{25}=5$.",
      solutionLatex: "\\sqrt{1^2+(-2)^2+2^2+4^2}=5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000017",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.3-T: Enter the displacement from $P=(1,2,-2)$ to $Q=(5,-1,4)$.",
      promptLatex: "(5,-1,4)-(1,2,-2)",
      validation: {
        kind: "vector",
        expected: [4, -3, 6],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$Q-P=(5-1,-1-2,4-(-2))=(4,-3,6)$.",
      solutionLatex: "(4,-3,6)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000018",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.3-T: If $P$ has position vector $\\mathbf{p}$ and $Q$ has position vector $\\mathbf{q}$, type the formula for $\\overrightarrow{PQ}$.",
      promptLatex: "\\overrightarrow{PQ}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{q}-\\mathbf{p}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Displacement is endpoint minus start point, so $\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}$.",
      solutionLatex: "\\mathbf{q}-\\mathbf{p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000018",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.3-T: For $P=(1,-2,3)$ and $Q=(4,0,-1)$, enter $\\overrightarrow{PQ}$.",
      promptLatex: "(4,0,-1)-(1,-2,3)",
      validation: {
        kind: "vector",
        expected: [3, 2, -4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{PQ}=Q-P=(4,0,-1)-(1,-2,3)=(3,2,-4)$.",
      solutionLatex: "(3,2,-4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000018",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.3-T: Choose the correct analytic-geometry convention for displacement.",
      promptLatex: "\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000173-a",
          label: "A",
          bodyMarkdown:
            "The displacement from $P$ to $Q$ is endpoint minus start point."
        },
        {
          id: "00000007-0000-4000-8000-000000000173-b",
          label: "B",
          bodyMarkdown: "The displacement from $P$ to $Q$ is $\\mathbf{p}-\\mathbf{q}$."
        },
        {
          id: "00000007-0000-4000-8000-000000000173-c",
          label: "C",
          bodyMarkdown: "Distance and displacement are the same object."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000173-a"]
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "The vector points from the start point to the endpoint, so the endpoint coordinates come first.",
      solutionLatex: "\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000018",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A1.3-T: Compute the length of $(1,-2,2,4)$.",
      promptLatex: "\\|(1,-2,2,4)\\|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "The length is $\\sqrt{1+4+4+16}=\\sqrt{25}=5$.",
      solutionLatex: "\\sqrt{1^2+(-2)^2+2^2+4^2}=5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000018",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.3-T: Enter the displacement from $P=(1,2,-2)$ to $Q=(5,-1,4)$.",
      promptLatex: "(5,-1,4)-(1,2,-2)",
      validation: {
        kind: "vector",
        expected: [4, -3, 6],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$Q-P=(5-1,-1-2,4-(-2))=(4,-3,6)$.",
      solutionLatex: "(4,-3,6)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000019",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.3-D: If $P$ has position vector $\\mathbf{p}$ and $Q$ has position vector $\\mathbf{q}$, type the formula for $\\overrightarrow{PQ}$.",
      promptLatex: "\\overrightarrow{PQ}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{q}-\\mathbf{p}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Displacement is endpoint minus start point, so $\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}$.",
      solutionLatex: "\\mathbf{q}-\\mathbf{p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000019",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.3-D: For $P=(1,-2,3)$ and $Q=(4,0,-1)$, enter $\\overrightarrow{PQ}$.",
      promptLatex: "(4,0,-1)-(1,-2,3)",
      validation: {
        kind: "vector",
        expected: [3, 2, -4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{PQ}=Q-P=(4,0,-1)-(1,-2,3)=(3,2,-4)$.",
      solutionLatex: "(3,2,-4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000019",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.3-D: Choose the correct analytic-geometry convention for displacement.",
      promptLatex: "\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000183-a",
          label: "A",
          bodyMarkdown:
            "The displacement from $P$ to $Q$ is endpoint minus start point."
        },
        {
          id: "00000007-0000-4000-8000-000000000183-b",
          label: "B",
          bodyMarkdown: "The displacement from $P$ to $Q$ is $\\mathbf{p}-\\mathbf{q}$."
        },
        {
          id: "00000007-0000-4000-8000-000000000183-c",
          label: "C",
          bodyMarkdown: "Distance and displacement are the same object."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000183-a"]
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "The vector points from the start point to the endpoint, so the endpoint coordinates come first.",
      solutionLatex: "\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000019",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A1.3-D: Compute the length of $(1,-2,2,4)$.",
      promptLatex: "\\|(1,-2,2,4)\\|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "The length is $\\sqrt{1+4+4+16}=\\sqrt{25}=5$.",
      solutionLatex: "\\sqrt{1^2+(-2)^2+2^2+4^2}=5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000019",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.3-D: Enter the displacement from $P=(1,2,-2)$ to $Q=(5,-1,4)$.",
      promptLatex: "(5,-1,4)-(1,2,-2)",
      validation: {
        kind: "vector",
        expected: [4, -3, 6],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$Q-P=(5-1,-1-2,4-(-2))=(4,-3,6)$.",
      solutionLatex: "(4,-3,6)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "definition",
        "A1.3-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000020",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.3-C: If $P$ has position vector $\\mathbf{p}$ and $Q$ has position vector $\\mathbf{q}$, type the formula for $\\overrightarrow{PQ}$.",
      promptLatex: "\\overrightarrow{PQ}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{q}-\\mathbf{p}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Displacement is endpoint minus start point, so $\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}$.",
      solutionLatex: "\\mathbf{q}-\\mathbf{p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "computation",
        "A1.3-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000020",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.3-C: For $P=(1,-2,3)$ and $Q=(4,0,-1)$, enter $\\overrightarrow{PQ}$.",
      promptLatex: "(4,0,-1)-(1,-2,3)",
      validation: {
        kind: "vector",
        expected: [3, 2, -4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{PQ}=Q-P=(4,0,-1)-(1,-2,3)=(3,2,-4)$.",
      solutionLatex: "(3,2,-4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "computation",
        "A1.3-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000020",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.3-C: Choose the correct analytic-geometry convention for displacement.",
      promptLatex: "\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000193-a",
          label: "A",
          bodyMarkdown:
            "The displacement from $P$ to $Q$ is endpoint minus start point."
        },
        {
          id: "00000007-0000-4000-8000-000000000193-b",
          label: "B",
          bodyMarkdown: "The displacement from $P$ to $Q$ is $\\mathbf{p}-\\mathbf{q}$."
        },
        {
          id: "00000007-0000-4000-8000-000000000193-c",
          label: "C",
          bodyMarkdown: "Distance and displacement are the same object."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000193-a"]
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "The vector points from the start point to the endpoint, so the endpoint coordinates come first.",
      solutionLatex: "\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "computation",
        "A1.3-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000020",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A1.3-C: Compute the length of $(1,-2,2,4)$.",
      promptLatex: "\\|(1,-2,2,4)\\|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "The length is $\\sqrt{1+4+4+16}=\\sqrt{25}=5$.",
      solutionLatex: "\\sqrt{1^2+(-2)^2+2^2+4^2}=5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "computation",
        "A1.3-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000020",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.3-C: Enter the displacement from $P=(1,2,-2)$ to $Q=(5,-1,4)$.",
      promptLatex: "(5,-1,4)-(1,2,-2)",
      validation: {
        kind: "vector",
        expected: [4, -3, 6],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.3 R^n and analytic geometry: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$Q-P=(5-1,-1-2,4-(-2))=(4,-3,6)$.",
      solutionLatex: "(4,-3,6)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ],
      tags: [
        "A1",
        "A1.3",
        "computation",
        "A1.3-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000021",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: Type a vector equation for the line through $(1,2,0)$ with direction $(3,-1,4)$.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{x}=(1,2,0)+t(3,-1,4)", "(x,y,z)=(1,2,0)+t(3,-1,4)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Use point plus scalar multiple of direction: $\\mathbf{x}=(1,2,0)+t(3,-1,4)$.",
      solutionLatex: "\\mathbf{x}=(1,2,0)+t(3,-1,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000021",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: Enter a direction vector for the line through $P=(1,0,2,3)$ and $Q=(4,-2,2,5)$.",
      promptLatex: "(4,-2,2,5)-(1,0,2,3)",
      validation: {
        kind: "vector",
        expected: [3, -2, 0, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "A direction vector is $Q-P=(3,-2,0,2)$.",
      solutionLatex: "(3,-2,0,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000021",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: Choose the data needed for a parametric vector equation of a line.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000203-a",
          label: "A",
          bodyMarkdown:
            "A vector equation for a line needs one point and one non-zero direction vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000203-b",
          label: "B",
          bodyMarkdown:
            "A vector equation for a line needs two independent direction vectors."
        },
        {
          id: "00000007-0000-4000-8000-000000000203-c",
          label: "C",
          bodyMarkdown: "A vector equation for a line needs a normal vector only."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000203-a"]
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "A line is a translated one-vector span, so it uses one point and one non-zero direction.",
      solutionLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000021",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: Converting $(x,y)=(1,2)+t(3,-6)$ gives $2x+y=d$. Enter $d$.",
      promptLatex: "(x,y)=(1,2)+t(3,-6)",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Eliminate $t$: $t=\\frac{x-1}{3}=\\frac{2-y}{6}$, so $2x+y=4$.",
      solutionLatex: "2x+y=4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000021",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: For the line $\\mathbf{x}=(1,2,0)+t(3,-1,4)$, enter its direction vector.",
      promptLatex: "(1,2,0)+t(3,-1,4)",
      validation: {
        kind: "vector",
        expected: [3, -1, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "The coefficient of the parameter $t$ is the direction vector.",
      solutionLatex: "(3,-1,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000022",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: Type a vector equation for the line through $(1,2,0)$ with direction $(3,-1,4)$.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{x}=(1,2,0)+t(3,-1,4)", "(x,y,z)=(1,2,0)+t(3,-1,4)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Use point plus scalar multiple of direction: $\\mathbf{x}=(1,2,0)+t(3,-1,4)$.",
      solutionLatex: "\\mathbf{x}=(1,2,0)+t(3,-1,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000022",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: Enter a direction vector for the line through $P=(1,0,2,3)$ and $Q=(4,-2,2,5)$.",
      promptLatex: "(4,-2,2,5)-(1,0,2,3)",
      validation: {
        kind: "vector",
        expected: [3, -2, 0, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "A direction vector is $Q-P=(3,-2,0,2)$.",
      solutionLatex: "(3,-2,0,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000022",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: Choose the data needed for a parametric vector equation of a line.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000213-a",
          label: "A",
          bodyMarkdown:
            "A vector equation for a line needs one point and one non-zero direction vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000213-b",
          label: "B",
          bodyMarkdown:
            "A vector equation for a line needs two independent direction vectors."
        },
        {
          id: "00000007-0000-4000-8000-000000000213-c",
          label: "C",
          bodyMarkdown: "A vector equation for a line needs a normal vector only."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000213-a"]
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "A line is a translated one-vector span, so it uses one point and one non-zero direction.",
      solutionLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000022",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: Converting $(x,y)=(1,2)+t(3,-6)$ gives $2x+y=d$. Enter $d$.",
      promptLatex: "(x,y)=(1,2)+t(3,-6)",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Eliminate $t$: $t=\\frac{x-1}{3}=\\frac{2-y}{6}$, so $2x+y=4$.",
      solutionLatex: "2x+y=4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000022",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: For the line $\\mathbf{x}=(1,2,0)+t(3,-1,4)$, enter its direction vector.",
      promptLatex: "(1,2,0)+t(3,-1,4)",
      validation: {
        kind: "vector",
        expected: [3, -1, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "The coefficient of the parameter $t$ is the direction vector.",
      solutionLatex: "(3,-1,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000023",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: Type a vector equation for the line through $(1,2,0)$ with direction $(3,-1,4)$.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{x}=(1,2,0)+t(3,-1,4)", "(x,y,z)=(1,2,0)+t(3,-1,4)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Use point plus scalar multiple of direction: $\\mathbf{x}=(1,2,0)+t(3,-1,4)$.",
      solutionLatex: "\\mathbf{x}=(1,2,0)+t(3,-1,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000023",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: Enter a direction vector for the line through $P=(1,0,2,3)$ and $Q=(4,-2,2,5)$.",
      promptLatex: "(4,-2,2,5)-(1,0,2,3)",
      validation: {
        kind: "vector",
        expected: [3, -2, 0, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "A direction vector is $Q-P=(3,-2,0,2)$.",
      solutionLatex: "(3,-2,0,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000023",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: Choose the data needed for a parametric vector equation of a line.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000223-a",
          label: "A",
          bodyMarkdown:
            "A vector equation for a line needs one point and one non-zero direction vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000223-b",
          label: "B",
          bodyMarkdown:
            "A vector equation for a line needs two independent direction vectors."
        },
        {
          id: "00000007-0000-4000-8000-000000000223-c",
          label: "C",
          bodyMarkdown: "A vector equation for a line needs a normal vector only."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000223-a"]
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "A line is a translated one-vector span, so it uses one point and one non-zero direction.",
      solutionLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000023",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: Converting $(x,y)=(1,2)+t(3,-6)$ gives $2x+y=d$. Enter $d$.",
      promptLatex: "(x,y)=(1,2)+t(3,-6)",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Eliminate $t$: $t=\\frac{x-1}{3}=\\frac{2-y}{6}$, so $2x+y=4$.",
      solutionLatex: "2x+y=4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000023",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: For the line $\\mathbf{x}=(1,2,0)+t(3,-1,4)$, enter its direction vector.",
      promptLatex: "(1,2,0)+t(3,-1,4)",
      validation: {
        kind: "vector",
        expected: [3, -1, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "The coefficient of the parameter $t$ is the direction vector.",
      solutionLatex: "(3,-1,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000024",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: Type a vector equation for the line through $(1,2,0)$ with direction $(3,-1,4)$.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{x}=(1,2,0)+t(3,-1,4)", "(x,y,z)=(1,2,0)+t(3,-1,4)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Use point plus scalar multiple of direction: $\\mathbf{x}=(1,2,0)+t(3,-1,4)$.",
      solutionLatex: "\\mathbf{x}=(1,2,0)+t(3,-1,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000024",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: Enter a direction vector for the line through $P=(1,0,2,3)$ and $Q=(4,-2,2,5)$.",
      promptLatex: "(4,-2,2,5)-(1,0,2,3)",
      validation: {
        kind: "vector",
        expected: [3, -2, 0, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "A direction vector is $Q-P=(3,-2,0,2)$.",
      solutionLatex: "(3,-2,0,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000024",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: Choose the data needed for a parametric vector equation of a line.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000233-a",
          label: "A",
          bodyMarkdown:
            "A vector equation for a line needs one point and one non-zero direction vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000233-b",
          label: "B",
          bodyMarkdown:
            "A vector equation for a line needs two independent direction vectors."
        },
        {
          id: "00000007-0000-4000-8000-000000000233-c",
          label: "C",
          bodyMarkdown: "A vector equation for a line needs a normal vector only."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000233-a"]
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "A line is a translated one-vector span, so it uses one point and one non-zero direction.",
      solutionLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000024",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: Converting $(x,y)=(1,2)+t(3,-6)$ gives $2x+y=d$. Enter $d$.",
      promptLatex: "(x,y)=(1,2)+t(3,-6)",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Eliminate $t$: $t=\\frac{x-1}{3}=\\frac{2-y}{6}$, so $2x+y=4$.",
      solutionLatex: "2x+y=4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000024",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.4-T: For the line $\\mathbf{x}=(1,2,0)+t(3,-1,4)$, enter its direction vector.",
      promptLatex: "(1,2,0)+t(3,-1,4)",
      validation: {
        kind: "vector",
        expected: [3, -1, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "The coefficient of the parameter $t$ is the direction vector.",
      solutionLatex: "(3,-1,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000025",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.4-D: Type a vector equation for the line through $(1,2,0)$ with direction $(3,-1,4)$.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{x}=(1,2,0)+t(3,-1,4)", "(x,y,z)=(1,2,0)+t(3,-1,4)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Use point plus scalar multiple of direction: $\\mathbf{x}=(1,2,0)+t(3,-1,4)$.",
      solutionLatex: "\\mathbf{x}=(1,2,0)+t(3,-1,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000025",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.4-D: Enter a direction vector for the line through $P=(1,0,2,3)$ and $Q=(4,-2,2,5)$.",
      promptLatex: "(4,-2,2,5)-(1,0,2,3)",
      validation: {
        kind: "vector",
        expected: [3, -2, 0, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "A direction vector is $Q-P=(3,-2,0,2)$.",
      solutionLatex: "(3,-2,0,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000025",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.4-D: Choose the data needed for a parametric vector equation of a line.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000243-a",
          label: "A",
          bodyMarkdown:
            "A vector equation for a line needs one point and one non-zero direction vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000243-b",
          label: "B",
          bodyMarkdown:
            "A vector equation for a line needs two independent direction vectors."
        },
        {
          id: "00000007-0000-4000-8000-000000000243-c",
          label: "C",
          bodyMarkdown: "A vector equation for a line needs a normal vector only."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000243-a"]
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "A line is a translated one-vector span, so it uses one point and one non-zero direction.",
      solutionLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000025",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A1.4-D: Converting $(x,y)=(1,2)+t(3,-6)$ gives $2x+y=d$. Enter $d$.",
      promptLatex: "(x,y)=(1,2)+t(3,-6)",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Eliminate $t$: $t=\\frac{x-1}{3}=\\frac{2-y}{6}$, so $2x+y=4$.",
      solutionLatex: "2x+y=4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000025",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.4-D: For the line $\\mathbf{x}=(1,2,0)+t(3,-1,4)$, enter its direction vector.",
      promptLatex: "(1,2,0)+t(3,-1,4)",
      validation: {
        kind: "vector",
        expected: [3, -1, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "The coefficient of the parameter $t$ is the direction vector.",
      solutionLatex: "(3,-1,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "definition",
        "A1.4-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000026",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.4-C: Type a vector equation for the line through $(1,2,0)$ with direction $(3,-1,4)$.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{x}=(1,2,0)+t(3,-1,4)", "(x,y,z)=(1,2,0)+t(3,-1,4)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Use point plus scalar multiple of direction: $\\mathbf{x}=(1,2,0)+t(3,-1,4)$.",
      solutionLatex: "\\mathbf{x}=(1,2,0)+t(3,-1,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "computation",
        "A1.4-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000026",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.4-C: Enter a direction vector for the line through $P=(1,0,2,3)$ and $Q=(4,-2,2,5)$.",
      promptLatex: "(4,-2,2,5)-(1,0,2,3)",
      validation: {
        kind: "vector",
        expected: [3, -2, 0, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "A direction vector is $Q-P=(3,-2,0,2)$.",
      solutionLatex: "(3,-2,0,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "computation",
        "A1.4-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000026",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.4-C: Choose the data needed for a parametric vector equation of a line.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000253-a",
          label: "A",
          bodyMarkdown:
            "A vector equation for a line needs one point and one non-zero direction vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000253-b",
          label: "B",
          bodyMarkdown:
            "A vector equation for a line needs two independent direction vectors."
        },
        {
          id: "00000007-0000-4000-8000-000000000253-c",
          label: "C",
          bodyMarkdown: "A vector equation for a line needs a normal vector only."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000253-a"]
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "A line is a translated one-vector span, so it uses one point and one non-zero direction.",
      solutionLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "computation",
        "A1.4-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000026",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A1.4-C: Converting $(x,y)=(1,2)+t(3,-6)$ gives $2x+y=d$. Enter $d$.",
      promptLatex: "(x,y)=(1,2)+t(3,-6)",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Eliminate $t$: $t=\\frac{x-1}{3}=\\frac{2-y}{6}$, so $2x+y=4$.",
      solutionLatex: "2x+y=4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "computation",
        "A1.4-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000026",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.4-C: For the line $\\mathbf{x}=(1,2,0)+t(3,-1,4)$, enter its direction vector.",
      promptLatex: "(1,2,0)+t(3,-1,4)",
      validation: {
        kind: "vector",
        expected: [3, -1, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.4 Lines: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "The coefficient of the parameter $t$ is the direction vector.",
      solutionLatex: "(3,-1,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ],
      tags: [
        "A1",
        "A1.4",
        "computation",
        "A1.4-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000027",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: Type a parametric vector equation for the plane through $(1,0,2)$ with spanning vectors $(1,1,0)$ and $(0,2,-1)$.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)",
          "(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,-1)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "A plane uses one point and two non-parallel directions: $\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)$.",
      solutionLatex: "\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000027",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: For $A=(1,1,0)$ and $B=(3,2,1)$, enter $\\overrightarrow{AB}$ as a plane direction vector.",
      promptLatex: "(3,2,1)-(1,1,0)",
      validation: {
        kind: "vector",
        expected: [2, 1, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{AB}=B-A=(2,1,1)$.",
      solutionLatex: "(2,1,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000027",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: Choose the correct condition for two vectors to span a plane through the origin in $\\mathbb{R}^3$.",
      promptLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000263-a",
          label: "A",
          bodyMarkdown:
            "Two non-zero non-parallel spanning vectors sweep out a plane through the origin."
        },
        {
          id: "00000007-0000-4000-8000-000000000263-b",
          label: "B",
          bodyMarkdown: "Any two non-zero vectors always span a plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000263-c",
          label: "C",
          bodyMarkdown: "A plane in $\\mathbb{R}^3$ must be described by one parameter."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000263-a"]
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "The two spanning vectors must be non-zero and not scalar multiples of each other.",
      solutionLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000027",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: Eliminating parameters from $(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,1)$ gives $x-y+2z=d$. Enter $d$.",
      promptLatex: "(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,1)",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "Use $s=x-1$ and $t=z-2$ in $y=s+2t$ to get $x-y+2z=5$.",
      solutionLatex: "x-y+2z=5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000027",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: For $A=(1,1,0)$ and $C=(0,4,2)$, enter $\\overrightarrow{AC}$.",
      promptLatex: "(0,4,2)-(1,1,0)",
      validation: {
        kind: "vector",
        expected: [-1, 3, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{AC}=C-A=(-1,3,2)$.",
      solutionLatex: "(-1,3,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000028",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: Type a parametric vector equation for the plane through $(1,0,2)$ with spanning vectors $(1,1,0)$ and $(0,2,-1)$.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)",
          "(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,-1)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "A plane uses one point and two non-parallel directions: $\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)$.",
      solutionLatex: "\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000028",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: For $A=(1,1,0)$ and $B=(3,2,1)$, enter $\\overrightarrow{AB}$ as a plane direction vector.",
      promptLatex: "(3,2,1)-(1,1,0)",
      validation: {
        kind: "vector",
        expected: [2, 1, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{AB}=B-A=(2,1,1)$.",
      solutionLatex: "(2,1,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000028",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: Choose the correct condition for two vectors to span a plane through the origin in $\\mathbb{R}^3$.",
      promptLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000273-a",
          label: "A",
          bodyMarkdown:
            "Two non-zero non-parallel spanning vectors sweep out a plane through the origin."
        },
        {
          id: "00000007-0000-4000-8000-000000000273-b",
          label: "B",
          bodyMarkdown: "Any two non-zero vectors always span a plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000273-c",
          label: "C",
          bodyMarkdown: "A plane in $\\mathbb{R}^3$ must be described by one parameter."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000273-a"]
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "The two spanning vectors must be non-zero and not scalar multiples of each other.",
      solutionLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000028",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: Eliminating parameters from $(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,1)$ gives $x-y+2z=d$. Enter $d$.",
      promptLatex: "(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,1)",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "Use $s=x-1$ and $t=z-2$ in $y=s+2t$ to get $x-y+2z=5$.",
      solutionLatex: "x-y+2z=5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000028",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: For $A=(1,1,0)$ and $C=(0,4,2)$, enter $\\overrightarrow{AC}$.",
      promptLatex: "(0,4,2)-(1,1,0)",
      validation: {
        kind: "vector",
        expected: [-1, 3, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{AC}=C-A=(-1,3,2)$.",
      solutionLatex: "(-1,3,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000029",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: Type a parametric vector equation for the plane through $(1,0,2)$ with spanning vectors $(1,1,0)$ and $(0,2,-1)$.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)",
          "(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,-1)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "A plane uses one point and two non-parallel directions: $\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)$.",
      solutionLatex: "\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000029",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: For $A=(1,1,0)$ and $B=(3,2,1)$, enter $\\overrightarrow{AB}$ as a plane direction vector.",
      promptLatex: "(3,2,1)-(1,1,0)",
      validation: {
        kind: "vector",
        expected: [2, 1, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{AB}=B-A=(2,1,1)$.",
      solutionLatex: "(2,1,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000029",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: Choose the correct condition for two vectors to span a plane through the origin in $\\mathbb{R}^3$.",
      promptLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000283-a",
          label: "A",
          bodyMarkdown:
            "Two non-zero non-parallel spanning vectors sweep out a plane through the origin."
        },
        {
          id: "00000007-0000-4000-8000-000000000283-b",
          label: "B",
          bodyMarkdown: "Any two non-zero vectors always span a plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000283-c",
          label: "C",
          bodyMarkdown: "A plane in $\\mathbb{R}^3$ must be described by one parameter."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000283-a"]
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "The two spanning vectors must be non-zero and not scalar multiples of each other.",
      solutionLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000029",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: Eliminating parameters from $(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,1)$ gives $x-y+2z=d$. Enter $d$.",
      promptLatex: "(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,1)",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "Use $s=x-1$ and $t=z-2$ in $y=s+2t$ to get $x-y+2z=5$.",
      solutionLatex: "x-y+2z=5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000029",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: For $A=(1,1,0)$ and $C=(0,4,2)$, enter $\\overrightarrow{AC}$.",
      promptLatex: "(0,4,2)-(1,1,0)",
      validation: {
        kind: "vector",
        expected: [-1, 3, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{AC}=C-A=(-1,3,2)$.",
      solutionLatex: "(-1,3,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000030",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: Type a parametric vector equation for the plane through $(1,0,2)$ with spanning vectors $(1,1,0)$ and $(0,2,-1)$.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)",
          "(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,-1)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "A plane uses one point and two non-parallel directions: $\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)$.",
      solutionLatex: "\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000030",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: For $A=(1,1,0)$ and $B=(3,2,1)$, enter $\\overrightarrow{AB}$ as a plane direction vector.",
      promptLatex: "(3,2,1)-(1,1,0)",
      validation: {
        kind: "vector",
        expected: [2, 1, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{AB}=B-A=(2,1,1)$.",
      solutionLatex: "(2,1,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000030",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: Choose the correct condition for two vectors to span a plane through the origin in $\\mathbb{R}^3$.",
      promptLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000293-a",
          label: "A",
          bodyMarkdown:
            "Two non-zero non-parallel spanning vectors sweep out a plane through the origin."
        },
        {
          id: "00000007-0000-4000-8000-000000000293-b",
          label: "B",
          bodyMarkdown: "Any two non-zero vectors always span a plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000293-c",
          label: "C",
          bodyMarkdown: "A plane in $\\mathbb{R}^3$ must be described by one parameter."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000293-a"]
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "The two spanning vectors must be non-zero and not scalar multiples of each other.",
      solutionLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000030",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: Eliminating parameters from $(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,1)$ gives $x-y+2z=d$. Enter $d$.",
      promptLatex: "(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,1)",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "Use $s=x-1$ and $t=z-2$ in $y=s+2t$ to get $x-y+2z=5$.",
      solutionLatex: "x-y+2z=5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000030",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.5-T: For $A=(1,1,0)$ and $C=(0,4,2)$, enter $\\overrightarrow{AC}$.",
      promptLatex: "(0,4,2)-(1,1,0)",
      validation: {
        kind: "vector",
        expected: [-1, 3, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{AC}=C-A=(-1,3,2)$.",
      solutionLatex: "(-1,3,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-T",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000031",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.5-D: Type a parametric vector equation for the plane through $(1,0,2)$ with spanning vectors $(1,1,0)$ and $(0,2,-1)$.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)",
          "(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,-1)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "A plane uses one point and two non-parallel directions: $\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)$.",
      solutionLatex: "\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000031",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.5-D: For $A=(1,1,0)$ and $B=(3,2,1)$, enter $\\overrightarrow{AB}$ as a plane direction vector.",
      promptLatex: "(3,2,1)-(1,1,0)",
      validation: {
        kind: "vector",
        expected: [2, 1, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{AB}=B-A=(2,1,1)$.",
      solutionLatex: "(2,1,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000031",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.5-D: Choose the correct condition for two vectors to span a plane through the origin in $\\mathbb{R}^3$.",
      promptLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000303-a",
          label: "A",
          bodyMarkdown:
            "Two non-zero non-parallel spanning vectors sweep out a plane through the origin."
        },
        {
          id: "00000007-0000-4000-8000-000000000303-b",
          label: "B",
          bodyMarkdown: "Any two non-zero vectors always span a plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000303-c",
          label: "C",
          bodyMarkdown: "A plane in $\\mathbb{R}^3$ must be described by one parameter."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000303-a"]
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "The two spanning vectors must be non-zero and not scalar multiples of each other.",
      solutionLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000031",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A1.5-D: Eliminating parameters from $(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,1)$ gives $x-y+2z=d$. Enter $d$.",
      promptLatex: "(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,1)",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "Use $s=x-1$ and $t=z-2$ in $y=s+2t$ to get $x-y+2z=5$.",
      solutionLatex: "x-y+2z=5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000031",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.5-D: For $A=(1,1,0)$ and $C=(0,4,2)$, enter $\\overrightarrow{AC}$.",
      promptLatex: "(0,4,2)-(1,1,0)",
      validation: {
        kind: "vector",
        expected: [-1, 3, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{AC}=C-A=(-1,3,2)$.",
      solutionLatex: "(-1,3,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "definition",
        "A1.5-D",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000032",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A1.5-H: Type a parametric vector equation for the plane through $(1,0,2)$ with spanning vectors $(1,1,0)$ and $(0,2,-1)$.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)",
          "(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,-1)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "A plane uses one point and two non-parallel directions: $\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)$.",
      solutionLatex: "\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ],
      tags: ["A1", "A1.5", "theorem", "A1.5-H", "exam-style", "authored-a1-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000032",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "A1.5-H: For $A=(1,1,0)$ and $B=(3,2,1)$, enter $\\overrightarrow{AB}$ as a plane direction vector.",
      promptLatex: "(3,2,1)-(1,1,0)",
      validation: {
        kind: "vector",
        expected: [2, 1, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{AB}=B-A=(2,1,1)$.",
      solutionLatex: "(2,1,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ],
      tags: ["A1", "A1.5", "theorem", "A1.5-H", "exam-style", "authored-a1-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000032",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "A1.5-H: Choose the correct condition for two vectors to span a plane through the origin in $\\mathbb{R}^3$.",
      promptLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000313-a",
          label: "A",
          bodyMarkdown:
            "Two non-zero non-parallel spanning vectors sweep out a plane through the origin."
        },
        {
          id: "00000007-0000-4000-8000-000000000313-b",
          label: "B",
          bodyMarkdown: "Any two non-zero vectors always span a plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000313-c",
          label: "C",
          bodyMarkdown: "A plane in $\\mathbb{R}^3$ must be described by one parameter."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000313-a"]
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "The two spanning vectors must be non-zero and not scalar multiples of each other.",
      solutionLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ],
      tags: ["A1", "A1.5", "theorem", "A1.5-H", "exam-style", "authored-a1-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000033",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A1.5-C: Type a parametric vector equation for the plane through $(1,0,2)$ with spanning vectors $(1,1,0)$ and $(0,2,-1)$.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)",
          "(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,-1)"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "A plane uses one point and two non-parallel directions: $\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)$.",
      solutionLatex: "\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "computation",
        "A1.5-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000033",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.5-C: For $A=(1,1,0)$ and $B=(3,2,1)$, enter $\\overrightarrow{AB}$ as a plane direction vector.",
      promptLatex: "(3,2,1)-(1,1,0)",
      validation: {
        kind: "vector",
        expected: [2, 1, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{AB}=B-A=(2,1,1)$.",
      solutionLatex: "(2,1,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "computation",
        "A1.5-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000033",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A1.5-C: Choose the correct condition for two vectors to span a plane through the origin in $\\mathbb{R}^3$.",
      promptLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000323-a",
          label: "A",
          bodyMarkdown:
            "Two non-zero non-parallel spanning vectors sweep out a plane through the origin."
        },
        {
          id: "00000007-0000-4000-8000-000000000323-b",
          label: "B",
          bodyMarkdown: "Any two non-zero vectors always span a plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000323-c",
          label: "C",
          bodyMarkdown: "A plane in $\\mathbb{R}^3$ must be described by one parameter."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000323-a"]
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "The two spanning vectors must be non-zero and not scalar multiples of each other.",
      solutionLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "computation",
        "A1.5-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000033",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A1.5-C: Eliminating parameters from $(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,1)$ gives $x-y+2z=d$. Enter $d$.",
      promptLatex: "(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,1)",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "Use $s=x-1$ and $t=z-2$ in $y=s+2t$ to get $x-y+2z=5$.",
      solutionLatex: "x-y+2z=5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "computation",
        "A1.5-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000033",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A1.5-C: For $A=(1,1,0)$ and $C=(0,4,2)$, enter $\\overrightarrow{AC}$.",
      promptLatex: "(0,4,2)-(1,1,0)",
      validation: {
        kind: "vector",
        expected: [-1, 3, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.5 Planes: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{AC}=C-A=(-1,3,2)$.",
      solutionLatex: "(-1,3,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ],
      tags: [
        "A1",
        "A1.5",
        "computation",
        "A1.5-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A1.6-A: A Maple-style command adds vectors $\\mathbf{u}$ and $\\mathbf{v}$. Type the mathematical operation it should represent.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.6 Vectors and Maple: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "The command is only a software representation of the mathematical operation $\\mathbf{u}+\\mathbf{v}$.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ],
      tags: [
        "A1",
        "A1.6",
        "application",
        "A1.6-A",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "A1.6-A: Use component arithmetic to check the Maple-style calculation $(1,2,3)+2(0,-1,4)$. Enter the resulting vector.",
      promptLatex: "(1,2,3)+2(0,-1,4)",
      validation: {
        kind: "vector",
        expected: [1, 0, 11],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.6 Vectors and Maple: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$2(0,-1,4)=(0,-2,8)$, so the result is $(1,0,11)$.",
      solutionLatex: "(1,0,11)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ],
      tags: [
        "A1",
        "A1.6",
        "application",
        "A1.6-A",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "A1.6-A: Choose the best role for Maple-style commands in A1 vector geometry.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000333-a",
          label: "A",
          bodyMarkdown:
            "Software is useful for checking arithmetic after the vector setup is clear."
        },
        {
          id: "00000007-0000-4000-8000-000000000333-b",
          label: "B",
          bodyMarkdown: "Software removes the need to state the vector equation."
        },
        {
          id: "00000007-0000-4000-8000-000000000333-c",
          label: "C",
          bodyMarkdown: "Software output should be copied without checking dimensions."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000333-a"]
      },
      hints: [
        "Use the A1 method from A1.6 Vectors and Maple: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Use software to check the arithmetic, but still write the mathematical line or plane setup.",
      solutionLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ],
      tags: [
        "A1",
        "A1.6",
        "application",
        "A1.6-A",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A1.6-C: A Maple-style command adds vectors $\\mathbf{u}$ and $\\mathbf{v}$. Type the mathematical operation it should represent.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.6 Vectors and Maple: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "The command is only a software representation of the mathematical operation $\\mathbf{u}+\\mathbf{v}$.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ],
      tags: [
        "A1",
        "A1.6",
        "computation",
        "A1.6-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "A1.6-C: Use component arithmetic to check the Maple-style calculation $(1,2,3)+2(0,-1,4)$. Enter the resulting vector.",
      promptLatex: "(1,2,3)+2(0,-1,4)",
      validation: {
        kind: "vector",
        expected: [1, 0, 11],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.6 Vectors and Maple: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$2(0,-1,4)=(0,-2,8)$, so the result is $(1,0,11)$.",
      solutionLatex: "(1,0,11)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ],
      tags: [
        "A1",
        "A1.6",
        "computation",
        "A1.6-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "A1.6-C: Choose the best role for Maple-style commands in A1 vector geometry.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000343-a",
          label: "A",
          bodyMarkdown:
            "Software is useful for checking arithmetic after the vector setup is clear."
        },
        {
          id: "00000007-0000-4000-8000-000000000343-b",
          label: "B",
          bodyMarkdown: "Software removes the need to state the vector equation."
        },
        {
          id: "00000007-0000-4000-8000-000000000343-c",
          label: "C",
          bodyMarkdown: "Software output should be copied without checking dimensions."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000343-a"]
      },
      hints: [
        "Use the A1 method from A1.6 Vectors and Maple: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Use software to check the arithmetic, but still write the mathematical line or plane setup.",
      solutionLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ],
      tags: [
        "A1",
        "A1.6",
        "computation",
        "A1.6-C",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A1.P-Q: Type the standard vector setup for the plane through three non-collinear points $A$, $B$, and $C$.",
      promptLatex:
        "\\mathbf{x}=\\mathbf{a}+s(\\mathbf{b}-\\mathbf{a})+t(\\mathbf{c}-\\mathbf{a})",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{x}=\\mathbf{a}+s\\overrightarrow{AB}+t\\overrightarrow{AC}",
          "\\mathbf{x}=\\mathbf{a}+s(\\mathbf{b}-\\mathbf{a})+t(\\mathbf{c}-\\mathbf{a})"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A1 method from A1.P Problems for Chapter 1: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Use one point as the base and two point-difference vectors as independent directions.",
      solutionLatex:
        "\\mathbf{x}=\\mathbf{a}+s(\\mathbf{b}-\\mathbf{a})+t(\\mathbf{c}-\\mathbf{a})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ],
      tags: [
        "A1",
        "A1.P",
        "computation",
        "A1.P-Q",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "A1.P-Q: In a plane-through-points problem with $A=(1,1,0)$ and $B=(3,2,1)$, enter $\\overrightarrow{AB}$.",
      promptLatex: "(3,2,1)-(1,1,0)",
      validation: {
        kind: "vector",
        expected: [2, 1, 1],
        tolerance: 0.001
      },
      hints: [
        "Use the A1 method from A1.P Problems for Chapter 1: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown: "$\\overrightarrow{AB}=B-A=(2,1,1)$.",
      solutionLatex: "(2,1,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ],
      tags: [
        "A1",
        "A1.P",
        "computation",
        "A1.P-Q",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "A1.P-Q: Choose the best first move for mixed Chapter 1 practice.",
      promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000353-a",
          label: "A",
          bodyMarkdown:
            "First identify whether the problem is vector arithmetic, a proof, a line, a plane, or a software check."
        },
        {
          id: "00000007-0000-4000-8000-000000000353-b",
          label: "B",
          bodyMarkdown: "Start every A1 problem by finding a determinant."
        },
        {
          id: "00000007-0000-4000-8000-000000000353-c",
          label: "C",
          bodyMarkdown: "Skip the vector setup and type only a final number."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000353-a"]
      },
      hints: [
        "Use the A1 method from A1.P Problems for Chapter 1: write the vector, line, or plane setup before simplifying.",
        "Check dimension, direction, and component order before submitting."
      ],
      solutionMarkdown:
        "Correct method selection is the main A1 review skill before calculation begins.",
      solutionLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ],
      tags: [
        "A1",
        "A1.P",
        "computation",
        "A1.P-Q",
        "exam-style",
        "authored-a1-practice"
      ],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A1",
      topicId: "00000002-0000-4000-8000-000000000002",
      title: "A1 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000000031",
        "00000007-0000-4000-8000-000000000032",
        "00000007-0000-4000-8000-000000000033",
        "00000007-0000-4000-8000-000000000034",
        "00000007-0000-4000-8000-000000000035",
        "00000007-0000-4000-8000-000000000041"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1",
          note: "A1"
        }
      ],
      tags: ["A1", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A1",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "line-plane-explorer",
      title: "A1: Line and Plane Explorer",
      promptMarkdown:
        "Use the line and plane explorer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1",
          note: "A1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A1",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "scalar-triple-volume",
      title: "A1: Scalar Triple Product and Volume Lab",
      promptMarkdown:
        "Use the scalar triple product and volume lab to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1",
          note: "A1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A1",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "proof-step-fill",
      title: "A1: Proof Step-Fill Trainer",
      promptMarkdown:
        "Use the proof step-fill trainer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1",
          note: "A1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A1",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "function-inequality-refresher",
      title: "A1: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1",
          note: "A1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A1",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "maple-sandbox",
      title: "A1: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1",
          note: "A1"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000000031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000031",
      title: "A1.1-T A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000032",
      title: "A1.1-T A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000033",
      title: "A1.1-T A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000034",
      title: "A1.1-T A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000035",
      title: "A1.1-T A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000041",
      title: "A1.1-T A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000042",
      title: "A1.1-T A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000043",
      title: "A1.1-T A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000044",
      title: "A1.1-T A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000045",
      title: "A1.1-T A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000051",
      title: "A1.1-T A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000052",
      title: "A1.1-T A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000053",
      title: "A1.1-T A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000054",
      title: "A1.1-T A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000055",
      title: "A1.1-T A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000061",
      title: "A1.1-D A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000062",
      title: "A1.1-D A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000063",
      title: "A1.1-D A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000064",
      title: "A1.1-D A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000065",
      title: "A1.1-D A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000071",
      title: "A1.1-C A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000072",
      title: "A1.1-C A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000073",
      title: "A1.1-C A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000074",
      title: "A1.1-C A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000075",
      title: "A1.1-C A1 answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000081",
      title: "A1.2-T A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000082",
      title: "A1.2-T A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000083",
      title: "A1.2-T A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000084",
      title: "A1.2-T A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000085",
      title: "A1.2-T A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000091",
      title: "A1.2-T A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000092",
      title: "A1.2-T A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000093",
      title: "A1.2-T A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000094",
      title: "A1.2-T A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000095",
      title: "A1.2-T A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000101",
      title: "A1.2-T A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000102",
      title: "A1.2-T A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000103",
      title: "A1.2-T A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000104",
      title: "A1.2-T A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000105",
      title: "A1.2-T A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000111",
      title: "A1.2-D A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000112",
      title: "A1.2-D A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000113",
      title: "A1.2-D A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000114",
      title: "A1.2-D A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000115",
      title: "A1.2-D A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000121",
      title: "A1.2-H A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000122",
      title: "A1.2-H A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000123",
      title: "A1.2-H A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000131",
      title: "A1.2-C A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000132",
      title: "A1.2-C A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000133",
      title: "A1.2-C A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000134",
      title: "A1.2-C A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000135",
      title: "A1.2-C A1 answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000141",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000142",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000143",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000144",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000145",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000151",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000152",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000153",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000154",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000155",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000161",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000162",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000163",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000164",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000165",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000171",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000172",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000173",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000174",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000175",
      title: "A1.3-T A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000181",
      title: "A1.3-D A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000182",
      title: "A1.3-D A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000183",
      title: "A1.3-D A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000184",
      title: "A1.3-D A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000185",
      title: "A1.3-D A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000191",
      title: "A1.3-C A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000192",
      title: "A1.3-C A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000193",
      title: "A1.3-C A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000194",
      title: "A1.3-C A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000195",
      title: "A1.3-C A1 answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000201",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000202",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000203",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000204",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000205",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000211",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000212",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000213",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000214",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000215",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000221",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000222",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000223",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000224",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000225",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000231",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000232",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000233",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000234",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000235",
      title: "A1.4-T A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000241",
      title: "A1.4-D A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000242",
      title: "A1.4-D A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000243",
      title: "A1.4-D A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000244",
      title: "A1.4-D A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000245",
      title: "A1.4-D A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000251",
      title: "A1.4-C A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000252",
      title: "A1.4-C A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000253",
      title: "A1.4-C A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000254",
      title: "A1.4-C A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000255",
      title: "A1.4-C A1 answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000261",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000262",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000263",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000264",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000265",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000271",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000272",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000273",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000274",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000275",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000281",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000282",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000283",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000284",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000285",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000291",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000292",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000293",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000294",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000295",
      title: "A1.5-T A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000301",
      title: "A1.5-D A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000302",
      title: "A1.5-D A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000303",
      title: "A1.5-D A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000304",
      title: "A1.5-D A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000305",
      title: "A1.5-D A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000311",
      title: "A1.5-H A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000312",
      title: "A1.5-H A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000313",
      title: "A1.5-H A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000321",
      title: "A1.5-C A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000322",
      title: "A1.5-C A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000323",
      title: "A1.5-C A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000324",
      title: "A1.5-C A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000325",
      title: "A1.5-C A1 answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000331",
      title: "A1.6-A A1 answer help",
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
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000332",
      title: "A1.6-A A1 answer help",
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
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000333",
      title: "A1.6-A A1 answer help",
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
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000341",
      title: "A1.6-C A1 answer help",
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
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000342",
      title: "A1.6-C A1 answer help",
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
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000343",
      title: "A1.6-C A1 answer help",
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
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000351",
      title: "A1.P-Q A1 answer help",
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
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000352",
      title: "A1.P-Q A1 answer help",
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
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000353",
      title: "A1.P-Q A1 answer help",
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
          sectionCode: "A1.P",
          note: "A1.P-Q"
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
    id: "00000008-0000-4000-8000-000000000002",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "a1-boss",
    title: "A1 Boss Fight: Introduction to Vectors",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000002",
    questionIds: [
      "00000007-0000-4000-8000-000000000031",
      "00000007-0000-4000-8000-000000000032",
      "00000007-0000-4000-8000-000000000033",
      "00000007-0000-4000-8000-000000000035",
      "00000007-0000-4000-8000-000000000041",
      "00000007-0000-4000-8000-000000000042",
      "00000007-0000-4000-8000-000000000043",
      "00000007-0000-4000-8000-000000000045",
      "00000007-0000-4000-8000-000000000051",
      "00000007-0000-4000-8000-000000000052"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000003"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A1",
        note: "A1"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "A1.1-T#004",
      code: "A1.1-T",
      chapterCode: "A1",
      sectionCode: "A1.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000031",
        "00000007-0000-4000-8000-000000000032",
        "00000007-0000-4000-8000-000000000033",
        "00000007-0000-4000-8000-000000000034",
        "00000007-0000-4000-8000-000000000035"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "step-derivation", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000031",
        "00000007-0000-4000-8000-000000000032",
        "00000007-0000-4000-8000-000000000033",
        "00000007-0000-4000-8000-000000000035"
      ]
    },
    {
      leafKey: "A1.1-T#005",
      code: "A1.1-T",
      chapterCode: "A1",
      sectionCode: "A1.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000041",
        "00000007-0000-4000-8000-000000000042",
        "00000007-0000-4000-8000-000000000043",
        "00000007-0000-4000-8000-000000000044",
        "00000007-0000-4000-8000-000000000045"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "step-derivation", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000041",
        "00000007-0000-4000-8000-000000000042",
        "00000007-0000-4000-8000-000000000043",
        "00000007-0000-4000-8000-000000000045"
      ]
    },
    {
      leafKey: "A1.1-T#006",
      code: "A1.1-T",
      chapterCode: "A1",
      sectionCode: "A1.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000051",
        "00000007-0000-4000-8000-000000000052",
        "00000007-0000-4000-8000-000000000053",
        "00000007-0000-4000-8000-000000000054",
        "00000007-0000-4000-8000-000000000055"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "step-derivation", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000051",
        "00000007-0000-4000-8000-000000000052",
        "00000007-0000-4000-8000-000000000053",
        "00000007-0000-4000-8000-000000000055"
      ]
    },
    {
      leafKey: "A1.1-D#007",
      code: "A1.1-D",
      chapterCode: "A1",
      sectionCode: "A1.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000061",
        "00000007-0000-4000-8000-000000000062",
        "00000007-0000-4000-8000-000000000063",
        "00000007-0000-4000-8000-000000000064",
        "00000007-0000-4000-8000-000000000065"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "step-derivation", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000061",
        "00000007-0000-4000-8000-000000000062",
        "00000007-0000-4000-8000-000000000063",
        "00000007-0000-4000-8000-000000000065"
      ]
    },
    {
      leafKey: "A1.1-C#008",
      code: "A1.1-C",
      chapterCode: "A1",
      sectionCode: "A1.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000071",
        "00000007-0000-4000-8000-000000000072",
        "00000007-0000-4000-8000-000000000073",
        "00000007-0000-4000-8000-000000000074",
        "00000007-0000-4000-8000-000000000075"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "step-derivation", "vector"],
      questionCount: 5,
      widgetKey: "proof-step-fill",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000071",
        "00000007-0000-4000-8000-000000000072",
        "00000007-0000-4000-8000-000000000073",
        "00000007-0000-4000-8000-000000000075"
      ]
    },
    {
      leafKey: "A1.2-T#009",
      code: "A1.2-T",
      chapterCode: "A1",
      sectionCode: "A1.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000081",
        "00000007-0000-4000-8000-000000000082",
        "00000007-0000-4000-8000-000000000083",
        "00000007-0000-4000-8000-000000000084",
        "00000007-0000-4000-8000-000000000085"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "step-derivation", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000081",
        "00000007-0000-4000-8000-000000000082",
        "00000007-0000-4000-8000-000000000083",
        "00000007-0000-4000-8000-000000000085"
      ]
    },
    {
      leafKey: "A1.2-T#010",
      code: "A1.2-T",
      chapterCode: "A1",
      sectionCode: "A1.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000091",
        "00000007-0000-4000-8000-000000000092",
        "00000007-0000-4000-8000-000000000093",
        "00000007-0000-4000-8000-000000000094",
        "00000007-0000-4000-8000-000000000095"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "step-derivation", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000091",
        "00000007-0000-4000-8000-000000000092",
        "00000007-0000-4000-8000-000000000093",
        "00000007-0000-4000-8000-000000000095"
      ]
    },
    {
      leafKey: "A1.2-T#011",
      code: "A1.2-T",
      chapterCode: "A1",
      sectionCode: "A1.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000101",
        "00000007-0000-4000-8000-000000000102",
        "00000007-0000-4000-8000-000000000103",
        "00000007-0000-4000-8000-000000000104",
        "00000007-0000-4000-8000-000000000105"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "step-derivation", "vector"],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000101",
        "00000007-0000-4000-8000-000000000102",
        "00000007-0000-4000-8000-000000000103",
        "00000007-0000-4000-8000-000000000105"
      ]
    },
    {
      leafKey: "A1.2-D#012",
      code: "A1.2-D",
      chapterCode: "A1",
      sectionCode: "A1.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000111",
        "00000007-0000-4000-8000-000000000112",
        "00000007-0000-4000-8000-000000000113",
        "00000007-0000-4000-8000-000000000114",
        "00000007-0000-4000-8000-000000000115"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "step-derivation", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000111",
        "00000007-0000-4000-8000-000000000112",
        "00000007-0000-4000-8000-000000000113",
        "00000007-0000-4000-8000-000000000115"
      ]
    },
    {
      leafKey: "A1.2-H#013",
      code: "A1.2-H",
      chapterCode: "A1",
      sectionCode: "A1.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000121",
        "00000007-0000-4000-8000-000000000122",
        "00000007-0000-4000-8000-000000000123"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "proof-step-fill",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000121",
        "00000007-0000-4000-8000-000000000122",
        "00000007-0000-4000-8000-000000000123"
      ]
    },
    {
      leafKey: "A1.2-C#014",
      code: "A1.2-C",
      chapterCode: "A1",
      sectionCode: "A1.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000131",
        "00000007-0000-4000-8000-000000000132",
        "00000007-0000-4000-8000-000000000133",
        "00000007-0000-4000-8000-000000000134",
        "00000007-0000-4000-8000-000000000135"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "step-derivation", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000131",
        "00000007-0000-4000-8000-000000000132",
        "00000007-0000-4000-8000-000000000133",
        "00000007-0000-4000-8000-000000000135"
      ]
    },
    {
      leafKey: "A1.3-T#015",
      code: "A1.3-T",
      chapterCode: "A1",
      sectionCode: "A1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000141",
        "00000007-0000-4000-8000-000000000142",
        "00000007-0000-4000-8000-000000000143",
        "00000007-0000-4000-8000-000000000144",
        "00000007-0000-4000-8000-000000000145"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000141",
        "00000007-0000-4000-8000-000000000142",
        "00000007-0000-4000-8000-000000000143",
        "00000007-0000-4000-8000-000000000144",
        "00000007-0000-4000-8000-000000000145"
      ]
    },
    {
      leafKey: "A1.3-T#016",
      code: "A1.3-T",
      chapterCode: "A1",
      sectionCode: "A1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000151",
        "00000007-0000-4000-8000-000000000152",
        "00000007-0000-4000-8000-000000000153",
        "00000007-0000-4000-8000-000000000154",
        "00000007-0000-4000-8000-000000000155"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000151",
        "00000007-0000-4000-8000-000000000152",
        "00000007-0000-4000-8000-000000000153",
        "00000007-0000-4000-8000-000000000154",
        "00000007-0000-4000-8000-000000000155"
      ]
    },
    {
      leafKey: "A1.3-T#017",
      code: "A1.3-T",
      chapterCode: "A1",
      sectionCode: "A1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000161",
        "00000007-0000-4000-8000-000000000162",
        "00000007-0000-4000-8000-000000000163",
        "00000007-0000-4000-8000-000000000164",
        "00000007-0000-4000-8000-000000000165"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000161",
        "00000007-0000-4000-8000-000000000162",
        "00000007-0000-4000-8000-000000000163",
        "00000007-0000-4000-8000-000000000164",
        "00000007-0000-4000-8000-000000000165"
      ]
    },
    {
      leafKey: "A1.3-T#018",
      code: "A1.3-T",
      chapterCode: "A1",
      sectionCode: "A1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000171",
        "00000007-0000-4000-8000-000000000172",
        "00000007-0000-4000-8000-000000000173",
        "00000007-0000-4000-8000-000000000174",
        "00000007-0000-4000-8000-000000000175"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000171",
        "00000007-0000-4000-8000-000000000172",
        "00000007-0000-4000-8000-000000000173",
        "00000007-0000-4000-8000-000000000174",
        "00000007-0000-4000-8000-000000000175"
      ]
    },
    {
      leafKey: "A1.3-D#019",
      code: "A1.3-D",
      chapterCode: "A1",
      sectionCode: "A1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000181",
        "00000007-0000-4000-8000-000000000182",
        "00000007-0000-4000-8000-000000000183",
        "00000007-0000-4000-8000-000000000184",
        "00000007-0000-4000-8000-000000000185"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000181",
        "00000007-0000-4000-8000-000000000182",
        "00000007-0000-4000-8000-000000000183",
        "00000007-0000-4000-8000-000000000184",
        "00000007-0000-4000-8000-000000000185"
      ]
    },
    {
      leafKey: "A1.3-C#020",
      code: "A1.3-C",
      chapterCode: "A1",
      sectionCode: "A1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000191",
        "00000007-0000-4000-8000-000000000192",
        "00000007-0000-4000-8000-000000000193",
        "00000007-0000-4000-8000-000000000194",
        "00000007-0000-4000-8000-000000000195"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000191",
        "00000007-0000-4000-8000-000000000192",
        "00000007-0000-4000-8000-000000000193",
        "00000007-0000-4000-8000-000000000194",
        "00000007-0000-4000-8000-000000000195"
      ]
    },
    {
      leafKey: "A1.4-T#021",
      code: "A1.4-T",
      chapterCode: "A1",
      sectionCode: "A1.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000201",
        "00000007-0000-4000-8000-000000000202",
        "00000007-0000-4000-8000-000000000203",
        "00000007-0000-4000-8000-000000000204",
        "00000007-0000-4000-8000-000000000205"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000201",
        "00000007-0000-4000-8000-000000000202",
        "00000007-0000-4000-8000-000000000203",
        "00000007-0000-4000-8000-000000000204",
        "00000007-0000-4000-8000-000000000205"
      ]
    },
    {
      leafKey: "A1.4-T#022",
      code: "A1.4-T",
      chapterCode: "A1",
      sectionCode: "A1.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000211",
        "00000007-0000-4000-8000-000000000212",
        "00000007-0000-4000-8000-000000000213",
        "00000007-0000-4000-8000-000000000214",
        "00000007-0000-4000-8000-000000000215"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000211",
        "00000007-0000-4000-8000-000000000212",
        "00000007-0000-4000-8000-000000000213",
        "00000007-0000-4000-8000-000000000214",
        "00000007-0000-4000-8000-000000000215"
      ]
    },
    {
      leafKey: "A1.4-T#023",
      code: "A1.4-T",
      chapterCode: "A1",
      sectionCode: "A1.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000221",
        "00000007-0000-4000-8000-000000000222",
        "00000007-0000-4000-8000-000000000223",
        "00000007-0000-4000-8000-000000000224",
        "00000007-0000-4000-8000-000000000225"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000221",
        "00000007-0000-4000-8000-000000000222",
        "00000007-0000-4000-8000-000000000223",
        "00000007-0000-4000-8000-000000000224",
        "00000007-0000-4000-8000-000000000225"
      ]
    },
    {
      leafKey: "A1.4-T#024",
      code: "A1.4-T",
      chapterCode: "A1",
      sectionCode: "A1.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000231",
        "00000007-0000-4000-8000-000000000232",
        "00000007-0000-4000-8000-000000000233",
        "00000007-0000-4000-8000-000000000234",
        "00000007-0000-4000-8000-000000000235"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000231",
        "00000007-0000-4000-8000-000000000232",
        "00000007-0000-4000-8000-000000000233",
        "00000007-0000-4000-8000-000000000234",
        "00000007-0000-4000-8000-000000000235"
      ]
    },
    {
      leafKey: "A1.4-D#025",
      code: "A1.4-D",
      chapterCode: "A1",
      sectionCode: "A1.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000241",
        "00000007-0000-4000-8000-000000000242",
        "00000007-0000-4000-8000-000000000243",
        "00000007-0000-4000-8000-000000000244",
        "00000007-0000-4000-8000-000000000245"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000241",
        "00000007-0000-4000-8000-000000000242",
        "00000007-0000-4000-8000-000000000243",
        "00000007-0000-4000-8000-000000000244",
        "00000007-0000-4000-8000-000000000245"
      ]
    },
    {
      leafKey: "A1.4-C#026",
      code: "A1.4-C",
      chapterCode: "A1",
      sectionCode: "A1.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000251",
        "00000007-0000-4000-8000-000000000252",
        "00000007-0000-4000-8000-000000000253",
        "00000007-0000-4000-8000-000000000254",
        "00000007-0000-4000-8000-000000000255"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000251",
        "00000007-0000-4000-8000-000000000252",
        "00000007-0000-4000-8000-000000000253",
        "00000007-0000-4000-8000-000000000254",
        "00000007-0000-4000-8000-000000000255"
      ]
    },
    {
      leafKey: "A1.5-T#027",
      code: "A1.5-T",
      chapterCode: "A1",
      sectionCode: "A1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000261",
        "00000007-0000-4000-8000-000000000262",
        "00000007-0000-4000-8000-000000000263",
        "00000007-0000-4000-8000-000000000264",
        "00000007-0000-4000-8000-000000000265"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000261",
        "00000007-0000-4000-8000-000000000262",
        "00000007-0000-4000-8000-000000000263",
        "00000007-0000-4000-8000-000000000264",
        "00000007-0000-4000-8000-000000000265"
      ]
    },
    {
      leafKey: "A1.5-T#028",
      code: "A1.5-T",
      chapterCode: "A1",
      sectionCode: "A1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000271",
        "00000007-0000-4000-8000-000000000272",
        "00000007-0000-4000-8000-000000000273",
        "00000007-0000-4000-8000-000000000274",
        "00000007-0000-4000-8000-000000000275"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000271",
        "00000007-0000-4000-8000-000000000272",
        "00000007-0000-4000-8000-000000000273",
        "00000007-0000-4000-8000-000000000274",
        "00000007-0000-4000-8000-000000000275"
      ]
    },
    {
      leafKey: "A1.5-T#029",
      code: "A1.5-T",
      chapterCode: "A1",
      sectionCode: "A1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000281",
        "00000007-0000-4000-8000-000000000282",
        "00000007-0000-4000-8000-000000000283",
        "00000007-0000-4000-8000-000000000284",
        "00000007-0000-4000-8000-000000000285"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000281",
        "00000007-0000-4000-8000-000000000282",
        "00000007-0000-4000-8000-000000000283",
        "00000007-0000-4000-8000-000000000284",
        "00000007-0000-4000-8000-000000000285"
      ]
    },
    {
      leafKey: "A1.5-T#030",
      code: "A1.5-T",
      chapterCode: "A1",
      sectionCode: "A1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000291",
        "00000007-0000-4000-8000-000000000292",
        "00000007-0000-4000-8000-000000000293",
        "00000007-0000-4000-8000-000000000294",
        "00000007-0000-4000-8000-000000000295"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000291",
        "00000007-0000-4000-8000-000000000292",
        "00000007-0000-4000-8000-000000000293",
        "00000007-0000-4000-8000-000000000294",
        "00000007-0000-4000-8000-000000000295"
      ]
    },
    {
      leafKey: "A1.5-D#031",
      code: "A1.5-D",
      chapterCode: "A1",
      sectionCode: "A1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000301",
        "00000007-0000-4000-8000-000000000302",
        "00000007-0000-4000-8000-000000000303",
        "00000007-0000-4000-8000-000000000304",
        "00000007-0000-4000-8000-000000000305"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000301",
        "00000007-0000-4000-8000-000000000302",
        "00000007-0000-4000-8000-000000000303",
        "00000007-0000-4000-8000-000000000304",
        "00000007-0000-4000-8000-000000000305"
      ]
    },
    {
      leafKey: "A1.5-H#032",
      code: "A1.5-H",
      chapterCode: "A1",
      sectionCode: "A1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000311",
        "00000007-0000-4000-8000-000000000312",
        "00000007-0000-4000-8000-000000000313"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000311",
        "00000007-0000-4000-8000-000000000312",
        "00000007-0000-4000-8000-000000000313"
      ]
    },
    {
      leafKey: "A1.5-C#033",
      code: "A1.5-C",
      chapterCode: "A1",
      sectionCode: "A1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000321",
        "00000007-0000-4000-8000-000000000322",
        "00000007-0000-4000-8000-000000000323",
        "00000007-0000-4000-8000-000000000324",
        "00000007-0000-4000-8000-000000000325"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000321",
        "00000007-0000-4000-8000-000000000322",
        "00000007-0000-4000-8000-000000000323",
        "00000007-0000-4000-8000-000000000324",
        "00000007-0000-4000-8000-000000000325"
      ]
    },
    {
      leafKey: "A1.6-A#034",
      code: "A1.6-A",
      chapterCode: "A1",
      sectionCode: "A1.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000331",
        "00000007-0000-4000-8000-000000000332",
        "00000007-0000-4000-8000-000000000333"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000331",
        "00000007-0000-4000-8000-000000000332",
        "00000007-0000-4000-8000-000000000333"
      ]
    },
    {
      leafKey: "A1.6-C#035",
      code: "A1.6-C",
      chapterCode: "A1",
      sectionCode: "A1.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000341",
        "00000007-0000-4000-8000-000000000342",
        "00000007-0000-4000-8000-000000000343"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000341",
        "00000007-0000-4000-8000-000000000342",
        "00000007-0000-4000-8000-000000000343"
      ]
    },
    {
      leafKey: "A1.P-Q#036",
      code: "A1.P-Q",
      chapterCode: "A1",
      sectionCode: "A1.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000351",
        "00000007-0000-4000-8000-000000000352",
        "00000007-0000-4000-8000-000000000353"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "A1 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000351",
        "00000007-0000-4000-8000-000000000352",
        "00000007-0000-4000-8000-000000000353"
      ]
    }
  ]
};
